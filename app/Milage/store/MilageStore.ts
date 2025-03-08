import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Milage from '@/app/Milage/Milages';
/**
 * Interface representing the state and actions for the mileage store.
 */
interface MilageState {
  Milages: Milage[];
  addMilage: (Milage: Milage) => void;
  setMilages: (Milages: Milage[]) => void;
  removeMilage: (id: number) => void;
  clearMilages: () => void;
  updateMilage: (updatedMilage: Milage) => void;
  loadMilages: () => void; // Corrected signature
}

/**
 * Default mileage entries.
 */
const defaultMilages: Milage[] = [
  { id: 0, date: '2023-01-01', distance: 100, startMilage: 0, endMilage: 100 },
  { id: 1, date: '2023-01-02', distance: 50, startMilage: 150, endMilage: 200 },
];

/**
 * Zustand store for managing mileage data.
 */
const useMilageStore = create<MilageState>()(
  persist(
    (set) => ({
      Milages: [...defaultMilages], // Initialize with default mileage entries
      /**
       * Adds a new mileage entry to the store.
       * @param Milage - The mileage entry to add.
       */
      addMilage: (Milage: Milage) => set((state) => ({ Milages: [...state.Milages, Milage] })),

      /**
       * Sets the entire list of mileage entries in the store.
       * @param Milages - The list of mileage entries to set.
       */
      setMilages: (Milages: Milage[]) => set({ Milages }),

      /**
       * Removes a mileage entry from the store by its ID.
       * @param id - The ID of the mileage entry to remove.
       */
      removeMilage: (id: number) => set((state) => ({ Milages: state.Milages.filter((Milage: Milage) => Milage.id !== id) })),

      /**
       * Clears all mileage entries from the store.
       */
      clearMilages: () => set({ Milages: [] }),

      /**
       * Updates an existing mileage entry in the store.
       * @param updatedMilage - The updated mileage entry.
       */
      updateMilage: (updatedMilage: Milage) => set((state) => ({
        Milages: state.Milages.map((Milage) =>
          Milage.id === updatedMilage.id ? updatedMilage : Milage
        ),
      })),

      /**
       * Loads mileage data from storage or an API.
       */
      loadMilages: async () => {
        console.log('Loading Milage data...');
        try {
          const Milages = await AsyncStorage.getItem('Milages');
          console.log('Loaded Milages from AsyncStorage:', Milages);
          if (Milages) {
            set({ Milages: JSON.parse(Milages) });
          }
        } catch (error) {
          console.error('Error loading Milages:', error);
        }
      },
    }),
    {
      name: 'Milages', // unique name for the storage
      storage: createJSONStorage(() => AsyncStorage), // use AsyncStorage for persistence
    }
  )
);
export default useMilageStore;