import useMilageStore from './store/MilageStore';
import ToastManager, { Toast } from "toastify-react-native"
/**
 * Class representing a mileage entry.
 */
export default class Milage {
  id: number;
  date: string;
  distance: number;
  vehicleId?: number;
  startMilage: number;
  endMilage: number;

  //private static Milages = useMilageStore.getState().Milages;
  /**
   * Creates a new mileage entry.
   * @param id - The ID of the mileage entry.
   * @param date - The date of the mileage entry.
   * @param distance - The distance covered in the mileage entry.
   * @param vehicleId - The ID of the vehicle associated with the mileage entry.
   * @param startMilage - The starting mileage.
   * @param endMilage - The ending mileage.
   */
  constructor(id: number, date: string, distance: number, startMilage: number, endMilage: number) {
    this.id = id;
    this.date = date;
    this.distance = distance;
    this.startMilage = startMilage;
    this.endMilage = endMilage;
    console.log("Milage constructor called with id:", id, "date:", date, "distance:", distance, "startMilage:", startMilage, "endMilage:", endMilage);
  }

  componentDidUpdate() {
    console.log("Milage componentDidUpdate called");
    const { Milages } = useMilageStore.getState();
    console.log("Current Milages in store:", Milages);
    const MilageEntries = [...Milages];

    console.log("Milage after spread operator:", MilageEntries);

    if (MilageEntries.length > 0) {
      console.log("Found Milage in store:", MilageEntries);
      this.date = MilageEntries[0].date;
      this.distance = MilageEntries[0].distance;
      this.startMilage = MilageEntries[0].startMilage;
      this.endMilage = MilageEntries[0].endMilage;
    } else {
      console.log("Milage not found in store");
    }
    console.log("Milage componentDidUpdate finished", Milages);
  }
  /**
   * Retrieves all mileage entries from the store.
   * @returns An array of mileage entries.
   */
  static getAllMilages(): Milage[] {
    const Milages = useMilageStore.getState().Milages;
    console.log("Fetched Milages from store:", Milages);
    return Milages;
  }

  /**
   * Retrieves the current state of mileage entries.
   * @returns An array of mileage entries.
   */
  static getMilagesState() {
    const { Milages } = useMilageStore.getState();
    console.log("Fetched Milages from store:", Milages);
    return Milages;
  }

  /**
   * Retrieves a mileage entry by its ID.
   * @param id - The ID of the mileage entry to retrieve.
   * @returns The mileage entry with the specified ID, or undefined if not found.
   */
  static getMilageById(id: number): Milage | undefined {
    const Milages = useMilageStore.getState().Milages;
    return Milages.find((Milage: Milage) => Milage.id === id);
  }

  /**
   * Adds a new mileage entry to the store.
   * @param Milage - The mileage entry to add.
   */
  static addMilage(Milage: Milage): void {
    try {
      const { addMilage } = useMilageStore.getState();
      addMilage(Milage);
      ToastManager.success("Mileage entry added successfully!");
    } catch (error) {
      ToastManager.error("Error adding mileage entry: " + (error as any).message);
    }
  }

  /**
   * Updates an existing mileage entry in the store.
   * @param updatedMilage - The updated mileage entry.
   */
  static updateMilage(updatedMilage: Milage): void {
    try {
      const { updateMilage } = useMilageStore.getState();
      updateMilage(updatedMilage);
      ToastManager.success("Mileage entry updated successfully!");
    } catch (error) {
      ToastManager.error("Error updating mileage entry: " + (error as any).message);
    }
  }

  /**
   * Removes a mileage entry from the store by its ID.
   * @param id - The ID of the mileage entry to remove.
   */
  static removeMilage(id: number): void {
    try {
      const { removeMilage } = useMilageStore.getState();
      removeMilage(id);
      ToastManager.success("Mileage entry removed successfully!");
    } catch (error) {
      ToastManager.error("Error removing mileage entry: " + (error as any).message);
    }
  }

  /**
   * Clears all mileage entries from the store.
   */
  static clearMilages(): void {
    try {
      const { clearMilages } = useMilageStore.getState();
      clearMilages();
      ToastManager.success("All mileage entries cleared successfully!");
    } catch (error) {
      ToastManager.error("Error clearing mileage entries: " + (error as any).message);
    }
  }

  /**
   * Checks if there are any mileage entries in the store.
   * @returns True if there are mileage entries, false otherwise.
   */
  static hasMilages(): boolean {
    return Milage.countMilages() > 0;
  }

  /**
   * Counts the number of mileage entries in the store.
   * @returns The number of mileage entries.
   */
  static countMilages(): number {
    const { Milages } = useMilageStore.getState();
    return Milages.length;
  }

  /**
   * Gets the average distance of all mileage entries.
   * @returns The average distance, or 0 if there are no mileage entries.
   */
  static getAverageDistance(): number {
    const { Milages } = useMilageStore.getState();
    if (Milages.length === 0) return 0;

    const totalDistance = Milages.reduce((acc, Milage) => acc + Milage.distance, 0);
    return totalDistance / Milages.length;
  }
}