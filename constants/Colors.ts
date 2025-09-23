/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = "#00a7e1";
const tintColorDark = "#00a7e1";

export const Colors = {
  light: {
    text: "#11181C",
    background: "#f9eee6",
    chipBackground: "#000",
    chipBackgroundActive: "#ff9900",
    tint: tintColorLight,
    icon: "#687076",
    tabIconDefault: "#000",
    tabIconSelected: tintColorLight,
    primary: "#f9eee6", // peach
    secondary: "#fcf6f2", // background botom tab
    border: "#efcfba", // border top & separadores
    accent: "#00a7e1", // activeTab
    headerBackground: "#000", // negro
    cardBackground: "#ffac58", // calculadoras
    positive: "#00ff33", // números positivos
    negative: "#ff0033", // números negativos
    switchActive: "#006699",
    switchInactive: "#dddddd",
    gradient: ["#ff9933", "#ff8f33"], // gradient para mercados
  },
  dark: {
    text: "#ECEDEE",
    background: "#1a1a1a",
    chipBackground: "##333",
    chipBackgroundActive: "#ff9900",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
    primary: "#1a1a1a",
    secondary: "#2a2a2a",
    border: "#5d4037",
    accent: "#00a7e1",
    headerBackground: "#000",
    cardBackground: "#333",
    positive: "#00c853",
    negative: "#ff5252",
    switchActive: "#006699",
    switchInactive: "#666",
    gradient: ["#444", "#333"],
  },
} as const;
