import { StyleSheet, TextInput as TextInputBase } from "react-native";
import Colors from "../../constants/Colors";

type TextInputProps = React.ComponentProps<typeof TextInputBase>;

export const TextInput: React.FC<TextInputProps> = ({ style, ...props }) => {
  return <TextInputBase style={[styles.input, style]} {...props} />;
};

const styles = StyleSheet.create({
  input: {
    flex: 1,
    padding: 16,
    paddingLeft: 40,
    borderRadius: 10,
    backgroundColor: Colors.white
  }
});
