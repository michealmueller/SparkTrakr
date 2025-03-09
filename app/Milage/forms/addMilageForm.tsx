import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import Milage from '../Milages';
import useMilageStore from '../store/MilageStore';

interface FormData {
  startMilage: number;
  endMilage: number;
  vehicleId?: number;
}

const AddMilageForm: React.FC = () => {
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>();
  const Milages = useMilageStore.getState().Milages;
  const count = Milages.length;
  console.log("addMilageForm, Milages Count", count);
  
  const handleAddMilage = (data: FormData) => {
    const newMilage: Milage = {
      id: count > 0 ? Milages[count - 1].id + 1 : 0,
      date: new Date().toISOString(),
      distance: data.endMilage - data.startMilage,
      startMilage: data.startMilage,
      endMilage: data.endMilage,
      componentDidUpdate: function (): void {
        throw new Error('Function not implemented.');
      }
    };
    Milage.addMilage(newMilage);
  };

  const onSubmit = (data: FormData) => {
    console.log(data);
    handleAddMilage(data);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.label}>Starting Milage</ThemedText>
      <ThemedText style={styles.labelsmall}>Current Odometer Value</ThemedText>
      <Controller
        control={control}
        name="startMilage"
        rules={{
          required: true,
          pattern: /^[0-9]*$/,
          validate: value => value > 0,
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            onChangeText={onChange}
            keyboardType="numeric"
            placeholder="Enter starting Milage"
          />
        )}
      />

      <ThemedText style={styles.label}>Ending Milage</ThemedText>
      <ThemedText style={styles.labelsmall}>Odometer Value after returning to WM Parking Lot</ThemedText>
      <Controller
        control={control}
        name="endMilage"
        rules={{
          required: true,
          pattern: /^[0-9]*$/,
          validate: value => value > 0,
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            onChangeText={onChange}
            keyboardType="numeric"
            placeholder="Enter ending Milage"
          />
        )}
      />

      <Button title="Save" onPress={handleSubmit(onSubmit)} />
      <ThemedView style={styles.error}>
        <ThemedText>
        {errors.startMilage && <ThemedText style={styles.error}>Start Milage field is required and should be a number</ThemedText>}
        {errors.endMilage && <ThemedText style={styles.error}>{errors.endMilage.message}</ThemedText>}
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    width: '100%',
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  labelsmall: {
    fontSize: 10,
    marginBottom: 4,
    textAlign: 'right',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginBottom: 16,
    borderRadius: 4,
  },
  error: {
    color: 'red',
    marginBottom: 16,
  },
});
export default AddMilageForm;