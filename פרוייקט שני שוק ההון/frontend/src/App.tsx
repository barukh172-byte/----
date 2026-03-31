import { useEffect, useMemo } from 'react';
import { LogIn, LogOut, TrendingUp, User, Globe, LayoutGrid, Cpu, Landmark, Bitcoin } from 'lucide-react';
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import type { User as FirebaseUser } from 'firebase/auth';
import { auth } from './firebase';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore, type NewsCategory } from './store/useStore';

import LiveNewsFeed from './components/LiveNewsFeed';
import SummaryCards from './components/SummaryCards';
import PodcastPlayer from './components/PodcastPlayer';
import Disclaimer from './components/Disclaimer';

// Types
interface NewsItem {
  id: string;
  source: string;
  title: string;
  link: string;
  category?: string;
  timestamp?: string;
}

const TICKER_MAP: Record<string, string> = {
  'apple': 'AAPL', 'iphone': 'AAPL', 'microsoft': 'MSFT', 'windows': 'MSFT',
  'nvidia': 'NVDA', 'tesla': 'TSLA', 'musk': 'TSLA', 'google': 'GOOGL',
  'alphabet': 'GOOGL', 'amazon': 'AMZN', 'meta': 'META', 'facebook': 'META',
  'bitcoin': 'BTC-USD', 'btc': 'BTC-USD', 'ethereum': 'ETH-USD', 'eth': 'ETH-USD',
  'solana': 'SOL-USD', 'sol': 'SOL-USD', 'goldman': 'GS'
};

// API Functions
const fetchNewsApi = async (): Promise<NewsItem[]> => {
  const { data } = await axios.get('/api/news');
  return data.data;
};

const fetchTickerNewsApi = async (symbol: string): Promise<NewsItem[]> => {
  const { data } = await axios.get(`/api/news/ticker/${symbol}`);
  return data.data;
};

const generateSummaryApi = async (news: NewsItem[]): Promise<string> => {
  const { data } = await axios.post('/api/summary', { articles: news });
  return data.data;
};

const generatePodcastApi = async (summary: string): Promise<string> => {
  const { data } = await axios.post('/api/podcast', { script: summary });
  return data.audioUrl;
};

function App() {
  const queryClient = useQueryClient();
  const theme = useStore((state) => state.theme);
  const activeTab = useStore((state) => state.activeTab);
  const setActiveTab = useStore((state) => state.setActiveTab);
  const searchQuery = useStore((state) => state.searchQuery);
  const setDeepScanning = useStore((state) => state.setDeepScanning);
  const setTickerNews = useStore((state) => state.setTickerNews);
  const tickerNews = useStore((state) => state.tickerNews);

  // Auth Query
  const { data: user, isLoading: loadingAuth } = useQuery<FirebaseUser | null>({
    queryKey: ['auth'],
    queryFn: () => new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        resolve(currentUser);
        unsubscribe();
      });
    }),
    staleTime: Infinity,
  });

  // Data Queries
  const { data: news = [], isLoading: loadingNews } = useQuery({
    queryKey: ['news'],
    queryFn: fetchNewsApi,
    enabled: !!user,
    refetchInterval: 60000, 
  });

  // SMART TICKER DETECTION (Case-insensitive & Search Mapping)
  const detectedTicker = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return null;
    
    // Case 1: Direct Ticker Match (3-5 letters)
    if (/^[a-z]{2,5}$/.test(q)) return q.toUpperCase();
    
    // Case 2: Mapping Match
    for (const [name, ticker] of Object.entries(TICKER_MAP)) {
      if (q === name || q.includes(name)) return ticker;
    }
    
    return null;
  }, [searchQuery]);

  // Deep Ticker Search Fetching
  useEffect(() => {
    let active = true;
    if (detectedTicker) {
      setDeepScanning(true);
      fetchTickerNewsApi(detectedTicker)
        .then((results) => {
          if (active) {
            setTickerNews(results);
            setDeepScanning(false);
          }
        })
        .catch(() => {
          if (active) setDeepScanning(false);
        });
    } else {
      setTickerNews([]);
    }
    return () => { active = false; };
  }, [detectedTicker, searchQuery, setDeepScanning, setTickerNews]);

  // UNIFIED FILTERED NEWS (Merged and Prioritized)
  const filteredNews = useMemo(() => {
    // Merge global news with ticker intelligence
    const combined = [...tickerNews, ...news];
    
    // Deduplicate by link (prioritize tickerNews version if it exists)
    const uniqueMap = new Map();
    combined.forEach(item => {
      if (!uniqueMap.has(item.link)) {
        uniqueMap.set(item.link, item);
      }
    });
    
    const uniqueList = Array.from(uniqueMap.values()) as NewsItem[];

    return uniqueList.filter((item) => {
      const matchesTab = activeTab === 'All' || item.category === activeTab;
      
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        item.title.toLowerCase().includes(q) || 
        item.category?.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        (detectedTicker && item.title.toUpperCase().includes(detectedTicker));

      return matchesTab && matchesSearch;
    }).sort((a, b) => {
      // Prioritize Deep Intelligence at the top
      const aIsDeep = a.source === 'Deep Intelligence' || a.source === 'Market Ticker';
      const bIsDeep = b.source === 'Deep Intelligence' || b.source === 'Market Ticker';
      if (aIsDeep && !bIsDeep) return -1;
      if (!aIsDeep && bIsDeep) return 1;
      return 0;
    });
  }, [news, tickerNews, detectedTicker, activeTab, searchQuery]);

  const { data: summary = '', mutate: mutateSummary, isPending: loadingSummary } = useMutation({
    mutationFn: () => generateSummaryApi(filteredNews),
  });

  const { data: audioUrl = '', mutate: mutatePodcast, isPending: loadingPodcast } = useMutation({
    mutationFn: () => generatePodcastApi(summary),
  });

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      queryClient.clear();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const categories: { id: NewsCategory; icon: any; label: string }[] = [
    { id: 'All', icon: Globe, label: 'Full Feed' },
    { id: 'Markets', icon: LayoutGrid, label: 'Markets' },
    { id: 'Sectors', icon: Landmark, label: 'Sectors' },
    { id: 'Stocks', icon: Cpu, label: 'Stocks' },
    { id: 'Crypto', icon: Bitcoin, label: 'Crypto' },
  ];

  if (loadingAuth) return null;

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-[var(--color-background)] text-slate-100' : 'bg-slate-50 text-slate-900'} flex flex-col font-sans relative overflow-hidden transition-colors duration-500`}>
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <header className={`border-b ${theme === 'dark' ? 'border-slate-800/80 bg-slate-900/50' : 'border-slate-200 bg-white/50'} backdrop-blur-xl sticky top-0 z-50 transition-colors duration-500`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <motion.div 
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-teal-400 to-emerald-500 text-slate-900 p-1.5 rounded-lg shadow-lg shadow-teal-500/20"
            >
              <TrendingUp size={24} />
            </motion.div>
            <h1 className="text-xl font-bold tracking-tight">
              <span className="premium-gradient-text">FinPulse</span> Global
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            {user ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-4">
                <div className={`hidden sm:flex items-center gap-2 text-sm ${theme === 'dark' ? 'text-slate-300 bg-slate-800/50 border-slate-700/50' : 'text-slate-700 bg-white border-slate-200 shadow-sm'} px-3 py-1.5 rounded-full border`}>
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="Profile" className="w-5 h-5 rounded-full" />
                  ) : (
                    <User size={16} />
                  )}
                  {user.displayName?.split(' ')[0]}
                </div>
                <button 
                  onClick={handleLogout}
                  className={`text-slate-400 hover:text-red-400 transition-colors ${theme === 'dark' ? 'bg-slate-800/50 hover:bg-slate-800' : 'bg-white hover:bg-slate-50 shadow-sm'} p-2 rounded-lg border border-transparent hover:border-red-500/30`}
                  title="Sign Out"
                >
                  <LogOut size={18} />
                </button>
              </motion.div>
            ) : (
              <button 
                onClick={handleLogin}
                className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-900 px-4 py-2 rounded-lg font-medium text-sm transition-all shadow-lg shadow-teal-500/20 hover:shadow-teal-500/40"
              >
                <LogIn size={16} />
                Sign In with Google
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full z-10 flex flex-col gap-6">
        <AnimatePresence mode="wait">
        {!user ? (
          <motion.div 
            key="login"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex-grow flex items-center justify-center"
          >
            <div className={`max-w-lg w-full p-10 text-center relative overflow-hidden rounded-2xl ${theme === 'dark' ? 'glass-card' : 'bg-white shadow-xl border border-slate-100'}`}>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 to-emerald-500"></div>
              <div className={`mx-auto w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-inner ${theme === 'dark' ? 'bg-slate-800/50 border border-slate-700/50' : 'bg-slate-50 border border-slate-100'}`}>
                <TrendingUp size={40} className="text-teal-500" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Welcome to FinPulse Global</h2>
              <p className="mb-8 leading-relaxed text-slate-400">
                Your AI-powered terminal for global financial markets. Get real-time news aggregation, categorical filtering, and dynamic index monitoring.
              </p>
              <button 
                onClick={handleLogin}
                className="w-full flex justify-center items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all font-medium"
              >
                <LogIn size={20} className="text-teal-500" />
                Sign In to Access Dashboard
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className={`p-1.5 rounded-2xl flex items-center gap-1 overflow-x-auto no-scrollbar ${theme === 'dark' ? 'bg-slate-900/80 border border-slate-800' : 'bg-white border border-slate-200 shadow-sm'}`}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                    activeTab === cat.id 
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-900 shadow-lg shadow-teal-500/20' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <cat.icon size={16} />
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <LiveNewsFeed news={filteredNews} loading={loadingNews} />
              <SummaryCards 
                summary={summary} 
                loading={loadingSummary} 
                onGenerate={() => mutateSummary()} 
              />
            </div>
            
            <PodcastPlayer audioUrl={audioUrl} loading={loadingPodcast} onGenerate={() => mutatePodcast()} />
            <Disclaimer />
          </motion.div>
        )}
        </AnimatePresence>
      </main>

      <footer className={`border-t ${theme === 'dark' ? 'border-slate-800/80 bg-slate-900/50' : 'border-slate-200 bg-white/50'} mt-auto py-6 z-10 transition-colors duration-500`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2026 FinPulse Global. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Terminal Operational
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
