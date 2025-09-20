import * as MediaLibrary from "expo-media-library";
import { getMusicMetadata } from "react-native-music-metadata";

const getMusicFiles = async () => {
  // Solicita permisos de acceso a la biblioteca de medios.
  const { status } = await MediaLibrary.requestPermissionsAsync();
  if (status !== "granted") {
    console.log("Permissions not granted!");
    return [];
  }

  // Obtiene los primeros 20 archivos de audio.
  const media = await MediaLibrary.getAssetsAsync({
    mediaType: MediaLibrary.MediaType.audio,
    first: 20,
    sortBy: [[MediaLibrary.SortBy.creationTime, false]],
  });

  if (!media.assets || media.assets.length === 0) {
    console.log("No audio files found.");
    return [];
  }

  // Mapea los activos para obtener los metadatos de cada uno.
  // Usamos Promise.all para que todas las llamadas se ejecuten en paralelo.
  const filesWithMetadata = await Promise.all(
    media.assets.map(async (asset) => {
      try {
        const metadata = await getMusicMetadata(asset.uri);
        // Retorna un nuevo objeto que contiene la información del activo
        // y los metadatos obtenidos.
        return {
          ...asset,
          title: metadata.title,
          artist: metadata.artist,
          album: metadata.album,
        };
      } catch (error) {
        // En caso de error, retorna solo el activo sin metadatos adicionales.
        console.error(`Error getting metadata for ${asset.uri}:`, error);
        return asset;
      }
    })
  );

  return filesWithMetadata;
};

export const loadUserSongs = async () => {
  const assets = await getMusicFiles();
  console.log("Archivos de música obtenidos:", assets);

  const getArtistAndTitle = (filename: string) => {
    console.log(filename);
    let title = "Unknown";
    let artist = "Unknown";
    const values = filename.split("-");

    if (values.length > 1) {
      artist = values[0];
      title = values[1];
    } else {
      title = values[0];
    }
    return { title, artist };
  };

  // const metadata = await readAudioMetadata(media[50].uri);
  // console.log("Metadatos de la canción:", metadata);

  const songs = assets.map((asset) => {
    const extension = asset.filename.split(".").pop();
    const { title, artist } = getArtistAndTitle(asset.filename);

    return {
      id: asset.id,
      /**
       * regex => para quitar la extensión del archivo
       *  \. => busca un punto
       * [^/.]+ => busca cualquier cosa que no sea un punto o una barra invertida
       * $ => busca el final
       * Example: "song.mp3" => "song" elimina solo la ultima parte
       * */
      cover: asset.uri,
      title: title.replace(/\.[^/.]+$/, ""),
      duration: asset.duration,
      album: asset.albumId,
      artists: [extension === "m4a" ? "Unknown" : artist.split("-")[0]],
      audioUrl: asset.uri,
    };
  });

  usePlayerStore.getState().setCurrentMusic({
    playlist: null,
    song: null,
    songs,
  });

  const lastTrack = songs[songs.length - 1];
  // obtener metadata
  console.log("Última canción:", lastTrack);

  try {
    const metadata = await getMusicMetadata(lastTrack.audioUrl);
    console.log("Metadata:", metadata);
    // metadata.artwork es base64
    // metadata.title, metadata.artist, etc.
  } catch (error) {
    console.error("Error leyendo metadatos:", error);
  }

  return songs;
};
