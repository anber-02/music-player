import { Layout } from "@/components/Layout";
import { StyledText } from "@/components/StyledText";
import { useBackgroundAudio } from "@/hooks/useBackgroundAudio";
import { Next, Pause, Play, Previous } from "@/icons/controls";
import { usePlayerStore } from "@/lib/store/playerStore";
import React, { useEffect, useRef } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

export default function DetailSongScreen() {
  const { currentMusic, isPlaying, setIsPlaying, setCurrentMusic } =
    usePlayerStore((state) => state);
  const { player } = useBackgroundAudio();
  const flatListRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      player.play();
    } else {
      player.pause();
    }
  }, [isPlaying, currentMusic, player]);

  // Efecto para scrollear al índice actual cuando cambia la canción
  useEffect(() => {
    if (flatListRef.current && currentMusic.songs && currentMusic.song) {
      const currentIndex = currentMusic.songs.findIndex(
        (s) => s.id === currentMusic.song?.id
      );

      if (currentIndex >= 0) {
        setTimeout(() => {
          flatListRef.current?.scrollToIndex({
            index: currentIndex,
            animated: true,
          });
        }, 100);
      }
    }
  }, [currentMusic.song]);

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

  // Función getItemLayout requerida para scrollToIndex
  const getItemLayout = (data, index) => ({
    length: screenDimensions.width,
    offset: screenDimensions.width * index,
    index,
  });

  // Función para manejar errores de scroll
  const onScrollToIndexFailed = (error) => {
    const offset = error.averageItemLength * error.index;
    flatListRef.current?.scrollToOffset({ offset, animated: false });
    setTimeout(() => {
      flatListRef.current?.scrollToIndex({
        index: error.index,
        animated: true,
      });
    }, 100);
  };

  const currentIndex =
    currentMusic.songs?.findIndex((s) => s.id === currentMusic.song?.id) || 0;

  return (
    <Layout style={styles.layout}>
      <View style={styles.flatListContainer}>
        <FlatList
          ref={flatListRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          data={currentMusic.songs || []}
          keyExtractor={(item) => item.id}
          getItemLayout={getItemLayout} // ✅ Necesario para scrollToIndex
          onScrollToIndexFailed={onScrollToIndexFailed} // ✅ Maneja errores
          initialScrollIndex={currentIndex}
          onViewableItemsChanged={({ viewableItems }) => {
            if (viewableItems.length > 0) {
              const visibleSong = viewableItems[0]?.item;
              console.log("Visible song:", visibleSong?.title);
            }
          }}
          viewabilityConfig={{
            itemVisiblePercentThreshold: 50, // Cuando el 50% del item es visible
          }}
          renderItem={({ item }) => {
            const isActive = item.id === currentMusic.song?.id;
            return (
              <View
                style={[
                  styles.songInfo,
                  isActive && { backgroundColor: "#212100" },
                ]}
              >
                <Image
                  style={styles.image}
                  source={{
                    uri: "https://picsum.photos/id/1016/400/400",
                  }}
                />
                <View style={styles.textContainer}>
                  <StyledText type="title">{item.title}</StyledText>
                  <StyledText style={styles.artist}>
                    {item.artists?.join(", ") || "Unknown Artist"}
                  </StyledText>
                </View>
              </View>
            );
          }}
        />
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
    </Layout>
  );
}

const screenDimensions = Dimensions.get("screen");

const styles = StyleSheet.create({
  layout: {
    flex: 1,
    justifyContent: "space-between",
  },
  flatListContainer: {
    flex: 1,
    justifyContent: "center",
  },
  songInfo: {
    alignSelf: "center",
    alignItems: "center",
    gap: 16,
    width: screenDimensions.width,
    padding: 20,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "70%",
    borderRadius: 24,
    resizeMode: "cover",
  },
  textContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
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
    paddingVertical: 20,
    marginBottom: 20,
  },
});
