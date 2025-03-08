import useVehicleStore from './store/VehicleStore';

export default class Vehicle {
  id: number;
  name: string;
  mileage: number;

  constructor(id: number, name: string, mileage: number) {
    this.id = id;
    this.name = name;
    this.mileage = mileage;
  }

  static getAllVehicles(): Vehicle[] {
    const { vehicles } = useVehicleStore.getState();
    return vehicles;
  }


  static getVehicleById(id: number): Vehicle | undefined {
    const { vehicles } = useVehicleStore.getState();
    return vehicles.find((vehicle: Vehicle) => vehicle.id === id);
  }

  static addVehicle(vehicle: Vehicle): void {
    const { addVehicle } = useVehicleStore.getState();
    addVehicle(vehicle);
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