import { Route } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { DashboardLayoutComponent } from './layouts/dashboard-layout/dashboard-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { WebLayoutComponent } from './layouts/web-layout/web-layout.component';

export const appRoutes: Route[] = [
  // Auth Layout (for auth and register)
  {
    path: 'auth',
    component: AuthLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('auth/Routes').then((m) => m!.remoteRoutes),
      },
    ],
  },
  {
    path: 'register',
    component: AuthLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('register/Routes').then((m) => m!.remoteRoutes),
      },
    ],
  },

  // Dashboard Layout
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('dashboard/Routes').then((m) => m!.remoteRoutes),
      },
    ],
  },

  // Admin Layout
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('admin/Routes').then((m) => m!.remoteRoutes),
      },
    ],
  },

  // Main Layout (for suber, guest, subAdmin)
  {
    path: 'suber',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('suber/Routes').then((m) => m!.remoteRoutes),
      },
    ],
  },
  {
    path: 'guest',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('guest/Routes').then((m) => m!.remoteRoutes),
      },
    ],
  },
  {
    path: 'subAdmin',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('subAdmin/Routes').then((m) => m!.remoteRoutes),
      },
    ],
  },

  // Web Layout (public pages)
  {
    path: 'web',
    component: WebLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('web/Routes').then((m) => m!.remoteRoutes),
      },
    ],
  },

  // Web Layout (public pages)
  {
    path: '',
    component: WebLayoutComponent,
    children: [
      {
        path: '',
        component: NxWelcome,
      },
    ],
  },

  // Catch-all redirect
  {
    path: '**',
    redirectTo: '',
  },
];
