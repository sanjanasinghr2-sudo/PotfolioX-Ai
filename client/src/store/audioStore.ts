import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AudioState {
  hasAnsweredPrompt: boolean;
  isMusicEnabled: boolean;
  isSfxEnabled: boolean;
  volume: number;
  currentTrackUrl: string | null;
  isPlaying: boolean;
  setHasAnsweredPrompt: (val: boolean) => void;
  setMusicEnabled: (val: boolean) => void;
  setSfxEnabled: (val: boolean) => void;
  setVolume: (val: number) => void;
  setCurrentTrack: (url: string | null) => void;
  setIsPlaying: (val: boolean) => void;
  togglePlay: () => void;
}

export const useAudioStore = create<AudioState>()(
  persist(
    (set) => ({
      hasAnsweredPrompt: false,
      isMusicEnabled: false,
      isSfxEnabled: true,
      volume: 0.5,
      currentTrackUrl: null,
      isPlaying: false,
      setHasAnsweredPrompt: (val) => set({ hasAnsweredPrompt: val }),
      setMusicEnabled: (val) => set({ isMusicEnabled: val, isPlaying: val }),
      setSfxEnabled: (val) => set({ isSfxEnabled: val }),
      setVolume: (val) => set({ volume: val }),
      setCurrentTrack: (url) => set({ currentTrackUrl: url }),
      setIsPlaying: (val) => set({ isPlaying: val }),
      togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
    }),
    {
      name: 'portfolix-audio-preferences',
    }
  )
);
