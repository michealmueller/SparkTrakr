import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

interface FormData {
  vehicle: string;
  distance: number;
  fuelEfficiency: number;
}

const AddMilageForm: React.FC = () => {
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.label}>Select Vehicle</ThemedText>
      <Controller
        control={control}
        name="vehicle"
        defaultValue=""
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <Picker
            selectedValue={value}
            onValueChange={onChange}
            style={styles.input}
          >
            <Picker.Item label="Select a vehicle" value="" />
            <Picker.Item label="Vehicle 1" value="vehicle1" />
            <Picker.Item label="Vehicle 2" value="vehicle2" />
            {/* Add more vehicles as needed */}
          </Picker>
        )}
      />
      {errors.vehicle && <ThemedText style={styles.error}>This field is required</ThemedText>}

      <ThemedText style={styles.label}>Starting Milage</ThemedText>
      <Controller
        control={control}
        name="distance"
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
      {errors.distance && <ThemedText style={styles.error}>This field is required and should be a number</ThemedText>}

      <ThemedText style={styles.label}>Ending Milage</ThemedText>
      <Controller
        control={control}
        name="fuelEfficiency"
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
      {errors.fuelEfficiency && <Text style={styles.error}>This field is required and should be a number</Text>}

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