declare interface VehicleModel {
  id: number;
  name: string;
  mileage: number;
  year?: number;
  fuelType?: string;
  // Add other properties as needed
}

export default VehicleModel;