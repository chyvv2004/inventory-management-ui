import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },

    {path: 'home', loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard)}
];
