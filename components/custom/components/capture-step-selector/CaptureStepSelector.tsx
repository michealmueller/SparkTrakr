import { useCallback } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Colors from "../../constants/Colors";
import { CaptureImage, CaptureStep } from "../../context/capture-context";
import { Text } from "../text";

interface CaptureStepSelectorProps {
  images: CaptureImage[];
  onStepChange: (step: number) => void;
  setStep: (step: CaptureStep) => void;
  currentStep: CaptureStep;
}

export const CaptureStepSelector: React.FC<CaptureStepSelectorProps> = ({
  images,
  onStepChange,
  setStep,
  currentStep
}) => {
  const handleStepChange = useCallback(
    (step: CaptureStep) => {
      setStep(step);
      onStepChange(step);
    },
    [onStepChange, setStep]
  );

  const isStepCompleted = useCallback(
    (step: CaptureStep) => {
      return !!images.find((image) => image.side === step);
    },
    [images]
  );

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>
          Get started by capturing multiple angles of an item
        </Text>
      </View>
      <View style={styles.buttonsContainerOuter}>
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            disabled={isStepCompleted(CaptureStep.FRONT)}
            style={[
              styles.button,
              currentStep === CaptureStep.FRONT && styles.buttonActive,
              isStepCompleted(CaptureStep.FRONT) && styles.buttonComplete
            ]}
            onPress={() => handleStepChange(CaptureStep.FRONT)}
          >
            <Text
              style={[
                styles.label,
                isStepCompleted(CaptureStep.FRONT) && styles.labelComplete
              ]}
            >
              Front
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            disabled={isStepCompleted(CaptureStep.LEFT)}
            style={[
              styles.button,
              currentStep === CaptureStep.LEFT && styles.buttonActive,
              isStepCompleted(CaptureStep.LEFT) && styles.buttonComplete
            ]}
            onPress={() => handleStepChange(CaptureStep.LEFT)}
          >
            <Text
              style={[
                styles.label,
                isStepCompleted(CaptureStep.LEFT) && styles.labelComplete
              ]}
            >
              Left
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            disabled={isStepCompleted(CaptureStep.RIGHT)}
            style={[
              styles.button,
              currentStep === CaptureStep.RIGHT && styles.buttonActive,
              isStepCompleted(CaptureStep.RIGHT) && styles.buttonComplete
            ]}
            onPress={() => handleStepChange(CaptureStep.RIGHT)}
          >
            <Text
              style={[
                styles.label,
                isStepCompleted(CaptureStep.RIGHT) && styles.labelComplete
              ]}
            >
              Right
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 40
  },

  titleContainer: {
    paddingHorizontal: 40
  },
  title: {
    fontSize: 22,
    fontWeight: "400",
    color: Colors.white,
    textAlign: "center"
  },

  buttonsContainerOuter: {
    paddingHorizontal: 20
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 60,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderRadius: 1000,
    marginTop: 20
  },
  button: {
    height: "100%",
    width: "33%",
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 1000
  },
  buttonActive: {
    backgroundColor: Colors.blue.primary
  },
  buttonComplete: {
    backgroundColor: Colors.green.primary
  },
  label: {
    fontSize: 16,
    color: Colors.white
  },
  labelComplete: {
    color: Colors.black
  }
});
