import { Routes } from '@angular/router';
import { VehicleList } from './vehicle-list/vehicle-list';
import { VehicleDetail } from './vehicle-detail/vehicle-detail';
import { TestDriveForm } from './test-drive-form/test-drive-form';

export const routes: Routes = [
  { path: '', component: VehicleList },
  { path: 'vehicles/:id', component: VehicleDetail },
  { path: 'test-drive', component: TestDriveForm },
  { path: '**', redirectTo: '' },
];
