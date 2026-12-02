import { Injectable, inject } from "@angular/core";
import { HttpClient } from '@angular/common/http';
import { ApiConfigService } from "../services/api-config.service";
import { API_ENDPOINTS } from "../config/api-endpoints";
import { Observable } from "rxjs/internal/Observable";


@Injectable({
  providedIn: "root",
})
export class DashboardApiService {

    private readonly http = inject(HttpClient);
    private readonly config = inject(ApiConfigService);
    getSummary(): Observable<any> {
        return this.http.get<any>(
            this.config.buildUrl(API_ENDPOINTS.dashboard));
    }
}