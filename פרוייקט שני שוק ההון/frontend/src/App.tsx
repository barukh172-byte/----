import { useEffect } from 'react';
import { LogIn, LogOut, TrendingUp, User } from 'lucide-react';
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import type { User as FirebaseUser } from 'firebase/auth';
import { auth } from './firebase';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from './store/useStore';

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
  timestamp?: string;
}

// API Functions
const fetchNewsApi = async (): Promise<NewsItem[]> => {
  const { data } = await axios.get('/api/news');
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

  // Auth Query
  const { data: user, isLoading: loadingAuth } = useQuery<FirebaseUser | null>({
    queryKey: ['auth'],
    queryFn: () => new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        resolve(currentUser);
        unsubscribe(); // we manually resolve once for initial state
      });
    }),
    staleTime: Infinity,
  });

  // Listen for realtime auth changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      queryClient.setQueryData(['auth'], currentUser);
    });
    return () => unsubscribe();
  }, [queryClient]);

  // Data Queries
  const { data: news = [], isLoading: loadingNews } = useQuery({
    queryKey: ['news'],
    queryFn: fetchNewsApi,
    enabled: !!user,
    refetchInterval: 60000, // Refetch every minute
  });

  const { data: summary = '', mutate: mutateSummary, isPending: loadingSummary } = useMutation({
    mutationFn: () => generateSummaryApi(news),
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

  if (loadingAuth) return null; // Or a sleek loader

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-[var(--color-background)] text-slate-100' : 'bg-slate-50 text-slate-900'} flex flex-col font-sans relative overflow-hidden transition-colors duration-500`}>
      {/* Background ambient light */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Header */}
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

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full z-10 flex flex-col gap-6">
        <AnimatePresence mode="wait">
        {!user ? (
          <motion.div 
            key="login"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="flex-grow flex items-center justify-center"
          >
            <div className={`max-w-lg w-full p-10 text-center relative overflow-hidden rounded-2xl ${theme === 'dark' ? 'glass-card' : 'bg-white shadow-xl border border-slate-100'}`}>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 to-emerald-500"></div>
              <div className={`mx-auto w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-inner ${theme === 'dark' ? 'bg-slate-800/50 border border-slate-700/50' : 'bg-slate-50 border border-slate-100'}`}>
                <TrendingUp size={40} className="text-teal-500" />
              </div>
              <h2 className={`text-2xl font-bold mb-4 ${theme === 'light' ? 'text-slate-900' : ''}`}>Welcome to FinPulse Global</h2>
              <p className={`mb-8 leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                Your AI-powered terminal for global financial markets. Get real-time news aggregation from US sources, executive summaries, and dual-host podcast synthesis.
              </p>
              <button 
                onClick={handleLogin}
                className={`w-full flex justify-center items-center gap-2 px-6 py-3 rounded-xl border transition-all shadow-lg text-lg font-medium group ${theme === 'dark' ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700 hover:border-teal-500/50' : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200 hover:border-teal-500'}`}
              >
                <LogIn size={20} className="text-teal-500 group-hover:scale-110 transition-transform" />
                Sign In to Access Dashboard
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, staggerChildren: 0.1 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                <LiveNewsFeed news={news} loading={loadingNews} />
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <SummaryCards summary={summary} loading={loadingSummary} onGenerate={() => mutateSummary()} />
              </motion.div>
            </div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="w-full">
              <PodcastPlayer audioUrl={audioUrl} loading={loadingPodcast} onGenerate={() => mutatePodcast()} />
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <Disclaimer />
            </motion.div>
          </motion.div>
        )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className={`border-t ${theme === 'dark' ? 'border-slate-800/80 bg-slate-900/50' : 'border-slate-200 bg-white/50'} mt-auto py-6 z-10 transition-colors duration-500`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2026 FinPulse Israel. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            System Operational
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
