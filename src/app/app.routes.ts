import { Routes } from '@angular/router';
import { ReactiveMaterialComponent } from './reactive-material/reactive-material';

export const routes: Routes = [
  { path: '', component: ReactiveMaterialComponent }, 
  { path: 'material', component: ReactiveMaterialComponent }
];