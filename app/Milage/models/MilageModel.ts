declare interface MilageModel {
  id: number;
  date: string;
  startMilage: number;
  endMilage: number;
  vehicleId: number;
  fuelEfficiency?: number;
}

export default MilageModel;