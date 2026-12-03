import { Routes } from '@angular/router';
import { Landing } from './templates/shared/landing/landing';
import { One } from './templates/2026/one/one';
import { Two } from './templates/2026/two/two';
import { Three } from './templates/2026/three/three';
import { Four } from './templates/2026/four/four';
import { Five } from './templates/2026/five/five';
import { Six } from './templates/2026/six/six';
import { Seven } from './templates/2026/seven/seven';
import { Eight } from './templates/2026/eight/eight';
import { Nine } from './templates/2026/nine/nine';
import { Ten } from './templates/2026/ten/ten';
import { Eleven } from './templates/2026/eleven/eleven';
import { Twelve } from './templates/2026/twelve/twelve';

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
  {
    path: '4',
    component: Four,
  },
  {
    path: '5',
    component: Five,
  },
  {
    path: '6',
    component: Six,
  },
  {
    path: '7',
    component: Seven,
  },
  {
    path: '8',
    component: Eight,
  },
  {
    path: '9',
    component: Nine,
  },
  {
    path: '10',
    component: Ten,
  },
  {
    path: '11',
    component: Eleven,
  },
  {
    path: '12',
    component: Twelve,
  },
];
