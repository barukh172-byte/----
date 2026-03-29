import React from 'react';
import { ExternalLink, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface NewsItem {
  id: string;
  source: string;
  title: string;
  link: string;
  timestamp?: string;
}

interface LiveNewsFeedProps {
  news: NewsItem[];
  loading: boolean;
}

const LiveNewsFeed: React.FC<LiveNewsFeedProps> = ({ news, loading }) => {
  if (loading) {
    return (
      <div className="glass-card p-6 h-[400px] flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          className="rounded-full h-8 w-8 border-b-2 border-teal-500"
        ></motion.div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 h-[400px] flex flex-col">
      <h2 className="text-xl font-semibold mb-4 text-slate-100 flex items-center gap-2">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
        Live News Feed
      </h2>
      
      <div className="overflow-y-auto pr-2 flex-grow space-y-4 custom-scrollbar">
        {news.length === 0 ? (
          <p className="text-slate-400 text-center mt-10">No recent news available.</p>
        ) : (
          news.map((item, index) => (
            <motion.a 
              key={item.id || index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="p-4 rounded-xl bg-slate-800/40 hover:bg-slate-700/60 border border-slate-700/30 transition-colors duration-300 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold px-2 py-1 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/20">
                    {item.source}
                  </span>
                  {item.timestamp && (
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock size={12} /> {item.timestamp}
                    </span>
                  )}
                </div>
                <h3 className="text-slate-200 font-medium group-hover:text-teal-400 transition-colors leading-snug pr-6 relative">
                  {item.title}
                  <ExternalLink size={14} className="absolute right-0 top-1 opacity-0 group-hover:opacity-100 transition-opacity text-teal-500" />
                </h3>
              </div>
            </motion.a>
          ))
        )}
      </div>
    </div>
  );
};

export default LiveNewsFeed;
