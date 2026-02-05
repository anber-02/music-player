import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import "../global.css";

import DetailSongScreen from "@/app/detail-song";
import CustomModal from "@/components/Modal";
import { PlayerProvider } from "@/context/usePlayerContext";
import { useColorScheme } from "@/hooks/useColorScheme";
import { loadUserSongs } from "@/lib/utils/loadUserSongs";
import * as MediaLibrary from "expo-media-library";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    (async () => {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status === "granted") {
        loadUserSongs();
      }
    })();
  }, []);

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <GestureHandlerRootView>
      <PlayerProvider>
        <ThemeProvider
          value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
        >
          <Stack>
            <Stack.Screen
              name="index"
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="detail-song"
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen name="+not-found" />
          </Stack>
          <StatusBar
            backgroundColor="#071535"
            style={colorScheme === "dark" ? "light" : "dark"}
          />
          <CustomModal>
            <DetailSongScreen />
          </CustomModal>
        </ThemeProvider>
      </PlayerProvider>
    </GestureHandlerRootView>
  );
}
