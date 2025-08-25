import { ThemedText } from "@/components/ThemedText";
import { useModalStore } from "@/lib/store/modalStore";
import { usePlayerStore } from "@/lib/store/playerStore";
import { useFocusEffect } from "expo-router";
import React from "react";
import {
  BackHandler,
  Dimensions,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Layout } from "./Layout";

export default function DetailSongOverlay() {
  const { currentMusic } = usePlayerStore((state) => state);
  const { visible, setVisible } = useModalStore((state) => state);
  const { song } = currentMusic;
  // Valores animados
  const translateY = useSharedValue(visible ? 0 : screenDimensions.height);
  const opacity = useSharedValue(visible ? 1 : 0);
  const isAnimating = useSharedValue(false);
  // Animar entrada/salida
  React.useEffect(() => {
    isAnimating.value = true;
    if (visible) {
      translateY.value = withSpring(0, { damping: 15, stiffness: 150 });
      opacity.value = withTiming(1, { duration: 300 });
    } else {
      translateY.value = withSpring(screenDimensions.height, {
        damping: 15,
        stiffness: 150,
      });
      opacity.value = withTiming(0, { duration: 300 });
    }
  }, [visible]);

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        setVisible(false);
        console.log("cerrando modal");
        return true; // Previene el comportamiento por defecto
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );

      return () => subscription.remove();
    }, [])
  );

  // Gesto de pan para cerrar
  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      if (event.translationY > 0) {
        translateY.value = event.translationY;
        opacity.value = Math.max(0.3, 1 - event.translationY / 300);
      }
    })
    .onEnd((event) => {
      if (event.translationY > 150 && event.velocityY > 0) {
        translateY.value = withSpring(screenDimensions.height);
        opacity.value = withTiming(0);
      } else {
        translateY.value = withSpring(0);
        opacity.value = withTiming(1);
      }
    });

  // Estilos animados
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: opacity.value * 0.5,
  }));

  if (!visible && translateY.value >= screenDimensions.height) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* Backdrop */}
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <TouchableOpacity
          style={styles.backdropTouch}
          onPress={() => setVisible(false)}
          activeOpacity={0.5}
        />
      </Animated.View>

      {/* Modal content */}
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.modal, animatedStyle]}>
          <Layout detail>
            {/* Indicador visual para el gesto */}
            <View style={styles.indicator}>
              <View style={styles.indicatorBar} />
            </View>

            {/* Contenido del detail */}
            <View style={styles.content}>
              <View style={styles.songInfo}>
                <Image style={styles.image} source={{ uri: song?.cover }} />
                <View style={styles.textContainer}>
                  <ThemedText type="title">{song?.title}</ThemedText>
                  <ThemedText style={styles.artist}>{song?.artists}</ThemedText>
                </View>
              </View>

              <View style={styles.controls}>
                <ThemedText>Sección de controles</ThemedText>
              </View>
            </View>
          </Layout>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const screenDimensions = Dimensions.get("screen");

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "black",
  },
  backdropTouch: {
    flex: 1,
  },
  modal: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: screenDimensions.height - 40,
    backgroundColor: "#1a1a1a", // Tu color de fondo
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  indicator: {
    width: "100%",
    alignItems: "center",
    paddingTop: 8,
    paddingBottom: 16,
  },
  indicatorBar: {
    width: 40,
    height: 4,
    backgroundColor: "#666",
    borderRadius: 2,
    opacity: 0.5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: "space-around",
    alignItems: "center",
  },
  songInfo: {
    alignItems: "center",
    gap: 32,
  },
  image: {
    width: screenDimensions.width - 50,
    height: screenDimensions.height / 2.5,
    borderRadius: 24,
    resizeMode: "cover",
  },
  textContainer: {
    alignItems: "center",
  },
  artist: {
    color: "#ccc",
  },
  controls: {
    // Estilos para tus controles
  },
});
