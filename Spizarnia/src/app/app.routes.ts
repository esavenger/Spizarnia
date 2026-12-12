import { Routes } from '@angular/router';
import { CabinetList } from './components/cabinet-list/cabinet-list';
import { CabinetDetail } from './components/cabinet-detail/cabinet-detail';

export const routes: Routes = [
  { path: '', component: CabinetList },
  { path: 'cabinet/:id', component: CabinetDetail },
  { path: '**', redirectTo: '' }
];