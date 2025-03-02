import { StyleSheet, TouchableOpacity } from "react-native";
import { SpaceEntity } from "../../__generated__/graphql";
import Colors from "../../constants/Colors";
import { Text } from "../text";

interface SpaceSelectBoxProps {
  space: Pick<SpaceEntity, "id" | "name">;
  selected?: boolean;
  onPress?: () => void;
}

export const SpaceSelectBox: React.FC<SpaceSelectBoxProps> = ({
  space,
  selected = false,
  onPress
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, selected && styles.containerSelected]}
      onPress={onPress}
    >
      <Text style={styles.label}>{space.name}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 100,
    width: 100,
    borderRadius: 10,
    borderColor: Colors.blue.s700,
    borderWidth: 1,
    backgroundColor: Colors.white,
    marginBottom: 16,
    alignItems: "center",
    justifyContent: "center"
  },
  containerSelected: {
    backgroundColor: Colors.blue.s100,
    borderColor: Colors.blue.primary
  },

  label: {
    fontSize: 18,
    fontWeight: "500"
  }
});
