import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Route } from '../../models/route.model';
import { ApiConfigService } from '../services/api-config.service';
import { API_ENDPOINTS } from '../config/api-endpoints';

@Injectable({
  providedIn: 'root'
})
export class RouteApiService {

  private readonly http = inject(HttpClient);

  private readonly config =
    inject(ApiConfigService);

  getAll(): Observable<Route[]> {

    return this.http.get<Route[]>(
      this.config.buildUrl(
        API_ENDPOINTS.routes
      )
    );
  }
}