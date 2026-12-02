import { Routes } from '@angular/router';

import { AppShellComponent } from './layouts/appshell/app-shell.component';

export const routes: Routes = [

  {
    path: '',

    component: AppShellComponent,

    children: [

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },

      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard.page')
            .then(m => m.DashboardPage)
      },

      {
        path: 'map',
        loadComponent: () =>
          import('./features/map/pages/map.page')
            .then(m => m.MapPage)
      },

      {
        path: 'suppliers',
        loadComponent: () =>
          import('./features/suppliers/pages/suppliers.page')
            .then(m => m.SuppliersPage)
      },

      {
        path: 'facilities',
        loadComponent: () =>
          import('./features/facilities/pages/facilities.page')
            .then(m => m.FacilitiesPage)
      },

      {
        path: 'risk',
        loadComponent: () =>
          import('./features/risk/pages/risk.page')
            .then(m => m.RiskPage)
      },

      {
        path: 'incidents',
        loadComponent: () =>
          import('./features/incidents/pages/incident.page')
            .then(m => m.IncidentsPage)
      },

      {
        path: 'simulation',
        loadComponent: () =>
          import('./features/simulation/pages/simulation.page')
            .then(m => m.SimulationPage)
      },

      {
        path: 'settings',
        loadComponent: () =>
          import('./features/settings/pages/settings.page')
            .then(m => m.SettingsPage)
      }
    ]
  },

  {
    path: '**',
    redirectTo: 'dashboard'
  }
];