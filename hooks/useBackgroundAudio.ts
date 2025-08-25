import {
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from "expo-audio";
import { useEffect } from "react";

export function useBackgroundAudio(source: string | null) {
  const player = useAudioPlayer(source);
  const status = useAudioPlayerStatus(player);

  useEffect(() => {
    const setupAudioMode = async () => {
      try {
        await setAudioModeAsync({
          playsInSilentMode: true,
          shouldPlayInBackground: true,
          interruptionMode: "duckOthers",
          interruptionModeAndroid: "duckOthers",
        });
      } catch (error) {
        console.log(error);
      }
    };

    setupAudioMode();
  }, []);

  return { player, status };
}
