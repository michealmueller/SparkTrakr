import VehicleModel from './models/VehicleModel';
import useVehicleStore from './store/VehicleStore';

class Vehicle implements VehicleModel {
  id: number;
  name: string;
  mileage: number;

  constructor(id: number, name: string, mileage: number) {
    this.id = id;
    this.name = name;
    this.mileage = mileage;
  }

  static getAllVehicles(): VehicleModel[] {
    const { vehicles } = useVehicleStore.getState();
    return vehicles;
  }

  static getVehicleById(id: number): VehicleModel | undefined {
    const { vehicles } = useVehicleStore.getState();
    return vehicles.find((vehicle: VehicleModel) => vehicle.id === id);
  }

  static addVehicle(vehicle: VehicleModel): void {
    const { addVehicle } = useVehicleStore.getState();
    addVehicle(vehicle);
  }

  static updateVehicle(updatedVehicle: VehicleModel): void {
    const { updateVehicle } = useVehicleStore.getState();
    updateVehicle(updatedVehicle);
  }

  static removeVehicle(id: number): void {
    const { removeVehicle } = useVehicleStore.getState();
    removeVehicle(id);
  }

  static clearVehicles(): void {
    const { clearVehicles } = useVehicleStore.getState();
    clearVehicles();
  }

  static hasVehicles(): boolean {
    return Vehicle.countVehicles() > 0;
  }

  static countVehicles(): number {
    const { vehicles } = useVehicleStore.getState();
    return vehicles.length;
  }
}

export default Vehicle;