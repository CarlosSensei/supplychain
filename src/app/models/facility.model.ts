export interface Facility {
  id: string;

  name: string;

  type:
    | 'factory'
    | 'warehouse'
    | 'port'
    | 'distribution-center';

  country: string;
  city: string;

  latitude: number;
  longitude: number;

  capacity: number;

  utilization: number;
}