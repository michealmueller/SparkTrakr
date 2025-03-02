import { useCallback, useState } from "react";
import {
  Image,
  StyleSheet,
  TextInput as TextInputBase,
  TouchableOpacity,
  View
} from "react-native";
import { TextInput } from "../text-input/TextInput";

type TextInputProps = React.ComponentProps<typeof TextInputBase>;

export const PasswordTextInput: React.FC<TextInputProps> = ({ ...props }) => {
  const [visible, setVisible] = useState(false);

  const handleIconPress = useCallback(() => {
    setVisible((prevVisible) => !prevVisible);
  }, []);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        secureTextEntry={!visible}
        placeholder="Password"
        autoCapitalize="none"
        {...props}
      />
      <TouchableOpacity style={styles.iconsButton} onPress={handleIconPress}>
        {visible ? (
          <Image
            source={require("../../assets/images/invisible.png")}
            height={24}
            width={24}
          />
        ) : (
          <Image
            source={require("../../assets/images/visible.png")}
            width={24}
            height={24}
          />
        )}
      </TouchableOpacity>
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

  iconsButton: {
    position: "absolute",
    top: 13,
    right: 13
  }
});
