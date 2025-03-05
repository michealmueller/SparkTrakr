import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

import useVehicleStore from '../store/VehicleStore';

interface FormData {
  id: number;
  name: string;
  mileage: number;
}

const AddVehicleForm: React.FC = () => {
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>();
  const { vehicles, addVehicle } = useVehicleStore((state) => ({
    vehicles: [],
    addVehicle: state.addVehicle,
  }));

  const onSubmit = (data: FormData) => {
    console.log(data);
    addVehicle(data);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Vehicle Name</Text>
      <Controller
        control={control}
        name="name"
        defaultValue=""
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.name && <Text style={styles.error}>This field is required</Text>}

      <Text style={styles.label}>Current Mileage</Text>
      <Controller
        control={control}
        name="mileage"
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
      {errors.mileage && <Text style={styles.error}>This field is required and should be a number</Text>}

      <Button title="Save" onPress={handleSubmit(onSubmit)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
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

export default AddVehicleForm;