import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import VehicleModel from '@/app/Milage/models/VehicleModel';

interface VehicleState {
  vehicles: VehicleModel[];
  addVehicle: (vehicle: VehicleModel) => void;
  setVehicles: (vehicles: VehicleModel[]) => void;
  removeVehicle: (id: number) => void;
  clearVehicles: () => void;
  updateVehicle: (updatedVehicle: VehicleModel) => void;
}

const defaultVehicles: VehicleModel[] = [
  { id: 1, name: 'Vehicle 1', mileage: 10000 },
  { id: 2, name: 'Vehicle 2', mileage: 20000 },
];

const useVehicleStore = create<VehicleState>()(
  persist(
    (set) => ({
      vehicles: [],
      addVehicle: (vehicle: VehicleModel) => set((state) => ({ vehicles: [...state.vehicles, vehicle] })),
      setVehicles: (vehicles: VehicleModel[]) => set({ vehicles }),
      removeVehicle: (id: number) => set((state) => ({ vehicles: state.vehicles.filter((vehicle: VehicleModel) => vehicle.id !== id) })),
      clearVehicles: () => set({ vehicles: [] }),
      updateVehicle: (updatedVehicle: VehicleModel) => set((state) => ({
        vehicles: state.vehicles.map((vehicle) =>
          vehicle.id === updatedVehicle.id ? updatedVehicle : vehicle
        ),
      })),
    }),
    {
      name: 'vehicle-storage', // unique name
      storage: createJSONStorage(() => localStorage), // use localStorage
    }
  )
);

export default useVehicleStore;