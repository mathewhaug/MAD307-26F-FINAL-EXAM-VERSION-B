// one vehicle from the api
export interface Vehicle {
  id: number;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: string;
  transmission: string;
  colour: string;
  features: string[];
  description: string;
}
