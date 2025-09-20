// types.d.ts
declare module "react-native-music-metadata" {
  interface MusicMetadata {
    title?: string;
    artist?: string;
    album?: string;
    genre?: string;
    duration?: number; // en segundos
    trackNumber?: string;
    year?: string;
    artwork?: string; // base64 string (JPEG/PNG)
  }

  /**
   * Obtiene metadatos de un archivo de audio
   * @param uri - file:// o content:// URI del archivo
   * @returns Metadatos o lanza error si falla
   */
  export function getMusicMetadata(uri: string): Promise<MusicMetadata>;
}
