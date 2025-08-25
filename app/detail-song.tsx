// 2. Crea un nuevo archivo: app/detail-song.tsx
import { Layout } from "@/components/Layout";
import { ThemedText } from "@/components/ThemedText";
import { Next, Play, Previous } from "@/icons/controls";
import { usePlayerStore } from "@/lib/store/playerStore";
import React from "react";
import { Dimensions, Image, StyleSheet, View } from "react-native";

export default function DetailSongScreen() {
  const { currentMusic } = usePlayerStore((state) => state);
  const { song } = currentMusic;

  return (
    <Layout detail>
      <View style={styles.content}>
        <View style={styles.songInfo}>
          <Image style={styles.image} source={{ uri: song?.cover }} />
          <View style={styles.textContainer}>
            <ThemedText type="title">{song?.title}</ThemedText>
            <ThemedText style={styles.artist}>{song?.artists}</ThemedText>
          </View>
        </View>

        <View style={styles.controls}>
          <Previous />
          <Play />
          <Next />
          {/* <ThemedText>Sección de controles</ThemedText>
          <ThemedText>Sección de controles</ThemedText> */}
        </View>
      </View>
    </Layout>
  );
}

const screenDimensions = Dimensions.get("screen");

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: "space-around",
    alignItems: "center",
    overflow: "hidden",
  },
  songInfo: {
    alignItems: "center",
    gap: 32,
  },
  image: {
    width: screenDimensions.width - 40,
    height: screenDimensions.height / 2.5,
    borderRadius: 24,
    resizeMode: "cover",
  },
  textContainer: {
    alignItems: "center",
    gap: 8,
  },
  artist: {
    color: "#ccc",
  },
  controls: {
    width: "100%",
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },
});
