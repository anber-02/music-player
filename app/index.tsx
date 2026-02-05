import { Layout } from "@/components/Layout";
import { usePlayerStore } from "@/lib/store/playerStore";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { Player } from "@/components/Player";
import { StyledText } from "@/components/StyledText";

// import { useNavigation } from "expo-router";

export default function HomeScreen() {
  // const navigation = useNavigation();
  const [favorites, setFavorites] = useState<string[]>([]);
  const { setCurrentSong, setIsPlaying, currentMusic } = usePlayerStore(
    (state) => state
  );

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };
  return (
    <Layout>
      <View style={styles.header}>
        <StyledText>Songs</StyledText>
        <TouchableOpacity>
          <StyledText>See All</StyledText>
        </TouchableOpacity>
      </View>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {currentMusic.songs.map((song, index) => {
          let bg =
            currentMusic.song?.id === song.id
              ? "rgba(255,255,255,0.2)"
              : "transparent";

          return (
            <TouchableOpacity
              style={[{ backgroundColor: bg }, styles.songContainer]}
              key={index}
              onPress={() => {
                setIsPlaying(true);
                // setCurrentMusic({ song, playlist: null, songs: song });
                setCurrentSong(song);
              }}
            >
              <Image
                source={{
                  uri: "https://picsum.photos/id/1016/400/400",
                }}
                style={styles.songImage}
              />
              <View style={styles.songInfo}>
                <View>
                  <StyledText fontSize="medium">
                    {song.title
                      .slice(0, 30)
                      .concat(song.title.length > 30 ? "..." : "")}
                  </StyledText>
                  <StyledText fontSize="small" color="icon">
                    {song.artists}
                  </StyledText>
                </View>
                <TouchableOpacity onPress={() => toggleFavorite(song.id)}>
                  <Ionicons
                    name={
                      favorites.includes(song.id) ? "heart" : "heart-outline"
                    }
                    color="white"
                    size={28}
                  />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      <Player />
    </Layout>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  songContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  songImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 4,
  },
  songInfo: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
