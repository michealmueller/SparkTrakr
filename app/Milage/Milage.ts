import MilageModel from './models/MilageModel';
import useMilageStore from './store/MilageStore';

class Milage implements MilageModel {
  id: number;
  date: string;
  distance: number;
  vehicleId: number;

  constructor(id: number, date: string, distance: number, vehicleId: number) {
    this.id = id;
    this.date = date;
    this.distance = distance;
    this.vehicleId = vehicleId;
  }

  static getAllMilages(): MilageModel[] {
    const { milages } = useMilageStore.getState();
    return milages;
  }

  static getMilageById(id: number): MilageModel | undefined {
    const { milages } = useMilageStore.getState();
    return milages.find((milage: MilageModel) => milage.id === id);
  }

  static addMilage(milage: MilageModel): void {
    const { addMilage } = useMilageStore.getState();
    addMilage(milage);
  }

  static updateMilage(updatedMilage: MilageModel): void {
    const { updateMilage } = useMilageStore.getState();
    updateMilage(updatedMilage);
  }

  static removeMilage(id: number): void {
    const { removeMilage } = useMilageStore.getState();
    removeMilage(id);
  }

  static clearMilages(): void {
    const { clearMilages } = useMilageStore.getState();
    clearMilages();
  }

  static hasMilages(): boolean {
    return Milage.countMilages() > 0;
  }

  static countMilages(): number {
    const { milages } = useMilageStore.getState();
    return milages.length;
  }
}

export default Milage;