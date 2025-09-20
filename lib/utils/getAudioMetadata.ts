// import NodeID3 from "node-id3";
// import RNFS from "react-native-fs";

// export const readAudioMetadata = async (uri: string) => {
//   try {
//     // Asegúrate de que la URI comience con 'file://'
//     const filePath = uri.replace("file://", "");

//     // Lee el archivo MP3 como buffer
//     const fileBuffer = await RNFS.readFile(filePath, "base64"); // Leemos el archivo en formato Base64
//     const buffer = Buffer.from(fileBuffer, "base64"); // Convertimos el base64 a un buffer

//     // Usamos node-id3 para leer los metadatos
//     const tags = NodeID3.read(buffer);

//     // Muestra los metadatos
//     console.log("Metadatos de la canción:", tags);
//     console.log("Título:", tags.title);
//     console.log("Artista:", tags.artist);
//     console.log("Álbum:", tags.album);
//     // console.log("Carátula:", tags.picture); // Carátula en base64 si está disponible
//   } catch (error) {
//     console.error("Error al leer los metadatos:", error);
//   }
// };
