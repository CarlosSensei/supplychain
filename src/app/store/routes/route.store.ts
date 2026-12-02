import { Injectable, inject, signal, computed } from '@angular/core';
import { Route } from '../../models/route.model';
import { RouteApiService } from '../../core/api/route-api.service';

@Injectable({
  providedIn: 'root'
})
export class RouteStore {

  private readonly api =
    inject(RouteApiService);

  readonly routes =
    signal<Route[]>([]);

  load(): void {

    this.api.getAll()
      .subscribe(routes =>
        this.routes.set(routes)
      );
  }

  readonly activeRoutes =
    computed(() =>
      this.routes().filter(
        route =>
          route.active
      )
    );
}