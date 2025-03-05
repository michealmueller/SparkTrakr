import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import VehicleModel from '@/app/Milage/models/VehicleModel';

/**
 * Interface representing the state and actions for the vehicle store.
 */
interface VehicleState {
  vehicles: VehicleModel[];
  addVehicle: (vehicle: VehicleModel) => void;
  setVehicles: (vehicles: VehicleModel[]) => void;
  removeVehicle: (id: number) => void;
  clearVehicles: () => void;
  updateVehicle: (updatedVehicle: VehicleModel) => void;
  loadVehicles: () => void;
}

/**
 * Default vehicle entries.
 */
const defaultVehicles: VehicleModel[] = [
  { id: 1, name: 'Vehicle 1', mileage: 10000, year: 2020, fuelType: 'Petrol' },
  { id: 2, name: 'Vehicle 2', mileage: 20000, year: 2021, fuelType: 'Diesel' },
];

/**
 * Zustand store for managing vehicle data.
 */
const useVehicleStore = create<VehicleState>()(
  persist(
    (set) => ({
      vehicles: defaultVehicles,
      
      /**
       * Adds a new vehicle entry to the store.
       * @param vehicle - The vehicle entry to add.
       */
      addVehicle: (vehicle: VehicleModel) => set((state) => ({ vehicles: [...state.vehicles, vehicle] })),
      
      /**
       * Sets the entire list of vehicle entries in the store.
       * @param vehicles - The list of vehicle entries to set.
       */
      setVehicles: (vehicles: VehicleModel[]) => set({ vehicles }),
      
      /**
       * Removes a vehicle entry from the store by its ID.
       * @param id - The ID of the vehicle entry to remove.
       */
      removeVehicle: (id: number) => set((state) => ({ vehicles: state.vehicles.filter((vehicle: VehicleModel) => vehicle.id !== id) })),
      
      /**
       * Clears all vehicle entries from the store.
       */
      clearVehicles: () => set({ vehicles: [] }),
      
      /**
       * Updates an existing vehicle entry in the store.
       * @param updatedVehicle - The updated vehicle entry.
       */
      updateVehicle: (updatedVehicle: VehicleModel) => set((state) => ({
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
      name: 'vehicle-storage', // unique name for the storage
      storage: createJSONStorage(() => AsyncStorage), // use AsyncStorage for persistence
    }
  )
);

export default useVehicleStore;