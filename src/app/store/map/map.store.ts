import {
  Injectable,
  computed,
  inject
} from '@angular/core';

import { RouteStore } from '../routes/route.store';
import { RiskStore } from '../risks/risk.store';
import { IncidentStore } from '../incidents/incident.store';

import {
  EntityResolverService
} from '../../core/services/entity-resolver.service';

@Injectable({
  providedIn: 'root'
})
export class MapStore {

  private readonly routeStore =
    inject(RouteStore);

  private readonly riskStore =
    inject(RiskStore);

  private readonly incidentStore =
    inject(IncidentStore);

  private readonly resolver =
    inject(EntityResolverService);

  // ==================================================
  // NODES
  // ==================================================

  readonly nodes = computed(() =>
    this.resolver.getAllNodes()
  );

  readonly suppliers = computed(() =>
    this.resolver.getSupplierNodes()
  );

  readonly ports = computed(() =>
    this.resolver.getPortNodes()
  );

  readonly warehouses = computed(() =>
    this.resolver.getWarehouseNodes()
  );

  // ==================================================
  // ROUTES
  // ==================================================

  readonly routes = computed(() =>
    this.resolver.resolveRoutes(
      this.routeStore.routes()
    )
  );

  readonly activeRoutes = computed(() =>
    this.resolver.resolveRoutes(
      this.routeStore.activeRoutes()
    )
  );

  // ==================================================
  // INCIDENTS
  // ==================================================

  readonly incidents = computed(() =>
    this.resolver.resolveIncidents(
      this.incidentStore.incidents()
    )
  );

  readonly criticalIncidents = computed(() =>
    this.incidents().filter(
      incident =>
        incident.severity === 'critical'
    )
  );

  // ==================================================
  // RISKS
  // ==================================================

  readonly risks = computed(() =>
    this.resolver.resolveRisks(
      this.riskStore.risks()
    )
  );

  readonly criticalRisks = computed(() =>
    this.risks().filter(
      risk =>
        risk.overall >= 80
    )
  );

  readonly highRisks = computed(() =>
    this.risks().filter(
      risk =>
        risk.overall >= 60
    )
  );

  // ==================================================
  // KPIs
  // ==================================================

  readonly totalNodes = computed(
    () => this.nodes().length
  );

  readonly totalRoutes = computed(
    () => this.routes().length
  );

  readonly totalIncidents = computed(
    () => this.incidents().length
  );

  readonly totalCriticalIncidents = computed(
    () => this.criticalIncidents().length
  );

  readonly totalCriticalRisks = computed(
    () => this.criticalRisks().length
  );

  // ==================================================
  // MAP LEGEND
  // ==================================================

  readonly mapSummary = computed(() => ({
    suppliers: this.suppliers().length,
    ports: this.ports().length,
    warehouses: this.warehouses().length,
    routes: this.routes().length,
    incidents: this.incidents().length,
    criticalRisks: this.criticalRisks().length
  }));

}