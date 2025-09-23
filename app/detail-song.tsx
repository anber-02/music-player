import { Layout } from "@/components/Layout";
import { StyledText } from "@/components/StyledText";
import { useBackgroundAudio } from "@/hooks/useBackgroundAudio";
import { Next, Pause, Play, Previous } from "@/icons/controls";
import { usePlayerStore } from "@/lib/store/playerStore";
import React, { useEffect } from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

export default function DetailSongScreen() {
  const { currentMusic, isPlaying, setIsPlaying, setCurrentMusic } =
    usePlayerStore((state) => state);
  const { player } = useBackgroundAudio();
  const { song } = currentMusic;

  useEffect(() => {
    if (isPlaying) {
      player.play();
    } else {
      player.pause();
    }
  }, [isPlaying, currentMusic, player]);

  const playSound = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    const { song, songs, playlist } = currentMusic;

    const currentIndex = songs.findIndex((s) => s.id === song?.id);
    const nextIndex = (currentIndex + 1) % songs.length;
    const nextSong = songs[nextIndex];

    setCurrentMusic({
      song: nextSong,
      playlist: playlist,
      songs: songs,
    });
  };

  const handlePrevious = () => {
    const { song, songs, playlist } = currentMusic;

    const currentIndex = songs.findIndex((s) => s.id === song?.id);
    const previousIndex = (currentIndex - 1 + songs.length) % songs.length;
    const previousSong = songs[previousIndex];

    setCurrentMusic({
      song: previousSong,
      playlist: playlist,
      songs: songs,
    });
  };

  return (
    <Layout detail>
      <View style={styles.content}>
        <View style={styles.songInfo}>
          <Image style={styles.image} source={{ uri: song?.cover }} />
          <View style={styles.textContainer}>
            <StyledText type="title">{song?.title}</StyledText>
            <StyledText style={styles.artist}>{song?.artists}</StyledText>
          </View>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity onPress={handlePrevious}>
            <Previous />
          </TouchableOpacity>
          <TouchableOpacity onPress={playSound}>
            {isPlaying ? <Pause size={80} /> : <Play />}
          </TouchableOpacity>
          <TouchableOpacity onPress={handleNext}>
            <Next />
          </TouchableOpacity>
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
