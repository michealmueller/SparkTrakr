import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet } from "react-native";
import Colors from "../../constants/Colors";

export const AppBackground: React.FC = () => {
  return (
    <LinearGradient
      colors={[Colors.white, Colors.blue.s100]}
      start={[0, 0]}
      end={[1, 1]}
      style={styles.background}
    />
  );
};

const styles = StyleSheet.create({
  background: {
    ...StyleSheet.absoluteFillObject
  }
});
