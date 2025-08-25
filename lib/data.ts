import RoyalSongNCS from "../assets/songs/ncs.mp3";
export interface Playlist {
  id: string;
  name: string;
  description?: string; // opcional
  createdAt: string; // ISO timestamp
  cover?: string; // opcional: imagen personalizada
  songIds: string[]; // IDs de canciones en la playlist
}
export const playlists: Playlist[] = [
  {
    id: "playlist-1",
    name: "Lo-fi para estudiar",
    description: "Relájate y enfócate con estos beats suaves.",
    createdAt: "2025-06-25T18:00:00Z",
    cover: "https://picsum.photos/id/1020/400/400", // Portada opcional
    songIds: ["4", "5"], // Golden Hour y Raindrops
  },
  {
    id: "playlist-2",
    name: "Viaje espacial",
    description: "Synthwave y ambient para flotar entre estrellas.",
    createdAt: "2025-06-24T15:30:00Z",
    cover: "https://picsum.photos/id/1016/400/400",
    songIds: ["1", "2", "3"], // Ocean Breeze, Starlight, Neon City
  },
];
export interface Song {
  id: string;
  title: string;
  artists: string[]; // permite múltiples artistas
  album?: string;
  duration: number; // en segundos
  genre?: string;
  cover: string; // URL o path local de la portada
  audioUrl: string; // URL o path local del audio
}

export const songs = [
  {
    id: "1",
    title: "Ocean Breeze",
    artists: ["Luna Nova"],
    album: "Dreamscapes",
    duration: 215,
    genre: "Ambient",
    cover: "https://picsum.photos/id/1002/400/400",
    // audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    audioUrl: RoyalSongNCS,
  },
  {
    id: "2",
    title: "Starlight",
    artists: ["Eclipse", "Aurora Sky"],
    album: "Galactic Echoes",
    duration: 189,
    genre: "Chill",
    cover: "https://picsum.photos/id/1016/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: "3",
    title: "Neon City",
    artists: ["RetroWave"],
    album: "Midnight Drive",
    duration: 202,
    genre: "Synthwave",
    cover: "https://picsum.photos/id/1025/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    id: "4",
    title: "Golden Hour",
    artists: ["Aurora Sky", "Echoes"],
    album: "Sunset Stories",
    duration: 248,
    genre: "Lo-fi",
    cover: "https://picsum.photos/id/1020/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  },
  {
    id: "5",
    title: "Raindrops",
    artists: ["Echoes"],
    album: "Melancholy Nights",
    duration: 196,
    genre: "Piano",
    cover: "https://picsum.photos/id/1003/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
  {
    id: "6",
    title: "Raindrops",
    artists: ["Echoes"],
    album: "Melancholy Nights",
    duration: 196,
    genre: "Piano",
    cover: "https://picsum.photos/id/1003/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
  {
    id: "7",
    title: "Raindrops",
    artists: ["Echoes"],
    album: "Melancholy Nights",
    duration: 196,
    genre: "Piano",
    cover: "https://picsum.photos/id/1003/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
  {
    id: "8",
    title: "Raindrops",
    artists: ["Echoes"],
    album: "Melancholy Nights",
    duration: 196,
    genre: "Piano",
    cover: "https://picsum.photos/id/1003/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
];
