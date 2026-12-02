import { Injectable, inject, signal, computed } from '@angular/core';
import { Risk } from '../../models/risk.model';
import { RiskApiService } from '../../core/api/risk-api.service';


@Injectable({
  providedIn: 'root'
})
export class RiskStore {

  private readonly api =
    inject(RiskApiService);

  readonly risks =
    signal<Risk[]>([]);

  load(): void {

    this.api.getAll()
      .subscribe(risks =>
        this.risks.set(risks)
      );
  }

  readonly criticalRisks =
    computed(() =>
      this.risks().filter(
        risk =>
          risk.overall >= 80
      )
    );

  readonly highRisks =
    computed(() =>
      this.risks().filter(
        risk =>
          risk.overall >= 60
      )
    );
}