import { Injectable, inject } from '@angular/core';
import { SupplierStore } from './suppliers/supplier.store';
import { FacilityStore } from './facilities/facility.store';
import { RouteStore } from './routes/route.store';
import { RiskStore } from './risks/risk.store';
import { IncidentStore } from './incidents/incident.store';

@Injectable({
  providedIn: 'root'
})
export class AppStore {

  private readonly suppliers =
    inject(SupplierStore);

  private readonly facilities =
    inject(FacilityStore);

  private readonly routes =
    inject(RouteStore);

  private readonly risks =
    inject(RiskStore);

  private readonly incidents =
    inject(IncidentStore);

  initialize(): void {

    this.suppliers.load();

    this.facilities.load();

    this.routes.load();

    this.risks.load();

    this.incidents.load();
  }
}