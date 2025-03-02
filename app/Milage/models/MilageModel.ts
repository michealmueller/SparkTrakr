interface MilageModel {
  id: number;
  date: string;
  distance: number;
  vehicleId: number;
  fuelEfficiency?: number;
}

export default MilageModel;