export interface Route {

  id: string;

  sourceId: string;

  destinationId: string;

  transportType:
    | 'sea'
    | 'road'
    | 'rail'
    | 'air';

  distanceKm: number;

  durationHours: number;

  annualCost: number;

  co2Tons: number;

  active: boolean;
}