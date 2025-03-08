import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Vehicle from '@/app/Milage/models/Vehicle';

/**
 * Interface representing the state and actions for the vehicle store.
 */
interface VehicleState {
  vehicles: Vehicle[];
  addVehicle: (vehicle: Vehicle) => void;
  setVehicles: (vehicles: Vehicle[]) => void;
  removeVehicle: (id: number) => void;
  clearVehicles: () => void;
  updateVehicle: (updatedVehicle: Vehicle) => void;
  loadVehicles: () => void;
}

/**
 * Default vehicle entries.
 */
const defaultVehicles: Vehicle[] = [
  { id: 1, name: 'Acura', mileage: 3200, year: 2024, fuelType: 'Petrol' },
  { id: 2, name: 'Volvo', mileage: 150000, year: 2022, fuelType: 'Diesel' },
];

/**
 * Zustand store for managing vehicle data.
 */
const useVehicleStore = create<VehicleState>()(
  persist(
    (set) => ({
      vehicles: [...defaultVehicles],

      /**
       * Adds a new vehicle entry to the store.
       * @param vehicle - The vehicle entry to add.
       */
      addVehicle: (vehicle: Vehicle) => set((state) => ({ vehicles: [...state.vehicles, vehicle] })),

      /**
       * Sets the entire list of vehicle entries in the store.
       * @param vehicles - The list of vehicle entries to set.
       */
      setVehicles: (vehicles: Vehicle[]) => set({ vehicles }),

      /**
       * Removes a vehicle entry from the store by its ID.
       * @param id - The ID of the vehicle entry to remove.
       */
      removeVehicle: (id: number) => set((state) => ({ vehicles: state.vehicles.filter((vehicle: Vehicle) => vehicle.id !== id) })),

      /**
       * Clears all vehicle entries from the store.
       */
      clearVehicles: () => set({ vehicles: [] }),

      /**
       * Updates an existing vehicle entry in the store.
       * @param updatedVehicle - The updated vehicle entry.
       */
      updateVehicle: (updatedVehicle: Vehicle) => set((state) => ({
        vehicles: state.vehicles.map((vehicle) =>
          vehicle.id === updatedVehicle.id ? updatedVehicle : vehicle
        ),
      })),

      /**
       * Loads vehicle data from storage or an API.
       */
      loadVehicles: async () => {
        console.log('Loading vehicle data...');
        try {
          const vehicles = await AsyncStorage.getItem('vehicles');
          if (vehicles) {
            set({ vehicles: JSON.parse(vehicles) });
          }
        } catch (error) {
          console.error('Error loading vehicles:', error);
        }
      },
    }),
    {
      name: 'vehicles', //` unique name for the storage
      storage: createJSONStorage(() => AsyncStorage), // use AsyncStorage for persistence
    }
  )
);

export default useVehicleStore;