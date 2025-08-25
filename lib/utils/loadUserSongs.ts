import * as MediaLibrary from "expo-media-library";
import { usePlayerStore } from "../store/playerStore";

const getMusicFiles = async () => {
  const { status } = await MediaLibrary.requestPermissionsAsync();
  if (status !== "granted") return [];

  const media = await MediaLibrary.getAssetsAsync({
    mediaType: MediaLibrary.MediaType.audio,
    first: 100,
    sortBy: [[MediaLibrary.SortBy.creationTime, false]],
  });

  return media.assets;
};

export const loadUserSongs = async () => {
  const media = await getMusicFiles();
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

  const songs = media.map((asset) => {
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

  return songs;
};
