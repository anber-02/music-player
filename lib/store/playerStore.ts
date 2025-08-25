// stores/useUserStore.ts

import { Playlist, Song } from "@/lib/data";
import { create } from "zustand";

// song -> canción actual
// playlist -> playlist actual
// songs -> canciones de la playlist
export interface CurrentMusic {
  song: Song | null;
  songs: Song[];
  playlist: Playlist | null;
}

export interface PlayerStore {
  isPlaying: boolean;
  currentMusic: CurrentMusic;
  volume: number;
  setVolumen: (volumen: number) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setCurrentMusic: (currentMusic: CurrentMusic) => void;
  setCurrentSong: (song: Song) => void;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  isPlaying: false,
  currentMusic: { playlist: null, song: null, songs: [] },
  volume: 0.1,
  setVolumen: (volume) => set({ volume }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setCurrentMusic: (currentMusic) => {
    set({ currentMusic });
  },
  setCurrentSong: (song) =>
    set({ currentMusic: { ...get().currentMusic, song } }),
}));
