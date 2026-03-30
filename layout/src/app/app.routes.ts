import { Routes } from '@angular/router';
import { Home } from './layout/home/home';
import { Farmador } from './pages/farmador/farmador';
import { Mogador } from './pages/mogador/mogador';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'farmador', component: Farmador },
  { path: 'mogador', component: Mogador },
];
