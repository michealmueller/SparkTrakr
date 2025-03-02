import { StyleSheet, TouchableOpacity } from "react-native";
import { LocationEntity } from "../../../../__generated__/graphql";
import Colors from "../../../../constants/Colors";
import { Text } from "../../../text/Text";

interface LocationItemProps {
  location: Pick<LocationEntity, "id" | "name">;
  onPress?: (locationId: string) => void;
}

export const LocationItem: React.FC<LocationItemProps> = ({
  location,
  onPress
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress ? () => onPress(location.id) : undefined}
    >
      <Text style={styles.locationName}>{location.name}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.blue.s200,
    padding: 20
  },

  locationName: {
    fontSize: 16
  }
});
