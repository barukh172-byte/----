import React, { useMemo } from 'react';
import { ExternalLink, Clock, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore, type NewsCategory } from '../store/useStore';

interface NewsItem {
  id: string;
  source: string;
  title: string;
  link: string;
  category?: string;
  timestamp?: string;
}

interface LiveNewsFeedProps {
  news: NewsItem[];
  loading: boolean;
}

const LiveNewsFeed: React.FC<LiveNewsFeedProps> = ({ news, loading }) => {
  const activeTab = useStore((state) => state.activeTab);
  const searchQuery = useStore((state) => state.searchQuery);
  const setSearchQuery = useStore((state) => state.setSearchQuery);

  // Memoized filtering logic
  const filteredNews = useMemo(() => {
    return news.filter((item) => {
      const matchesTab = activeTab === 'All' || item.category === activeTab;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           item.category?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [news, activeTab, searchQuery]);

  if (loading) {
    return (
      <div className="glass-card p-6 h-[500px] flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          className="rounded-full h-8 w-8 border-b-2 border-teal-500"
        ></motion.div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 h-[500px] flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
          Live Market Feed
        </h2>
        
        <div className="relative group flex-grow max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-teal-500 transition-colors" size={16} />
          <input 
            type="text"
            placeholder="Search tickers or news..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-teal-500/50 transition-all placeholder:text-slate-600"
          />
        </div>
      </div>
      
      <div className="overflow-y-auto pr-2 flex-grow space-y-4 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {filteredNews.length === 0 ? (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-slate-400 text-center mt-10"
            >
              No news found for this criteria.
            </motion.p>
          ) : (
            filteredNews.map((item, index) => (
              <motion.a 
                key={item.id || index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                whileHover={{ x: 4 }}
              >
                <div className="p-4 rounded-xl bg-slate-800/40 hover:bg-slate-700/60 border border-slate-700/30 transition-all duration-300 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex gap-2">
                      <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/20">
                        {item.source}
                      </span>
                      {item.category && (
                        <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/20">
                          {item.category}
                        </span>
                      )}
                    </div>
                    {item.timestamp && (
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Clock size={11} /> {item.timestamp}
                      </span>
                    )}
                  </div>
                  <h3 className="text-slate-200 text-sm font-medium group-hover:text-teal-400 transition-colors leading-snug pr-6 relative">
                    {item.title}
                    <ExternalLink size={12} className="absolute right-0 top-1 opacity-0 group-hover:opacity-100 transition-opacity text-teal-500" />
                  </h3>
                </div>
              </motion.a>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LiveNewsFeed;
