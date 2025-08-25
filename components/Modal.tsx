import { useModalStore } from "@/lib/store/modalStore";
import { useFocusEffect } from "expo-router";
import React from "react";
import {
  BackHandler,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

interface ModalProps {
  children: React.ReactNode;
}

export default function CustomModal({ children }: ModalProps) {
  const { visible, setVisible } = useModalStore((state) => state);
  // Valores animados
  // Controla la posicion vertical del modal
  // if visible = true -> translateY = 0
  // if visible = false -> translateY = screenDimensions.height
  const translateY = useSharedValue(visible ? 0 : screenDimensions.height);
  // Controla la opacidad del modal
  const opacity = useSharedValue(visible ? 1 : 0);

  // Estilos animados
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: opacity.value * 0.5,
  }));

  // Animar entrada/salida
  React.useEffect(() => {
    if (visible) {
      translateY.value = withSpring(0, { damping: 15, stiffness: 150 });
      opacity.value = withTiming(1, { duration: 100 });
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
        if (!visible) return false;
        console.log("cerrando modal");
        runOnJS(setVisible)(false);
        // animar la salida
        translateY.value = withSpring(screenDimensions.height, {
          damping: 15,
          stiffness: 150,
        });
        opacity.value = withTiming(0, { duration: 200 });
        return true; // Previene el comportamiento por defecto
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );

      return () => subscription.remove();
    }, [translateY, opacity, setVisible, visible])
  );

  // Gesto de pan para cerrar
  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      if (event.translationY > 0) {
        translateY.value = event.translationY;
      }
    })
    .onEnd((event) => {
      if (event.translationY > 150 && event.velocityY > 0) {
        runOnJS(setVisible)(false);

        translateY.value = withSpring(screenDimensions.height, {
          damping: 20,
          stiffness: 150,
          // duration: 200,
        });

        console.log("Animación terminada");
      } else {
        translateY.value = withSpring(0);
        opacity.value = withTiming(1);
      }
    });

  if (!visible) {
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
          {/* Indicador visual para el gesto */}
          <View style={styles.indicator}>
            <View style={styles.indicatorBar} />
          </View>
          {children}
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
    height: screenDimensions.height,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  indicator: {
    position: "absolute",
    zIndex: 100,
    width: "100%",
    alignItems: "center",
    paddingTop: 8,
    paddingBottom: 16,
  },
  indicatorBar: {
    width: 60,
    height: 6,
    backgroundColor: "#fcfcff",
    borderRadius: 2,
    opacity: 0.5,
  },
});
