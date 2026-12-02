import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import { DashboardApiService }
from '../../../core/api/dashboard-api.service';
import { DashboardStore } from '../../../store/dashboard/dashboard.store';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="page-container">
      <h1 class="page-title">Executive Dashboard</h1>

      <div class="card">
        Dashboard content coming soon...
      </div>
    </div>
  `
})
export class DashboardPage implements OnInit {

  private readonly dashboardApi =
    inject(DashboardApiService);

  private readonly dashboardStore = inject(DashboardStore);

  ngOnInit(): void {

    this.dashboardApi
      .getSummary()
      .subscribe(console.log);
  }
}