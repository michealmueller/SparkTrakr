import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Colors from "../../constants/Colors";

interface GradientCircleButtonProps {
  onPress?: () => void;
}
// React.FC<
//   React.PropsWithChildren<GradientCircleButtonProps>
// >

export const GradientCircleButton = React.forwardRef<
  View,
  React.PropsWithChildren<GradientCircleButtonProps>
>(({ onPress, children }, ref) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} ref={ref}>
      <LinearGradient
        style={styles.gradient}
        colors={[Colors.blue.primary, Colors.blue.s500]}
        start={[0, 0]}
        end={[1, 1]}
      />
      {children}
    </TouchableOpacity>
  );
});

GradientCircleButton.displayName = "GradientCircleButton";

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    position: "relative",
    alignItems: "center",
    justifyContent: "center"
  },

  gradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 20
  }
});
