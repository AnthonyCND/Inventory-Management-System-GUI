import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Products } from './components/products/products';
import { Settings } from './components/settings/settings';
import { Suppliers } from './components/suppliers/suppliers';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'products', component: Products },
  { path: 'suppliers', component: Suppliers },
  { path: 'settings', component: Settings },
];
