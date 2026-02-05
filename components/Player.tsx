import { useBackgroundAudio } from "@/hooks/useBackgroundAudio";
import { usePlayerStore } from "@/lib/store/playerStore";
import { MaterialIcons } from "@expo/vector-icons";

import CustomSlider from "@/components/CustomSlider";
import { StyledText } from "@/components/StyledText";
import { useModalStore } from "@/lib/store/modalStore";
import { type AudioPlayer } from "expo-audio";
import { useNavigation } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Pause = () => <MaterialIcons name="pause" size={28} color={"#fff"} />;
const Play = () => (
  <MaterialIcons name="play-circle" size={28} color={"#fff"} />
);
const Previous = () => (
  <MaterialIcons name="skip-previous" size={28} color={"#fff"} />
);
const Next = () => <MaterialIcons name="skip-next" size={28} color={"#fff"} />;

export function Player() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { setVisible } = useModalStore((state) => state);
  const { currentMusic, isPlaying, setIsPlaying, setCurrentMusic } =
    usePlayerStore((state) => state);
  const { player, status, setSource } = useBackgroundAudio();
  useEffect(() => {
    setSource(currentMusic.song?.audioUrl || null);
  }, [currentMusic.song?.audioUrl]);

  useEffect(() => {
    if (isPlaying) {
      player.play();
    } else {
      player.pause();
    }
  }, [isPlaying, currentMusic, player]);

  const handlePress = () => {
    navigation.navigate("detail-song");
    // setVisible(true);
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
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <View style={styles.player}>
        <TouchableOpacity
          onPress={handlePress}
          style={{ display: "flex", flexDirection: "row", flex: 1, gap: 8 }}
        >
          <Image
            style={{ width: 40, height: 40, borderRadius: 8, marginRight: 4 }}
            source={{ uri: currentMusic.song?.cover }}
          />
          <View>
            <StyledText fontSize="small">
              {currentMusic.song?.title
                .slice(0, 30)
                .concat(currentMusic.song?.title.length > 30 ? "..." : "")}
            </StyledText>
            <StyledText fontSize="small" color="icon">
              {currentMusic.song?.artists.join(", ")}
            </StyledText>
          </View>
        </TouchableOpacity>

        <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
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
        player.seekTo(value);
      }}
      value={player.currentTime}
      minimumValue={0}
      maximumValue={player.duration}
      trackHeight={4}
      trackColor="transparent"
      thumbSize={5}
      // activeTrackColor="#fff"
    />
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#071535ee",
    overflow: "hidden",
    padding: 8,
    paddingBottom: 16,
    display: "flex",
    borderRadius: 8,
    justifyContent: "space-between",
    alignItems: "center",
    position: "absolute",
    bottom: 0,
    right: 0,
    left: 0,
  },
  player: {
    paddingBottom: 5,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
