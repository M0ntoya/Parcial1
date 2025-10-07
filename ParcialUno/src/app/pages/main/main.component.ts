import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Dog {
  name: string;
  image: string;
  lifeExpectancy: string;
  description: string;
}

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './main.component.html',
})
export class MainComponent {
  @Input() dogs: Dog[] = [
    {
      name: 'Golden Retriever',
      image:
        'https://cdn.pixabay.com/photo/2016/02/19/10/00/golden-retriever-1209979_1280.jpg',
      lifeExpectancy: '10 – 12 años',
      description: 'Perro amigable, leal y excelente compañero familiar.',
    },
    {
      name: 'Husky Siberiano',
      image:
        'https://cdn.pixabay.com/photo/2016/02/19/11/53/husky-1209974_1280.jpg',
      lifeExpectancy: '12 – 15 años',
      description: 'Raza resistente, energética y muy sociable.',
    },
    {
      name: 'Pug',
      image:
        'https://cdn.pixabay.com/photo/2016/02/19/10/00/pug-1209971_1280.jpg',
      lifeExpectancy: '13 – 15 años',
      description: 'Pequeño, juguetón y de carácter afectuoso.',
    },
  ];

  @Output() dogSelected = new EventEmitter<Dog>();

  selectedDog: Dog | null = null;

  selectDog(dog: Dog) {
    this.selectedDog = dog;
    this.dogSelected.emit(dog);
  }
}
