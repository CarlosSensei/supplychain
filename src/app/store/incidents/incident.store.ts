import { Injectable, inject, signal, computed } from '@angular/core';
import { Incident } from '../../models/incident.model';
import { IncidentApiService } from '../../core/api/incident-api.service';

@Injectable({
  providedIn: 'root'
})
export class IncidentStore {

  private readonly api =
    inject(IncidentApiService);

  readonly incidents =
    signal<Incident[]>([]);

  load(): void {

    this.api.getAll()
      .subscribe(data =>
        this.incidents.set(data)
      );
  }

  readonly criticalIncidents =
    computed(() =>
      this.incidents().filter(
        incident =>
          incident.severity ===
          'critical'
      )
    );
}