import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehicleStore } from '../vehicle-store';

@Component({
  selector: 'app-vehicle-list',
  imports: [RouterLink],
  templateUrl: './vehicle-list.html',
  styleUrl: './vehicle-list.css',
})
export class VehicleList {
  private vehicleStore = inject(VehicleStore);

  vehicles = this.vehicleStore.vehicles;
}
