import { Routes } from '@angular/router';
import { Two } from './templates/2026/two/two';
import { One } from './templates/2026/one/one';

export const routes: Routes = [
  {
    path: '1',
    component: One,
  },
  {
    path: '2',
    component: Two,
  },
];
