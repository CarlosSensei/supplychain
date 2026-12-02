import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Facility } from '../../models/facility.model';
import { API_ENDPOINTS } from '../config/api-endpoints';
import { ApiConfigService } from '../services/api-config.service';

@Injectable({
  providedIn: 'root'
})
export class FacilityApiService {

  private readonly http = inject(HttpClient);

  private readonly config =
    inject(ApiConfigService);

  getAll(): Observable<Facility[]> {

    return this.http.get<Facility[]>(
      this.config.buildUrl(
        API_ENDPOINTS.facilities
      )
    );
  }
}
