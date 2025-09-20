// stores/useUserStore.ts

import { Playlist as Playlists, Song } from "@/lib/data";
import { Track } from "react-native-track-player";
import { create } from "zustand";

// Crear los types utilizando react native track player

export type Playlist = {
  name: string;
  tracks: Track[];
  preview: string;
};

export type Artist = {
  name: string;
  tracks: Track[];
};

export type TrackWithPlaylist = Track & {
  playlist?: string[];
};

interface InitialState {
  tracks: TrackWithPlaylist[];
  toggleTrackFavorite: (track: Track) => void;
  addToPlaylist: (track: Track, playlists: string) => void;
  setTracks: (tracks: TrackWithPlaylist[]) => void;
}

// tracks -> canciones
// toggleFavorites -> alternar favoritos
// addToPlaylist -> agregar a la lista de reproducción

export const useTrackStore = create<InitialState>((set, get) => ({
  tracks: [],
  toggleTrackFavorite: (track) => {
    set({
      tracks: get().tracks.map((t) =>
        t.id === track.id ? { ...t, favorite: !t.favorite } : t
      ),
    });
  },
  addToPlaylist: (track, playlists) => {
    set({
      tracks: get().tracks.map((t) =>
        t.id === track.id
          ? { ...t, playlist: [...(t.playlist ?? []), playlists] }
          : t
      ),
    });
  },
  setTracks: (tracks) => {
    set({ tracks });
  },
}));

export const useFavorites = () => {
  const favorites = useTrackStore((state) =>
    state.tracks.filter((t) => t.favorite)
  );
  return {
    favorites,
  };
};

// song -> canción actual
// playlist -> playlist actual
// songs -> canciones de la playlist
export interface CurrentMusic {
  song: Song | null;
  songs: Song[];
  playlist: Playlists | null;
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
