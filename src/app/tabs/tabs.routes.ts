import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'profile',
        loadComponent: () =>
          import('../profile/profile.page').then(m => m.profilePage),
      },
      {
        path: 'screening',
        loadComponent: () =>
          import('../screening/screening.page').then(m => m.screeningPage),
      },
      {
        path: 'results',
        loadComponent: () =>
          import('../results/results.page').then(m => m.resultsPage),
      },
      {
        path: '',
        redirectTo: 'profile',
        pathMatch: 'full',
      },
    ],
  },
];
