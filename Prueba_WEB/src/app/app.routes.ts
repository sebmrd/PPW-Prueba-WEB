import { Routes } from '@angular/router';
import { HomePageComponent } from './paises/pages/home-page/home-page';
import { PaisesService } from './paises/services/paises';
import { PaisesDetailPage } from './paises/pages/paises-detail-page/paises-detail-page';

export const routes: Routes = [
  { path: 'home', component: HomePageComponent },
  { path: 'paises/:id', component: PaisesDetailPage },
  { path: 'paises', component: PaisesService },
  { path: '**', redirectTo: '' }
];
