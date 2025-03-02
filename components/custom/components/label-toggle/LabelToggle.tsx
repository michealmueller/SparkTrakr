import { useCallback, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Colors from "../../constants/Colors";
import { Text } from "../text/Text";

interface LabelToggleProps {
  initiallyOn?: boolean;
  onToggle?: (value: boolean) => void;
  onLabel: string;
  offLabel: string;
}

export const LabelToggle: React.FC<LabelToggleProps> = ({
  initiallyOn = false,
  onToggle,
  onLabel,
  offLabel
}) => {
  const [isOn, setIsOn] = useState(initiallyOn);

  const handleOnPress = useCallback(() => {
    setIsOn(true);
    onToggle?.(true);
  }, [onToggle]);

  const handleOffPress = useCallback(() => {
    setIsOn(false);
    onToggle?.(false);
  }, [onToggle]);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.labelContainer,
          isOn ? styles.labelContainerActive : null
        ]}
        onPress={handleOnPress}
      >
        <Text style={[styles.label, isOn ? { color: Colors.white } : null]}>
          {onLabel}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.labelContainer,
          !isOn ? styles.labelContainerActive : null
        ]}
        onPress={handleOffPress}
      >
        <Text style={[styles.label, !isOn ? { color: Colors.white } : null]}>
          {offLabel}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 50,
    backgroundColor: Colors.blue.s100,
    padding: 8,
    borderRadius: 25
  },

  labelContainer: {
    height: "100%",
    width: "50%",
    backgroundColor: "transparent",
    borderRadius: 1000,
    alignItems: "center",
    justifyContent: "center"
  },
  labelContainerActive: {
    backgroundColor: Colors.blue.primary
  },
  label: {
    fontSize: 18,
    color: Colors.black
  }
});
