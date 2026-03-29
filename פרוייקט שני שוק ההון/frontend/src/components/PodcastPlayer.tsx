import React, { useRef, useState } from 'react';
import { Play, Pause, Headphones, Radio, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface PodcastPlayerProps {
  audioUrl?: string; // URL to the generated audio
  loading: boolean;
  onGenerate: () => void;
}

const PodcastPlayer: React.FC<PodcastPlayerProps> = ({ audioUrl, loading, onGenerate }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="glass-card p-6 relative overflow-hidden group">
      {/* Decorative pulse background */}
      <motion.div 
        animate={{ scale: isPlaying ? [1, 1.2, 1] : 1, opacity: isPlaying ? [0.5, 0.8, 0.5] : 0.5 }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        className="absolute -bottom-10 -right-10 w-40 h-40 bg-teal-500/20 rounded-full blur-3xl"
      ></motion.div>
      
      <div className="flex justify-between items-start mb-6 z-10 relative">
        <h2 className="text-xl font-semibold text-slate-100 flex items-center gap-2">
          <Headphones className="text-teal-400" size={22} />
          <span className="premium-gradient-text">FinPulse</span> Daily Podcast
        </h2>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onGenerate}
          disabled={loading || !!audioUrl}
          className="bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/30 px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="h-3 w-3 border-b-2 border-teal-400 rounded-full"
              ></motion.div>
              Synthesizing...
            </>
          ) : (
            <>
              <Radio size={14} />
              Generate Audio
            </>
          )}
        </motion.button>
      </div>

      <div className="flex items-center bg-slate-800/60 rounded-xl p-4 border border-slate-700/50 shadow-inner z-10 relative backdrop-blur-sm">
        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-teal-500/20 flex-shrink-0">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={togglePlay}
            disabled={!audioUrl}
            className={`text-slate-900 ${!audioUrl ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
          </motion.button>
        </div>
        
        <div className="ml-4 flex-grow">
          <div className="flex justify-between items-center mb-1">
            <span className="text-slate-200 font-medium text-sm flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75 ${isPlaying ? 'block' : 'hidden'}`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${audioUrl ? 'bg-teal-500' : 'bg-slate-600'}`}></span>
              </span>
              Hosts: Ido & Dana
            </span>
            <span className="text-xs text-slate-400">02:00</span>
          </div>
          
          <div className="h-1.5 bg-slate-700/80 rounded-full overflow-hidden w-full relative group/progress cursor-pointer">
            {/* Fake progress bar styling */}
            <motion.div 
              initial={{ width: '0%' }}
              animate={{ width: isPlaying ? '33%' : audioUrl ? '0%' : '0%' }}
              transition={{ duration: isPlaying ? 30 : 0.5, ease: 'linear' }}
              className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full"
            ></motion.div>
            <div className={`absolute top-0 right-0 h-full w-full flex items-center ${isPlaying ? 'block' : 'hidden'}`}>
                {/* Visualizer bars placeholder */}
                <div className="w-full flex justify-around opacity-20">
                    {[...Array(20)].map((_, i) => (
                        <motion.div 
                          key={i} 
                          animate={{ height: isPlaying ? [`${Math.random() * 40}%`, `${Math.random() * 100}%`, `${Math.random() * 40}%`] : '10%' }}
                          transition={{ repeat: Infinity, duration: Math.random() * 0.5 + 0.3, ease: 'easeInOut' }}
                          className="w-1 bg-teal-400 rounded-sm" 
                        ></motion.div>
                    ))}
                </div>
            </div>
          </div>
        </div>

        <div className="ml-4 flex items-center text-slate-400">
          <Volume2 size={18} className="hover:text-teal-400 cursor-pointer transition-colors" />
        </div>
      </div>

      {audioUrl && (
        <audio 
          ref={audioRef} 
          src={audioUrl} 
          onEnded={() => setIsPlaying(false)}
          className="hidden" 
        />
      )}
      
      {!audioUrl && !loading && (
        <p className="text-slate-500 text-xs mt-4 text-center z-10 relative">
          No episode generated yet. Press generate to create today's financial summary with our AI hosts.
        </p>
      )}
    </div>
  );
};

export default PodcastPlayer;
