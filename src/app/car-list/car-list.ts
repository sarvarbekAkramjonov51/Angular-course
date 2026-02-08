import { Component } from '@angular/core';
import { Car } from '../models/car';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-car-list',
  imports: [FormsModule],
  templateUrl: './car-list.html',
  styleUrl: './car-list.css',
})
export class CarList {
  carName: string = 'Porsche 911';
  carYear: Date = new Date();
  // One way data binding
  cars: Car[] = [{ id: 1, name: 'Porsche 911', year: new Date(2020, 0, 1) }];
  // One way data binding

  // Two way data binding
  onSubmit() {
    if (this.carName.length != 0 && this.carYear) {
      const newCar: Car = {
        id: this.cars.length + 1,
        name: this.carName,
        year: this.carYear,
      };
      this.cars.push(newCar);
      this.carName = '';
      this.carYear = new Date();
      console.log(this.cars);
    }
  }
  // Two way data binding
}
