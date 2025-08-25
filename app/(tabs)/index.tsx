import { Layout } from "@/components/Layout";
import { Playlists } from "@/components/Playlists";
import { usePlayerStore } from "@/lib/store/playerStore";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { loadUserSongs } from "@/lib/utils/loadUserSongs";
import * as MediaLibrary from "expo-media-library";
import { useNavigation } from "expo-router";

export default function HomeScreen() {
  const navigation = useNavigation();
  const [favorites, setFavorites] = useState<string[]>([]);
  const { setCurrentSong, setIsPlaying, currentMusic } = usePlayerStore(
    (state) => state
  );
  useEffect(() => {
    (async () => {
      navigation.navigate("/detail-song");
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status === "granted") {
        loadUserSongs();
        // await loadUserSongs(); // también puedes cargar las canciones de inmediato
      }
    })();
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };
  return (
    <Layout className="ml-4">
      <View
        className="mr-4 px-4 py-1 mt-4 rounded-md"
        style={{ backgroundColor: "#ffffff10" }}
      >
        <TextInput
          className="text-white rounded-md placeholder:text-gray-400"
          inputMode="search"
          placeholder="Songs or artists"
        />
      </View>
      <View className="mt-3 space-y-4">
        <View className="flex py-1 flex-row items-center justify-between pr-4">
          <Text className="text-3xl font-bold text-white">Your playlists</Text>
          <TouchableOpacity>
            <Text className="text-gray-400 capitalize">see all</Text>
          </TouchableOpacity>
        </View>
        {/* render playlists */}
        <Playlists />
      </View>
      <View className="mt-3">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="text-xl font-bold text-white">Songs</Text>
          <TouchableOpacity className="mr-4">
            <Text className="text-gray-400">See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          contentContainerStyle={{ paddingBottom: 500 }}
          showsVerticalScrollIndicator={false}
        >
          {currentMusic.songs.map((song, index) => {
            let bg =
              currentMusic.song?.id === song.id
                ? "rgba(255,255,255,0.2)"
                : "transparent";

            return (
              <TouchableOpacity
                style={{ backgroundColor: bg }}
                className="mr-4 mb-4 flex-row rounded-2xl items-center"
                key={index}
                onPress={() => {
                  setIsPlaying(true);
                  // setCurrentMusic({ song, playlist: null, songs: songs });
                  setCurrentSong(song);
                }}
              >
                <Image
                  source={{ uri: song.cover }}
                  style={{ width: 80, height: 80 }}
                  className="rounded-2xl"
                />
                <View className="flex-1 w-full flex flex-row justify-center px-3 space-y-3">
                  <View className="flex-1 justify-center pl-3 space-y-3">
                    <Text className="font-semibold text-xl  text-slate-200">
                      {song.title}
                    </Text>
                    <Text className="text-base text-gray-500">
                      {song.artists}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => toggleFavorite(song.id)}
                    className="flex justify-center items-center"
                  >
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
      </View>
    </Layout>
  );
}
