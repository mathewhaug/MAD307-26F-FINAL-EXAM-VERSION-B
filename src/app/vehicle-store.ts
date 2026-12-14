import { Injectable, signal } from '@angular/core';
import { Vehicle } from './vehicle';

@Injectable({
  providedIn: 'root',
})
export class VehicleStore {
  // mock data
  readonly vehicles = signal<Vehicle[]>([
    {
      id: 1,
      make: 'Toyota',
      model: 'Corolla',
      year: 2022,
      price: 24995,
      mileage: 38500,
      fuelType: 'Gasoline',
      transmission: 'Automatic',
      colour: 'Silver',
      features: ['Backup camera', 'Apple CarPlay', 'Lane keep assist', 'Heated seats'],
      description: 'A reliable compact sedan with low running costs and a full set of safety features.',
    },
    {
      id: 2,
      make: 'Honda',
      model: 'Civic',
      year: 2021,
      price: 23450,
      mileage: 52300,
      fuelType: 'Gasoline',
      transmission: 'Automatic',
      colour: 'Blue',
      features: ['Backup camera', 'Android Auto', 'Sunroof'],
      description: 'Sporty handling and good fuel economy in a comfortable everyday car.',
    },
    {
      id: 3,
      make: 'Ford',
      model: 'F-150',
      year: 2020,
      price: 38900,
      mileage: 87400,
      fuelType: 'Gasoline',
      transmission: 'Automatic',
      colour: 'Black',
      features: ['Tow package', 'Backup camera', 'Bed liner', 'Remote start', 'Heated seats'],
      description: 'A full-size pickup set up for towing, with a crew cab that seats five.',
    },
  ]);

  // find one vehicle by id
  getVehicle(id: number): Vehicle | undefined {
    return this.vehicles().find(x => x.id === id);
  }
}
