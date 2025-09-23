import { usePlayerContext } from "@/context/usePlayerContext";
import { useBackgroundAudioStore } from "@/lib/store/useBackgroundAudio";

export function useBackgroundAudio() {
  const { source, setSource } = useBackgroundAudioStore();
  const { player, status } = usePlayerContext();

  return {
    player,
    status,
    source,
    setSource,
  };
}
