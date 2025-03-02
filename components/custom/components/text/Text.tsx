import {
  StyleSheet,
  Text as TextBase,
  TextProps,
  TextStyle
} from "react-native";
import { fonts } from "../../constants/Fonts";

export const Text: React.FC<TextProps> = ({ children, style, ...props }) => {
  let baseStyle = styles.regular;

  (Array.isArray(style) ? style : [style]).forEach((s) => {
    const st = s as TextStyle;

    if (st && st.fontWeight) {
      switch (st.fontWeight) {
        case "100":
          baseStyle = styles.thin;
          break;
        case "200":
          baseStyle = styles.light;
          break;
        case "300":
          baseStyle = styles.regular;
          break;
        case "400":
          baseStyle = styles.medium;
          break;
        case "500":
          baseStyle = styles.semiBold;
          break;
        case "600":
          baseStyle = styles.bold;
          break;
        case "700":
          baseStyle = styles.extraBold;
          break;
        case "800":
          baseStyle = styles.black;
          break;
        case "900":
          baseStyle = styles.black;
          break;
      }
    }
  });

  return <TextBase style={[baseStyle, style]}>{children}</TextBase>;
};

const styles = StyleSheet.create({
  black: {
    fontFamily: fonts.black
  },
  bold: {
    fontFamily: fonts.bold
  },
  extraBold: {
    fontFamily: fonts.extraBold
  },
  light: {
    fontFamily: fonts.light
  },
  medium: {
    fontFamily: fonts.medium
  },
  regular: {
    fontFamily: fonts.regular
  },
  semiBold: {
    fontFamily: fonts.semiBold
  },
  thin: {
    fontFamily: fonts.thin
  }
});
