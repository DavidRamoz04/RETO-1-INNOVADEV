import { Routes } from '@angular/router';

export const uiRoutes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login.component')
      .then(m => m.UILoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard-layout.component')
      .then(m => m.UIDashboardLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./dashboard/dashboard-home.component')
          .then(m => m.UIDashboardHomeComponent)
      },
      {
        path: 'announcements',
        loadComponent: () => import('./dashboard/announcements.component')
          .then(m => m.UIAnnouncementsComponent)
      },
      {
        path: 'announcements/:id',
        loadComponent: () => import('./dashboard/dashboard-home.component')
          .then(m => m.UIDashboardHomeComponent) // Placeholder for announcement detail
      },
      {
        path: 'messages',
        loadComponent: () => import('./dashboard/dashboard-home.component')
          .then(m => m.UIDashboardHomeComponent) // Placeholder
      },
      {
        path: 'users',
        loadComponent: () => import('./dashboard/dashboard-home.component')
          .then(m => m.UIDashboardHomeComponent) // Placeholder
      },
      {
        path: 'roles',
        loadComponent: () => import('./dashboard/dashboard-home.component')
          .then(m => m.UIDashboardHomeComponent) // Placeholder
      },
      {
        path: 'settings',
        loadComponent: () => import('./dashboard/dashboard-home.component')
          .then(m => m.UIDashboardHomeComponent) // Placeholder
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
