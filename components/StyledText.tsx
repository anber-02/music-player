import { Colors } from "@/constants/Colors";
import { FontSizes, FontWeights } from "@/constants/Fonts"; // Importar desde archivo separado
import { StyleProp, StyleSheet, Text, TextStyle } from "react-native";

// Tipos basados en la estructura de fuentes
type TextFontSize = keyof typeof FontSizes;
type TextFontWeight = keyof typeof FontWeights;
// type Colors = keyof (typeof Colors)["dark"];

interface Props {
  children: React.ReactNode;
  color?: string;
  fontSize?: TextFontSize;
  fontWeight?: TextFontWeight;
  style?: StyleProp<TextStyle>;
  [key: string]: any;
}

export function StyledText({
  children,
  color,
  fontSize = "body",
  fontWeight = "normal",
  style,
  ...restOfProps
}: Props) {
  // Usar el hook useThemeColor para obtener los colores según el tema
  const themeColors = Colors["dark"]; // Usar colores del tema oscuro como ejemplo

  const styles = StyleSheet.create({
    text: {
      fontSize: FontSizes[fontSize],
      fontFamily: FontWeights[fontWeight],
      color: themeColors.text,
    },
    // Estilos de tamaño de fuente
    small: {
      fontSize: FontSizes.small,
    },
    medium: {
      fontSize: FontSizes.medium,
    },
    body: {
      fontSize: FontSizes.body,
    },
    subheading: {
      fontSize: FontSizes.subheading,
    },
    heading: {
      fontSize: FontSizes.heading,
    },
    // Colores específicos
    colorPrimary: {
      color: themeColors.primary,
    },
    colorSecondary: {
      color: themeColors.secondary,
    },
    colorAccent: {
      color: themeColors.accent,
    },
    colorTint: {
      color: themeColors.tint,
    },
    colorIcon: {
      color: themeColors.icon,
    },
    colorTabIconDefault: {
      color: themeColors.tabIconDefault,
    },
    colorTabIconSelected: {
      color: themeColors.tabIconSelected,
    },
    colorPositive: {
      color: themeColors.positive,
    },
    colorNegative: {
      color: themeColors.negative,
    },
    colorSwitchActive: {
      color: themeColors.switchActive,
    },
    colorSwitchInactive: {
      color: themeColors.switchInactive,
    },
    colorBorder: {
      color: themeColors.border,
    },
    colorHeaderBackground: {
      color: themeColors.headerBackground,
    },
    colorCardBackground: {
      color: themeColors.cardBackground,
    },
    white: {
      color: "#fff",
    },
    black: {
      color: "#000",
    },
  });

  const textStyles = [
    styles.text,
    // Aplicar estilos de tamaño si se especifican
    fontSize === "small" && styles.small,
    fontSize === "medium" && styles.medium,
    fontSize === "body" && styles.body,
    fontSize === "subheading" && styles.subheading,
    fontSize === "heading" && styles.heading,
    // Aplicar estilos de color si se especifican
    color === "primary" && styles.colorPrimary,
    color === "secondary" && styles.colorSecondary,
    color === "accent" && styles.colorAccent,
    color === "tint" && styles.colorTint,
    color === "icon" && styles.colorIcon,
    color === "tabIconDefault" && styles.colorTabIconDefault,
    color === "tabIconSelected" && styles.colorTabIconSelected,
    color === "positive" && styles.colorPositive,
    color === "negative" && styles.colorNegative,
    color === "switchActive" && styles.colorSwitchActive,
    color === "switchInactive" && styles.colorSwitchInactive,
    color === "border" && styles.colorBorder,
    color === "headerBackground" && styles.colorHeaderBackground,
    color === "cardBackground" && styles.colorCardBackground,
    color === "white" && styles.white,
    color === "black" && styles.black,
    style,
  ];

  return (
    <Text style={textStyles} {...restOfProps}>
      {children}
    </Text>
  );
}
