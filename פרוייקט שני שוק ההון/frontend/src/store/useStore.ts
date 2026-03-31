import { create } from 'zustand';

export type NewsCategory = 'All' | 'Markets' | 'Sectors' | 'Stocks' | 'Crypto';

interface AppState {
  theme: 'dark' | 'light';
  activeTab: NewsCategory;
  searchQuery: string;
  isAudioPlaying: boolean;
  setAudioPlaying: (playing: boolean) => void;
  setActiveTab: (tab: NewsCategory) => void;
  setSearchQuery: (query: string) => void;
  toggleTheme: () => void;
}

export const useStore = create<AppState>((set) => ({
  theme: 'dark',
  activeTab: 'All',
  searchQuery: '',
  isAudioPlaying: false,
  setAudioPlaying: (playing) => set({ isAudioPlaying: playing }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
}));
