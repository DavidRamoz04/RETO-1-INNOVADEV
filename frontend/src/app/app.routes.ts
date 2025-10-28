import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/ui/login',
    pathMatch: 'full'
  },
  // Main UI Routes
  {
    path: 'ui',
    loadChildren: () => import('./IU/ui.routes')
      .then(m => m.uiRoutes)
  },
  // Redirect legacy routes to new UI
  {
    path: 'login',
    redirectTo: '/ui/login',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    redirectTo: '/ui/dashboard',
    pathMatch: 'prefix'
  },
  {
    path: 'announcements',
    redirectTo: '/ui/dashboard/announcements',
    pathMatch: 'prefix'
  },
  // Catch all - redirect to login
  {
    path: '**',
    redirectTo: '/ui/login'
  }
];
