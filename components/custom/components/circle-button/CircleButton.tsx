import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Colors from "../../constants/Colors";

interface CircleButtonProps {
  onPress?: () => void;
}

export const CircleButton = React.forwardRef<
  View,
  React.PropsWithChildren<CircleButtonProps>
>(({ onPress, children }, ref) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} ref={ref}>
      {children}
    </TouchableOpacity>
  );
});

CircleButton.displayName = "CircleButton";

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.gray.s100
  },

  gradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 20
  }
});
