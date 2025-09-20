import { useEffect, useRef } from "react";
import TrackPlayer, { RepeatMode } from "react-native-track-player";

const setupPlayer = async () => {
  await TrackPlayer.setupPlayer({
    maxCacheSize: 1024 * 10, // 10MB
  });

  await TrackPlayer.setVolume(0.03); // Set initial volume
  await TrackPlayer.setRepeatMode(RepeatMode.Queue);
};

export const useSetupTrackPlayer = ({ onLoad }: { onLoad?: () => void }) => {
  const isInitialized = useRef(false);

  useEffect(() => {
    setupPlayer()
      .then(() => {
        isInitialized.current = true;
      })
      .catch((error) => {
        isInitialized.current = false;
        console.error("Error initializing TrackPlayer:", error);
      });
  }, [onLoad]);
};
