import { Event, useTrackPlayerEvents } from "react-native-track-player";

const events = [
  Event.PlaybackState,
  Event.PlaybackError,
  Event.PlaybackActiveTrackChanged,
];

export const useLogTrackPlayerState = () => {
  useTrackPlayerEvents(events, (event) => {
    if (event.type === Event.PlaybackError) {
      console.warn("An error occurred while playing the current track.", event);
    }

    if (event.type === Event.PlaybackState) {
      console.log("Playback State Changed:", event.state);
    }

    if (event.type === Event.PlaybackActiveTrackChanged) {
      console.log("Active Track Changed:", event.index);
    }
  });
};
