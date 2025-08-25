import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Player } from "./Player";

interface Props {
  children: React.ReactNode;
  detail?: boolean;
  className?: string;
}

const colors = ["#383C70", "#071535", "#383C70"];
// 312c60
const gradientValues = {
  colors: colors,
  start: { x: -0.9, y: 0 },
  end: { x: 0.8, y: 1.3 },
};

export function Layout({ children, detail = false, className }: Props) {
  return (
    <LinearGradient
      colors={gradientValues.colors}
      start={gradientValues.start}
      end={gradientValues.end}
      style={{ position: "relative" }}
      className="w-full flex-1"
    >
      <SafeAreaView
        style={styles.container}
        edges={["top", "left", "right"]}
        className={className}
      >
        {children}
      </SafeAreaView>
      {!detail && <Player />}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    flex: 1,
  },
});
