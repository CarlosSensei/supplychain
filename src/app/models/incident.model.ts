export interface Incident {

  id: string;

  title: string;

  type:
    | 'flood'
    | 'strike'
    | 'cyberattack'
    | 'fire'
    | 'customs-delay';

  severity:
    | 'low'
    | 'medium'
    | 'high'
    | 'critical';

  affectedEntityId: string;

  createdAt: string;
}
