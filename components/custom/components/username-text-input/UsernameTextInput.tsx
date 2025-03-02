import {
  Image,
  StyleSheet,
  TextInput as TextInputBase,
  View
} from "react-native";
import { TextInput } from "../text-input/TextInput";

type TextInputProps = React.ComponentProps<typeof TextInputBase>;

export const UsernameTextInput: React.FC<TextInputProps> = ({ ...props }) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Email Address"
        autoCapitalize="none"
        {...props}
      />
      <Image
        source={require("../../assets/images/person.png")}
        width={18}
        height={18}
        style={styles.icon}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
    flexDirection: "row"
  },

  input: {
    flex: 1,
    padding: 16,
    paddingLeft: 40,
    borderRadius: 10,
    backgroundColor: "white"
  },

  icon: {
    position: "absolute",
    top: 14,
    right: 14
  }
});
