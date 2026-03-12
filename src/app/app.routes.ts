import { Routes } from '@angular/router';
import { Portfolio } from './portfolio/portfolio';
import { About } from './about/about';
import { PageNotFound } from './page-not-found/page-not-found';

export const routes: Routes = [
  { path: '', component: Portfolio, pathMatch: 'full' },
  { path: 'about', component: About },
  { path: 'not-found', component: PageNotFound },
  { path: '**', redirectTo: 'not-found' },
];
