import { create } from "zustand";

export interface BackgroundAudioState {
  source: string | null;
  setSource: (source: string | null) => void;
}

export const useBackgroundAudioStore = create<BackgroundAudioState>((set) => ({
  source: null,
  setSource: (source) => set({ source }),
}));
