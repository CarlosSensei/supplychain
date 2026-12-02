import {
  Injectable,
  computed,
  inject
} from '@angular/core';

import { SupplierStore } from '../suppliers/supplier.store';
import { FacilityStore } from '../facilities/facility.store';
import { RouteStore } from '../routes/route.store';
import { RiskStore } from '../risks/risk.store';
import { IncidentStore } from '../incidents/incident.store';

@Injectable({
  providedIn: 'root'
})
export class DashboardStore {

  private readonly supplierStore =
    inject(SupplierStore);

  private readonly facilityStore =
    inject(FacilityStore);

  private readonly routeStore =
    inject(RouteStore);

  private readonly riskStore =
    inject(RiskStore);

  private readonly incidentStore =
    inject(IncidentStore);

  readonly totalSuppliers = computed(
    () => this.supplierStore.suppliers().length
  );

  readonly totalFacilities = computed(
    () => this.facilityStore.facilities().length
  );

  readonly totalWarehouses = computed(
    () => this.facilityStore.warehouses().length
  );

  readonly totalPorts = computed(
    () => this.facilityStore.ports().length
  );

  readonly totalRoutes = computed(
    () => this.routeStore.routes().length
  );

  readonly activeRoutes = computed(
    () => this.routeStore.activeRoutes().length
  );

  readonly totalIncidents = computed(
    () => this.incidentStore.incidents().length
  );

  readonly criticalIncidents = computed(
    () => this.incidentStore
      .criticalIncidents()
      .length
  );

  readonly highRiskSuppliers = computed(
    () => this.supplierStore
      .highRiskSuppliers()
      .length
  );

  readonly criticalRisks = computed(
    () => this.riskStore
      .criticalRisks()
      .length
  );

  readonly averageRiskScore = computed(() => {

    const suppliers =
      this.supplierStore.suppliers();

    if (!suppliers.length) {
      return 0;
    }

    const total =
      suppliers.reduce(
        (sum, supplier) =>
          sum + supplier.riskScore,
        0
      );

    return Math.round(
      total / suppliers.length
    );

  });

  readonly averageEsgScore = computed(() => {

    const suppliers =
      this.supplierStore.suppliers();

    if (!suppliers.length) {
      return 0;
    }

    const total =
      suppliers.reduce(
        (sum, supplier) =>
          sum + supplier.esgScore,
        0
      );

    return Math.round(
      total / suppliers.length
    );

  });

  readonly totalAnnualSpend = computed(() =>

    this.supplierStore
      .suppliers()
      .reduce(
        (sum, supplier) =>
          sum + supplier.annualSpend,
        0
      )
  );

  readonly suppliersByStatus = computed(() => {

    const suppliers =
      this.supplierStore.suppliers();

    return {
      active: suppliers.filter(
        s => s.status === 'active'
      ).length,

      atRisk: suppliers.filter(
        s => s.status === 'at-risk'
      ).length,

      inactive: suppliers.filter(
        s => s.status === 'inactive'
      ).length
    };

  });

  readonly supplyNetworkSummary = computed(() => ({
    suppliers: this.totalSuppliers(),
    facilities: this.totalFacilities(),
    routes: this.totalRoutes(),
    incidents: this.totalIncidents(),
    averageRisk: this.averageRiskScore(),
    averageEsg: this.averageEsgScore()
  }));
}