import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehicle } from '../vehicle';
import { VehicleStore } from '../vehicle-store';

@Component({
  selector: 'app-vehicle-detail',
  imports: [RouterLink],
  templateUrl: './vehicle-detail.html',
  styleUrl: './vehicle-detail.css',
})
export class VehicleDetail {
  private vehicleStore = inject(VehicleStore);

  // todo load this using the id from the route
  vehicle = signal<Vehicle | undefined>(undefined);
}
