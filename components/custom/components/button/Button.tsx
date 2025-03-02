
import React from "react";
import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle
} from "react-native";

interface ButtonProps {
  onPress: () => void;
  title: string;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  showActivityIndicator?: boolean;
  animatingColor?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  style,
  disabled = false,
  showActivityIndicator = false,
  animatingColor
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, style, disabled && styles.buttonDisabled]}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
      {showActivityIndicator && (
        <ActivityIndicator
          style={styles.activityIndicator}
          color={animatingColor}
          animating
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    position: "relative",
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 10
  },
  buttonDisabled: {
    opacity: 0.5
  },

  text: {
    color: "white",
    textAlign: "center"
  },

  activityIndicator: {
    position: "absolute",
    right: 16,
    top: 14
  }
});
