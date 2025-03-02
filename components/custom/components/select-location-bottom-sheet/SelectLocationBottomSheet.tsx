import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetFlatList
} from "@gorhom/bottom-sheet";
import React, { useCallback, useMemo } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { LocationEntity } from "../../__generated__/graphql";
import Colors from "../../constants/Colors";
import { Text } from "../text/Text";
import { LocationItem } from "./components/location-item/LocationItem";

interface SelectLocationBottomSheetProps {
  locations?: Pick<LocationEntity, "id" | "name">[];
  onSelectLocation: (locationId: string) => void;
  onNewLocationPress: () => void;
}

export const SelectLocationBottomSheet = React.forwardRef<
  BottomSheet,
  SelectLocationBottomSheetProps
>((props, ref) => {
  const { locations = [], onSelectLocation, onNewLocationPress } = props;

  const snapPoints = useMemo(() => ["50%"], []);

  const renderBackdrop = useCallback((props: BottomSheetBackdropProps) => {
    return (
      // Opacity is set to 0.9 because for some reason (at least on Android) the
      // backdrop is not visible at 0.3 and seems about 0.3 below what is
      // expected. The actual target is 0.6 so 0.9 is a good compromise.
      // NOTE: This seems to be related to setting `enableDynamicSizing` to
      // `false`.
      <BottomSheetBackdrop opacity={0.9} disappearsOnIndex={-1} {...props} />
    );
  }, []);

  return (
    <BottomSheet
      style={styles.bottomSheet}
      ref={ref}
      snapPoints={snapPoints}
      index={-1}
      backdropComponent={renderBackdrop}
      enableDynamicSizing={false} // Don't resize the sheet based on content
      enablePanDownToClose
    >
      <BottomSheetFlatList
        data={locations}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={() => (
          <Text style={styles.selectLocationLabel}>Select Location</Text>
        )}
        ListFooterComponent={
          <TouchableOpacity
            style={styles.footerContainer}
            onPress={onNewLocationPress}
          >
            <Image
              source={require("../../assets/images/add.png")}
              width={24}
              height={24}
            />
            <View style={styles.footerNewLocationContainer}>
              <Text style={styles.footerNewLocationLabel}>New Location</Text>
              <Text style={styles.footerNewLocationSubLabel}>Tap to add</Text>
            </View>
            <Image
              source={require("../../assets/images/arrow-right.png")}
              width={24}
              height={24}
            />
          </TouchableOpacity>
        }
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <LocationItem location={item} onPress={onSelectLocation} />
        )}
      />
    </BottomSheet>
  );
});

SelectLocationBottomSheet.displayName = "SelectLocationBottomSheet";

const styles = StyleSheet.create({
  bottomSheet: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 20
  },

  container: {
    paddingVertical: 20
  },

  selectLocationLabel: {
    fontSize: 26,
    fontWeight: "400",
    marginBottom: 20,
    textAlign: "center"
  },

  footerContainer: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.blue.s700,
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    padding: 20,
    marginBottom: 100
  },
  footerNewLocationContainer: {
    flex: 1,
    flexDirection: "column"
  },
  footerNewLocationLabel: {
    fontSize: 18,
    color: Colors.black
  },
  footerNewLocationSubLabel: {
    fontSize: 12,
    fontWeight: "200",
    color: Colors.black
  }
});
