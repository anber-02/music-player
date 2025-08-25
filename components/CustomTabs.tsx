import { AntDesign, Feather } from "@expo/vector-icons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import React from "react";
import {
  AccessibilityState,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Iconos por ruta
const icons: Record<string, (props: { color: string }) => React.JSX.Element> = {
  index: (props) => <Feather name="home" size={26} {...props} />,
  explore: (props) => <Feather name="shopping-cart" size={26} {...props} />,
  profile: (props) => <AntDesign name="user" size={26} {...props} />,
};

export function CustomTabs({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const primaryColor = "#fff";
  const greyColor = "#737373";

  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        if (["_sitemap", "+not-found"].includes(route.name)) return null;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        const IconComponent = icons[route.name];

        return (
          <TouchableOpacity
            key={route.name}
            style={styles.tabBarItem}
            accessibilityRole="button"
            accessibilityState={
              isFocused ? ({ selected: true } as AccessibilityState) : {}
            }
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
          >
            {IconComponent && (
              <IconComponent color={isFocused ? primaryColor : greyColor} />
            )}
            <Text
              style={{
                color: isFocused ? primaryColor : greyColor,
                fontSize: 11,
              }}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    zIndex: 0,
    position: "absolute",
    bottom: 0,
    height: 80,
    left: 0,
    right: 0,
    paddingTop: 4,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    backgroundColor: "rgba(0,0,0,.7)",
    borderCurve: "continuous",
    shadowColor: "#fff",
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 10,
    shadowOpacity: 0.1,
  },
  tabBarItem: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
});
