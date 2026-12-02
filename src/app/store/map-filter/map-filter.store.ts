import {
  Injectable,
  signal
} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MapFilterStore {

  readonly showSuppliers =
    signal(true);

  readonly showWarehouses =
    signal(true);

  readonly showPorts =
    signal(true);

  readonly showRoutes =
    signal(true);

  readonly showIncidents =
    signal(true);

}