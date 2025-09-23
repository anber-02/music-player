import { useBackgroundAudioStore } from "@/lib/store/useBackgroundAudio";
import {
  AudioPlayer,
  AudioStatus,
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from "expo-audio";
import { createContext, useContext, useEffect } from "react";

export type PlayerContextType = {
  player: AudioPlayer;
  status: AudioStatus;
};

const context = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const { source } = useBackgroundAudioStore();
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

  return (
    <context.Provider value={{ player, status }}>{children}</context.Provider>
  );
}

export function usePlayerContext() {
  const ctx = useContext(context);
  if (!ctx) {
    throw new Error("usePlayerContext must be used within a PlayerProvider");
  }
  return ctx;
}
