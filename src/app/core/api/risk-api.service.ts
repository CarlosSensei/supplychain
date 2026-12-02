import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Risk } from '../../models/risk.model';
import { ApiConfigService } from '../services/api-config.service';
import { API_ENDPOINTS } from '../config/api-endpoints';

@Injectable({
  providedIn: 'root'
})
export class RiskApiService {

  private readonly http = inject(HttpClient);

  private readonly config =
    inject(ApiConfigService);

  getAll(): Observable<Risk[]> {

    return this.http.get<Risk[]>(
      this.config.buildUrl(
        API_ENDPOINTS.risks
      )
    );
  }
}