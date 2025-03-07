import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import MilageModel from '@/app/Milage/models/MilageModel';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Interface representing the state and actions for the mileage store.
 */
interface MilageState {
  milages: MilageModel[];
  addMilage: (milage: MilageModel) => void;
  setMilages: (milages: MilageModel[]) => void;
  removeMilage: (id: number) => void;
  clearMilages: () => void;
  updateMilage: (updatedMilage: MilageModel) => void;
  loadMilages: () => void; // Corrected signature
}

/**
 * Default mileage entries.
 */
const defaultMilages: MilageModel[] = [
  { id: 0, date: '2023-01-01', distance: 100, startMilage: 0, endMilage: 100 },
  { id: 1, date: '2023-01-02', distance: 50, startMilage: 150, endMilage: 200 },
];

/**
 * Zustand store for managing mileage data.
 */
const useMilageStore = create<MilageState>()(
  persist(
    (set) => ({
      milages: defaultMilages, // Initialize with default mileage entries
      /**
       * Adds a new mileage entry to the store.
       * @param milage - The mileage entry to add.
       */
      addMilage: (milage: MilageModel) => set((state) => ({ milages: [...state.milages, milage] })),

      /**
       * Sets the entire list of mileage entries in the store.
       * @param milages - The list of mileage entries to set.
       */
      setMilages: (milages: MilageModel[]) => set({ milages }),

      /**
       * Removes a mileage entry from the store by its ID.
       * @param id - The ID of the mileage entry to remove.
       */
      removeMilage: (id: number) => set((state) => ({ milages: state.milages.filter((milage: MilageModel) => milage.id !== id) })),

      /**
       * Clears all mileage entries from the store.
       */
      clearMilages: () => set({ milages: [] }),

      /**
       * Updates an existing mileage entry in the store.
       * @param updatedMilage - The updated mileage entry.
       */
      updateMilage: (updatedMilage: MilageModel) => set((state) => ({
        milages: state.milages.map((milage) =>
          milage.id === updatedMilage.id ? updatedMilage : milage
        ),
      })),

      /**
       * Loads mileage data from storage or an API.
       */
      loadMilages: async () => {
        console.log('Loading milage data...');
        try {
          const milages = await AsyncStorage.getItem('milages');
          console.log('Loaded milages from AsyncStorage:', milages);
          if (milages) {
            set({ milages: JSON.parse(milages) });
          }
        } catch (error) {
          console.error('Error loading milages:', error);
        }
      },
    }),
    {
      name: 'milage-storage', // unique name for the storage
      storage: createJSONStorage(() => AsyncStorage), // use AsyncStorage for persistence
    }
  )
);

export default useMilageStore;