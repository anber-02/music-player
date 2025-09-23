import { MaterialIcons } from "@expo/vector-icons";

export const Pause = ({ size }: { size?: number }) => (
  <MaterialIcons name="pause" size={size ?? 28} color="#fff" />
);

export const Play = () => (
  <MaterialIcons name="play-circle" size={80} color={"#fff"} />
);
export const Previous = () => (
  <MaterialIcons name="skip-previous" size={40} color={"#fff"} />
);
export const Next = () => (
  <MaterialIcons name="skip-next" size={40} color={"#fff"} />
);
