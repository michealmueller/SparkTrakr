import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetScrollView
} from "@gorhom/bottom-sheet";
import React, { useCallback, useMemo } from "react";
import { StyleSheet, View } from "react-native";
import Colors from "../../constants/Colors";
import { Button } from "../button";
import { TextInput } from "../text-input";

interface NewLocationBottomSheetProps {}

export const NewLocationBottomSheet = React.forwardRef<
  BottomSheet,
  NewLocationBottomSheetProps
>((props, ref) => {
  const snapPoints = useMemo(() => ["80%"], []);

  const renderBackdrop = useCallback((props: BottomSheetBackdropProps) => {
    return (
      <BottomSheetBackdrop opacity={0.6} disappearsOnIndex={-1} {...props} />
    );
  }, []);

  return (
    <BottomSheet
      style={styles.bottomSheet}
      backgroundStyle={styles.bottomSheetBackground}
      ref={ref}
      index={-1}
      snapPoints={snapPoints}
      backdropComponent={renderBackdrop}
      enablePanDownToClose
    >
      <BottomSheetScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        <View style={styles.inputsContainer}>
          <View style={{ height: 60 }}>
            <TextInput style={styles.input} placeholder="Location Name" />
          </View>
        </View>
        <View style={styles.footerContainer}>
          <Button title="Add Location" onPress={() => ({})} />
        </View>
      </BottomSheetScrollView>
    </BottomSheet>
  );
});

NewLocationBottomSheet.displayName = "NewLocationBottomSheet";

const styles = StyleSheet.create({
  bottomSheet: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between"
  },
  bottomSheetBackground: {
    backgroundColor: Colors.white
  },

  container: {
    flex: 1,
    flexDirection: "column"
  },
  contentContainer: {
    flex: 1,
    justifyContent: "space-between",
    padding: 20,
    paddingBottom: 40
  },

  inputsContainer: {
    flex: 1
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.black
  },

  footerContainer: {}
});
