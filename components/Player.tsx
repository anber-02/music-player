import { useBackgroundAudio } from "@/hooks/useBackgroundAudio";
import { useModalStore } from "@/lib/store/modalStore";
import { usePlayerStore } from "@/lib/store/playerStore";
import { MaterialIcons } from "@expo/vector-icons";
import { useEffect } from "react";

import { type AudioPlayer } from "expo-audio";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import CustomSlider from "./CustomSlider";

const Pause = () => <MaterialIcons name="pause" size={28} color={"#fff"} />;
const Play = () => (
  <MaterialIcons name="play-circle" size={28} color={"#fff"} />
);
const Previous = () => (
  <MaterialIcons name="skip-previous" size={28} color={"#fff"} />
);
const Next = () => <MaterialIcons name="skip-next" size={28} color={"#fff"} />;

export function Player() {
  const { setVisible } = useModalStore((state) => state);
  const { currentMusic, isPlaying, setIsPlaying, setCurrentMusic } =
    usePlayerStore((state) => state);
  const { player, status } = useBackgroundAudio(
    currentMusic.song?.audioUrl || null
  );

  useEffect(() => {
    if (isPlaying) {
      player.play();
    } else {
      player.pause();
    }
  }, [isPlaying, currentMusic]);

  const handlePress = () => {
    setVisible(true);
  };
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
    <View style={styles.container}>
      <View className="shadow-lg" style={styles.player}>
        <TouchableOpacity
          onPress={handlePress}
          style={{ display: "flex", flexDirection: "row", flex: 1, gap: 8 }}
        >
          <Image
            style={{ width: 40, height: 40, borderRadius: 8 }}
            source={{ uri: currentMusic.song?.cover }}
          />
          <View>
            <Text className="text-red-100 ">{currentMusic.song?.title}</Text>
            <Text className="text-gray-400 ">
              {currentMusic.song?.artists.join(", ")}
            </Text>
          </View>
        </TouchableOpacity>

        <View className="flex flex-row gap-3">
          <TouchableOpacity onPress={handlePrevious}>
            <Previous />
          </TouchableOpacity>
          <TouchableOpacity onPress={playSound}>
            {isPlaying ? <Pause /> : <Play />}
          </TouchableOpacity>
          <TouchableOpacity onPress={handleNext}>
            <Next />
          </TouchableOpacity>
        </View>
      </View>

      <SongControl player={player} />
    </View>
  );
}

const SongControl = ({ player }: { player: AudioPlayer }) => {
  return (
    <CustomSlider
      onValueChange={(value) => {
        // esto despues
        // player.seekTo(value);
      }}
      value={player.currentTime}
      minimumValue={0}
      maximumValue={player.duration}
      trackHeight={2}
      trackColor="transparent"
      thumbSize={0}
      // activeTrackColor="#fff"
    />
  );
};

const styles = StyleSheet.create({
  // const colors = ["#383C70", "#071535", "#383C70"];
  container: {
    backgroundColor: "#071535ee",
    overflow: "hidden",
    padding: 8,
    display: "flex",
    borderRadius: 8,
    justifyContent: "space-between",
    alignItems: "center",
    position: "absolute",
    bottom: 80,
    right: 6,
    left: 6,
  },
  player: {
    paddingBottom: 5,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
