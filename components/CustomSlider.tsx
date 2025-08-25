import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  clamp,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

interface CustomSliderProps {
  minimumValue?: number;
  maximumValue?: number;
  value?: number;
  onValueChange?: (value: number) => void;
  step?: number;
  trackColor?: string;
  activeTrackColor?: string;
  thumbColor?: string;
  thumbSize?: number;
  trackHeight?: number;
  width?: number;
  disabled?: boolean;
  showThumb?: boolean;
  animationConfig?: {
    damping?: number;
    stiffness?: number;
    mass?: number;
  };
}

export default function CustomSlider({
  value = 50,
  onValueChange,
  maximumValue = 100,
  minimumValue = 0,
  trackHeight = 4,
  activeTrackColor = "#2196F3",
  trackColor = "#E0E0E0",
  thumbSize = 24,
  thumbColor = "#2196F3",
}: CustomSliderProps) {
  // Ancho del slider -> esto representa el ancho total del slider
  // se actualizar en el onLayout del sliderContainer
  const [sliderWidth, setSliderWidth] = useState(0);
  // DEFINIR VALORES ANIMADOS
  // Controla la posicion horizontal del thumb
  const translateX = useSharedValue(0);
  const previousTranslateX = useSharedValue(0);
  // Controla la escala del thumb
  const thumbScale = useSharedValue(1);

  const getThumbPosition = (val: number) => {
    const range = maximumValue - minimumValue;
    const percentage = (val - minimumValue) / range;
    return percentage * (sliderWidth - thumbSize);
  };

  useEffect(() => {
    translateX.value = getThumbPosition(value);
  }, [value]);
  // Define la posición del thumb horizontalmente utilizando el valor de translateX
  const thumbAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { scale: thumbScale.value }],
  }));

  const activeTrackAnimatedStyle = useAnimatedStyle(() => {
    const activeWidth = interpolate(
      translateX.value,
      [0, sliderWidth - thumbSize],
      [0, sliderWidth]
    );
    return {
      width: activeWidth,
    };
  });
  const step = 1;
  const getValueFromPosition = (position: number) => {
    /**
     * en este caso position no debería ser mayor que width - thumbSize
     * ya que es lo que si definió en el clamp de la animación
     * example: position = 200
     * Math.max(0, Math.min(100 - 24, 200))
     * porcentaje = 76 / (100 - 24) = 76 / 76 = 1
     * newValue = 0 + 1 * (100 - 0) = 76
     *
     * newValue = Math.round(76 / 1) * 1 = 76
     * resultado final
     * Math.max(0, Math.min(100 - 24, 76)) = 76
     */
    const clampedPosition = Math.max(
      0,
      Math.min(sliderWidth - thumbSize, position)
    );
    const percentage = clampedPosition / (sliderWidth - thumbSize);
    let newValue = minimumValue + percentage * (maximumValue - minimumValue);

    // Aplicar step si es mayor que 0
    if (step > 0) {
      newValue = Math.round(newValue / step) * step;
    }

    return Math.max(minimumValue, Math.min(maximumValue, newValue));
  };

  // Todo: Definir los gestos para el active track
  const panGesture = Gesture.Pan()
    .onStart(() => {
      previousTranslateX.value = translateX.value;
    })
    .onUpdate((event) => {
      // clamp le pasamos la nueva posición, el min y el max indicando el rango en el que se puede mover
      translateX.value = clamp(
        // previousTranslateX.value + event.translationX: calcula la nueva posición basada en la anterior y lo que se ha arrastrado.
        previousTranslateX.value + event.translationX,
        0,
        sliderWidth - thumbSize
      );
    })
    .onEnd((event) => {
      if (!onValueChange) return;
      onValueChange(getValueFromPosition(translateX.value));
    })
    .runOnJS(true);

  return (
    <View
      style={[styles.sliderContainer, { width: "100%" }]}
      onLayout={(e) => {
        const layoutWidth = e.nativeEvent.layout.width;
        setSliderWidth(layoutWidth);
      }}
    >
      <View
        style={[
          styles.track,
          { backgroundColor: trackColor, height: trackHeight },
        ]}
      ></View>
      <Animated.View
        style={[
          styles.activeTrack,
          activeTrackAnimatedStyle,
          {
            height: trackHeight,
            backgroundColor: activeTrackColor,
            borderRadius: trackHeight / 2,
          },
        ]}
      />
      <GestureDetector gesture={panGesture}>
        <Animated.View
          style={[
            styles.thumb,
            thumbAnimatedStyle,
            {
              width: thumbSize,
              height: thumbSize,
              borderRadius: 12,
              backgroundColor: thumbColor,
            },
          ]}
        />
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 20,
  },
  sliderContainer: {
    justifyContent: "center",
    position: "relative",
  },
  track: {
    position: "absolute",
    width: "100%",
  },
  activeTrack: {
    position: "absolute",
  },
  thumb: {
    position: "absolute",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});
