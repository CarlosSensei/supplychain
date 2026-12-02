import {
  Injectable,
  inject
} from '@angular/core';

import { SupplierStore } from '../../store/suppliers/supplier.store';
import { FacilityStore } from '../../store/facilities/facility.store';

import { Route } from '../../models/route.model';
import { Incident } from '../../models/incident.model';
import { Risk } from '../../models/risk.model';

/**
 * Entidad mínima utilizada por:
 *
 * - MapLibre
 * - Cytoscape
 * - Dashboards
 * - Incident Center
 * - Risk Center
 *
 * En una futura refactorización evolucionará a:
 *
 * - NodeResolverService
 * - RouteResolverService
 * - IncidentResolverService
 * - RiskResolverService
 */
export interface ResolvedNode {

  id: string;
  name: string;
  latitude: number;
  longitude: number;
  type:
    | 'supplier'
    | 'warehouse'
    | 'port';
}

@Injectable({
  providedIn: 'root'
})
export class EntityResolverService {

  private readonly supplierStore =
    inject(SupplierStore);

  private readonly facilityStore =
    inject(FacilityStore);

  // ==================================================
  // Base Entity Resolution
  // ==================================================

  /**
   * Busca una entidad global del sistema
   * por ID independientemente de su tipo.
   */
  findById(id: string): ResolvedNode | null {

    const supplier =
      this.supplierStore
        .suppliers()
        .find(
          supplier => supplier.id === id
        );

    if (supplier) {

      return {
        id: supplier.id,
        name: supplier.name,
        latitude: supplier.latitude,
        longitude: supplier.longitude,
        type: 'supplier'
      };

    }

    const facility =
      this.facilityStore
        .facilities()
        .find(
          facility => facility.id === id
        );

    if (facility) {

      return {
        id: facility.id,
        name: facility.name,
        latitude: facility.latitude,
        longitude: facility.longitude,
        type: facility.type as
          'warehouse' | 'port'
      };

    }

    return null;
  }

  // ==================================================
  // Route Resolution
  // ==================================================

  resolveRoute(route: Route) {

    const source =
      this.findById(route.sourceId);

    const destination =
      this.findById(route.destinationId);

    if (!source || !destination) {
      return null;
    }

    return {
      route,
      source,
      destination
    };
  }

  resolveRoutes(
    routes: Route[]
  ) {

    return routes
      .map(route =>
        this.resolveRoute(route)
      )
      .filter(
        (
          route
        ): route is NonNullable<typeof route> =>
          route !== null
      );
  }

  // ==================================================
  // Incident Resolution
  // ==================================================

  resolveIncident(
    incident: Incident
  ) {

    const entity =
      this.findById(
        incident.affectedEntityId
      );

    return {
      ...incident,
      entity
    };
  }

  resolveIncidents(
    incidents: Incident[]
  ) {

    return incidents.map(
      incident =>
        this.resolveIncident(
          incident
        )
    );
  }

  // ==================================================
  // Risk Resolution
  // ==================================================

  resolveRisk(
    risk: Risk
  ) {

    const supplier =
      this.findById(
        risk.supplierId
      );

    return {
      ...risk,
      supplier
    };
  }

  resolveRisks(
    risks: Risk[]
  ) {

    return risks.map(
      risk =>
        this.resolveRisk(
          risk
        )
    );
  }

  // ==================================================
  // Helpers
  // ==================================================

  /**
   * Devuelve únicamente suppliers.
   * Muy útil para futuros paneles.
   */
  getSupplierNodes(): ResolvedNode[] {

    return this.supplierStore
      .suppliers()
      .map(supplier => ({
        id: supplier.id,
        name: supplier.name,
        latitude: supplier.latitude,
        longitude: supplier.longitude,
        type: 'supplier' as const
      }));
  }

  /**
   * Devuelve únicamente ports.
   */
  getPortNodes(): ResolvedNode[] {

    return this.facilityStore
      .facilities()
      .filter(
        facility =>
          facility.type === 'port'
      )
      .map(port => ({
        id: port.id,
        name: port.name,
        latitude: port.latitude,
        longitude: port.longitude,
        type: 'port' as const
      }));
  }

  /**
   * Devuelve únicamente warehouses.
   */
  getWarehouseNodes(): ResolvedNode[] {

    return this.facilityStore
      .facilities()
      .filter(
        facility =>
          facility.type === 'warehouse'
      )
      .map(warehouse => ({
        id: warehouse.id,
        name: warehouse.name,
        latitude: warehouse.latitude,
        longitude: warehouse.longitude,
        type: 'warehouse' as const
      }));
  }

  /**
   * Devuelve todos los nodos del sistema.
   * Será el principal método consumido
   * por MapLibre.
   */
  getAllNodes(): ResolvedNode[] {

    console.log(
      'SUPPLIERS:',
      this.supplierStore.suppliers()
    );

    console.log(
      'FACILITIES:',
      this.facilityStore.facilities()
    );

    return [
      ...this.getSupplierNodes(),
      ...this.getPortNodes(),
      ...this.getWarehouseNodes()
    ];
  }

  getNodesByType(
    type: 'supplier' | 'warehouse' | 'port'
  ): ResolvedNode[] {

    return this.getAllNodes()
      .filter(node => node.type === type);
  }
}