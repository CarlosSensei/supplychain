import {
  Injectable,
  computed,
  inject,
  signal
} from '@angular/core';

import { Supplier } from '../../models/supplier.model';
import { SupplierApiService } from '../../core/api/supplier-api.service';

@Injectable({
  providedIn: 'root'
})
export class SupplierStore {

  private readonly api =
    inject(SupplierApiService);

  readonly suppliers =
    signal<Supplier[]>([]);

  readonly loading =
    signal(false);

  readonly selectedSupplierId =
    signal<string | null>(null);

  readonly error =
    signal<string | null>(null);

  load(): void {

    this.loading.set(true);

    this.api.getAll().subscribe({
      next: suppliers => {

        console.log(
          'SUPPLIERS RECEIVED',
          suppliers
        );

        this.suppliers.set(suppliers);

        this.loading.set(false);
      },

      error: error => {
        console.error(
          'SUPPLIER ERROR',
          error
        );

        this.error.set(
          'Error loading suppliers'
        );

        this.loading.set(false);
      }
    });
  }

  selectSupplier(
    supplierId: string
  ): void {

    this.selectedSupplierId.set(
      supplierId
    );
  }

  readonly selectedSupplier =
    computed(() =>
      this.suppliers().find(
        supplier =>
          supplier.id ===
          this.selectedSupplierId()
      )
    );

  readonly activeSuppliers =
    computed(() =>
      this.suppliers().filter(
        supplier =>
          supplier.status === 'active'
      )
    );

  readonly highRiskSuppliers =
    computed(() =>
      this.suppliers().filter(
        supplier =>
          supplier.riskScore >= 70
      )
    );
}
