export interface Node {

    id: string;
    name: string;
    latitude: number;
    longitude: number;
    type:
    | 'supplier'
    | 'warehouse'
    | 'port';
}