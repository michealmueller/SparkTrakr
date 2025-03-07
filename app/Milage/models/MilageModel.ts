import React from 'react';

interface MilageModel {
  id: number;
  date: string;
  distance: number;
  vehicleId?: number;
  startMilage: number;
  endMilage: number;
}
export default MilageModel;