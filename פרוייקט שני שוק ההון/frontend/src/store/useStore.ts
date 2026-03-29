import { create } from 'zustand';

interface AppState {
  theme: 'dark' | 'light';
  isAudioPlaying: boolean;
  setAudioPlaying: (playing: boolean) => void;
  toggleTheme: () => void;
}

export const useStore = create<AppState>((set) => ({
  theme: 'dark',
  isAudioPlaying: false,
  setAudioPlaying: (playing) => set({ isAudioPlaying: playing }),
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
}));
