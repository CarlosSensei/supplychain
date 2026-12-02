export interface Supplier {
  id: string;
  name: string;

  country: string;
  city: string;

  latitude: number;
  longitude: number;

  category: string;

  riskScore: number;
  esgScore: number;

  annualSpend: number;

  status:
    | 'active'
    | 'at-risk'
    | 'inactive';
}