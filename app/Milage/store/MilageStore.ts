import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import MilageModel from '@/app/Milage/models/MilageModel';

interface MilageState {
  milages: MilageModel[];
  addMilage: (milage: MilageModel) => void;
  setMilages: (milages: MilageModel[]) => void;
  removeMilage: (id: number) => void;
  clearMilages: () => void;
  updateMilage: (updatedMilage: MilageModel) => void;
}

const defaultMilages: MilageModel[] = [
  { id: 1, date: '2023-01-01', distance: 100, vehicleId: 1 },
  { id: 2, date: '2023-02-01', distance: 200, vehicleId: 2 },
  // Add more default mileages as needed
];

const useMilageStore = create<MilageState>()(
  persist(
    (set) => ({
      milages: [],
      addMilage: (milage: MilageModel) => set((state) => ({ milages: [...state.milages, milage] })),
      setMilages: (milages: MilageModel[]) => set({ milages }),
      removeMilage: (id: number) => set((state) => ({ milages: state.milages.filter((milage: MilageModel) => milage.id !== id) })),
      clearMilages: () => set({ milages: [] }),
      updateMilage: (updatedMilage: MilageModel) => set((state) => ({
        milages: state.milages.map((milage) =>
          milage.id === updatedMilage.id ? updatedMilage : milage
        ),
      })),
    }),
    {
      name: 'milage-storage', // unique name
      storage: createJSONStorage(() => localStorage), // use localStorage
    }
  )
);

export default useMilageStore;