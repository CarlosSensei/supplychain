import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Incident } from '../../models/incident.model';
import { API_CONFIG } from './api.config';

@Injectable({
  providedIn: 'root'
})
export class IncidentApiService {

  private readonly http = inject(HttpClient);

  getAll(): Observable<Incident[]> {
    return this.http.get<Incident[]>(
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.incidents}`
    );
  }

  getById(id: string): Observable<Incident> {
    return this.http.get<Incident>(
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.incidents}/${id}`
    );
  }

  create(
    incident: Incident
  ): Observable<Incident> {
    return this.http.post<Incident>(
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.incidents}`,
      incident
    );
  }

  update(
    id: string,
    incident: Incident
  ): Observable<Incident> {
    return this.http.put<Incident>(
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.incidents}/${id}`,
      incident
    );
  }

  delete(
    id: string
  ): Observable<void> {
    return this.http.delete<void>(
      `${API_CONFIG.baseUrl}${API_CONFIG.endpoints.incidents}/${id}`
    );
  }
}