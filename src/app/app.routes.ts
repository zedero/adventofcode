import { Routes } from '@angular/router';
import { Two } from './templates/2026/two/two';
import { One } from './templates/2026/one/one';
import { Landing } from './templates/shared/landing/landing';
import { Three } from './templates/2026/three/three';

export const routes: Routes = [
  {
    path: '',
    component: Landing,
  },
  {
    path: '1',
    component: One,
  },
  {
    path: '2',
    component: Two,
  },
  {
    path: '3',
    component: Three,
  },
];
