import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DogService {
  getDogs() {
    return [
      {
        nombre: 'Firulais',
        raza: 'Labrador',
        edad: 3,
        imagen: 'https://images.dog.ceo/breeds/labrador/n02099712_4530.jpg',
      },
      {
        nombre: 'Max',
        raza: 'Bulldog',
        edad: 5,
        imagen: 'https://images.dog.ceo/breeds/bulldog/n02096585_1042.jpg',
      },
      {
        nombre: 'Luna',
        raza: 'Poodle',
        edad: 2,
        imagen: 'https://images.dog.ceo/breeds/poodle/n02113799_6270.jpg',
      },
    ];
  }
}
