import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import Milage from '../Milages';
import Vehicle from '../Vehicles';

import useMilageStore from '../store/MilageStore';

interface FormData {
  startMilage: number;
  endMilage: number;
  vehicleId: number;
}

const AddMilageForm: React.FC = () => {
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>();
  const { addMilage } = useMilageStore((state) => ({ addMilage: state.addMilage }));

  const onSubmit = (data: FormData) => {
    console.log(data);
    const milage: Milage = {
      id: 0,
      date: new Date().toISOString(),
      vehicleId: data.vehicleId,
      startMilage: data.startMilage,
      endMilage: data.endMilage,
      distance: data.endMilage - data.startMilage,
    };
    console.log(milage);
    try {
      addMilage(milage);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.label}>Select Vehicle</ThemedText>
      <Controller
        control={control}
        name="vehicleId"
        defaultValue={0}
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <Picker
            selectedValue={value}
            onValueChange={onChange}
            style={styles.input}
          >
            <Picker.Item label="Select a vehicle" value="" />
            <Picker.Item label="Vehicle 1" value="0" />
            <Picker.Item label="Vehicle 2" value="1" />
            {/* Add more vehicles as needed */}
          </Picker>
        )}
      />
      {errors.vehicleId && <ThemedText style={styles.error}>This field is required</ThemedText>}

      <ThemedText style={styles.label}>Starting Milage</ThemedText>
      <Controller
        control={control}
        name="startMilage"
        defaultValue={0}
        rules={{ required: true, pattern: /^[0-9]*$/ }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            onChangeText={onChange}
            value={value.toString()}
            keyboardType="numeric"
          />
        )}
      />
      {errors.startMilage && <ThemedText style={styles.error}>This field is required and should be a number</ThemedText>}

      <ThemedText style={styles.label}>Ending Milage</ThemedText>
      <Controller
        control={control}
        name="endMilage"
        defaultValue={0}
        rules={{ required: true, pattern: /^[0-9]*$/ }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            onChangeText={onChange}
            value={value.toString()}
            keyboardType="numeric"
          />
        )}
      />
      {errors.endMilage && <Text style={styles.error}>This field is required and should be a number</Text>}

      <Button title="Save" onPress={handleSubmit(onSubmit)} />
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