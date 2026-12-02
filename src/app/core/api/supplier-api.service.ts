import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Supplier } from '../../models/supplier.model';
import { API_ENDPOINTS } from '../config/api-endpoints';
import { ApiConfigService } from '../services/api-config.service';

@Injectable({
  providedIn: 'root'
})
export class SupplierApiService {

  private readonly http = inject(HttpClient);
  private readonly apiConfig = inject(ApiConfigService);

  getAll(): Observable<Supplier[]> {

    return this.http.get<Supplier[]>(
      this.apiConfig.buildUrl(
        API_ENDPOINTS.suppliers
      )
    );
  }

  getById(supplierId: string): Observable<Supplier> {

    return this.http.get<Supplier>(
      this.apiConfig.buildUrl(
        `${API_ENDPOINTS.suppliers}/${supplierId}`
      )
    );
  }
}