import { Injectable } from '@angular/core';

export interface Dog {
  id: number;
  name: string;
  image: string;
  lifeExpectancy: string;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class DogService {
  private dogs: Dog[] = [
    {
      id: 1,
      name: 'Labrador Retriever',
      image: 'https://placedog.net/400/250?id=1',
      lifeExpectancy: '10-12 años',
      description: 'Perro amigable, activo y buen compañero familiar.'
    },
    {
      id: 2,
      name: 'Pastor Alemán',
      image: 'https://placedog.net/400/250?id=2',
      lifeExpectancy: '9-13 años',
      description: 'Inteligente, guardián y muy entrenable.'
    },
    {
      id: 3,
      name: 'Golden Retriever',
      image: 'https://placedog.net/400/250?id=3',
      lifeExpectancy: '10-12 años',
      description: 'Cariñoso y excelente perro de familia.'
    }
  ];

  getAll() {
    return [...this.dogs];
  }
}
