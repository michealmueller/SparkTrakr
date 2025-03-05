import MilageModel from './models/MilageModel';
import useMilageStore from './store/MilageStore';

/**
 * Class representing a mileage entry.
 */
class Milage implements MilageModel {
  id: number;
  date: string;
  distance: number;
  vehicleId: number;
  startMilage: number;
  endMilage: number;

  /**
   * Creates a new mileage entry.
   * @param id - The ID of the mileage entry.
   * @param date - The date of the mileage entry.
   * @param distance - The distance covered in the mileage entry.
   * @param vehicleId - The ID of the vehicle associated with the mileage entry.
   * @param startMilage - The starting mileage.
   * @param endMilage - The ending mileage.
   */
  constructor(id: number, date: string, distance: number, vehicleId: number, startMilage: number, endMilage: number) {
    this.id = id;
    this.date = date;
    this.distance = distance;
    this.vehicleId = vehicleId;
    this.startMilage = startMilage;
    this.endMilage = endMilage;
  }

  /**
   * Retrieves all mileage entries from the store.
   * @returns An array of mileage entries.
   */
  static getAllMilages(): MilageModel[] {
    const { milages } = useMilageStore.getState();
    return milages;
  }

  /**
   * Retrieves a mileage entry by its ID.
   * @param id - The ID of the mileage entry to retrieve.
   * @returns The mileage entry with the specified ID, or undefined if not found.
   */
  static getMilageById(id: number): MilageModel | undefined {
    const { milages } = useMilageStore.getState();
    return milages.find((milage: MilageModel) => milage.id === id);
  }

  /**
   * Adds a new mileage entry to the store.
   * @param milage - The mileage entry to add.
   */
  static addMilage(milage: MilageModel): void {
    const { addMilage } = useMilageStore.getState();
    addMilage(milage);
  }

  /**
   * Updates an existing mileage entry in the store.
   * @param updatedMilage - The updated mileage entry.
   */
  static updateMilage(updatedMilage: MilageModel): void {
    const { updateMilage } = useMilageStore.getState();
    updateMilage(updatedMilage);
  }

  /**
   * Removes a mileage entry from the store by its ID.
   * @param id - The ID of the mileage entry to remove.
   */
  static removeMilage(id: number): void {
    const { removeMilage } = useMilageStore.getState();
    removeMilage(id);
  }

  /**
   * Clears all mileage entries from the store.
   */
  static clearMilages(): void {
    const { clearMilages } = useMilageStore.getState();
    clearMilages();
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
    const { milages } = useMilageStore.getState();
    return milages.length;
  }
}

export default Milage;