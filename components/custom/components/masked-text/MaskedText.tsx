import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { StyleProp, TextStyle, ViewStyle } from "react-native";
import Colors from "../../constants/Colors";
import { Text } from "../text/Text";

interface MaskedTextProps {
  maskStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const MaskedText: React.FC<React.PropsWithChildren<MaskedTextProps>> = ({
  maskStyle,
  textStyle,
  children
}) => {
  return (
    <MaskedView
      style={[{ height: 32 }, maskStyle]}
      maskElement={
        <Text style={[{ fontSize: 24 }, textStyle]}>{children}</Text>
      }
    >
      <LinearGradient
        colors={[Colors.primary, "#57B9F8"]}
        start={[0, 0]}
        end={[1, 0]}
        style={{ flex: 1 }}
      />
    </MaskedView>
  );
};
