import { Injectable, inject, signal, computed } from '@angular/core';
import { Facility } from '../../models/facility.model';
import { FacilityApiService } from '../../core/api/facility-api.service';

@Injectable({
  providedIn: 'root'
})
export class FacilityStore {

  private readonly api =
    inject(FacilityApiService);

  readonly facilities =
    signal<Facility[]>([]);

  readonly loading =
    signal(false);

  load(): void {

    this.loading.set(true);

    this.api.getAll().subscribe({

      next: facilities => {

        console.log(
          'FACILITIES RECEIVED',
          facilities
        );

        this.facilities.set(
          facilities
        );

        this.loading.set(false);
      },

      error: () => {
        console.log(
          'FACILITIES ERROR',
          this.facilities()
        );
        this.loading.set(false);
      },
    });

  }

  readonly warehouses =
    computed(() =>
      this.facilities().filter(
        facility =>
          facility.type ===
          'warehouse'
      )
    );

  readonly ports =
    computed(() =>
      this.facilities().filter(
        facility =>
          facility.type ===
          'port'
      )
    );
}