import { LinearGradient } from "expo-linear-gradient";
import { StyleProp, StyleSheet, TextStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Props {
  children: React.ReactNode;
  detail?: boolean;
  style?: StyleProp<TextStyle>;
}

const colors = ["#383C70", "#071535", "#383C70"] as const;

const gradientValues = {
  colors: colors,
  start: { x: -0.9, y: 0 },
  end: { x: 0.8, y: 1.3 },
};

export function Layout({ children }: Props) {
  return (
    <LinearGradient
      colors={gradientValues.colors}
      start={gradientValues.start}
      end={gradientValues.end}
      style={styles.container}
    >
      <SafeAreaView
        edges={["top", "left", "right", "bottom"]}
        style={{ flex: 1 }}
      >
        {children}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
});
