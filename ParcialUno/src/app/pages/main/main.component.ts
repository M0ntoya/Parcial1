import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { DogService, Dog } from '../../services/dog.service';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent implements OnInit {
  username = '';
  dogs: Dog[] = [];
  selectedDog!: Dog | null;

  constructor(private auth: AuthService, private dogService: DogService) {}

  ngOnInit() {
    this.username = this.auth.getUsername() || 'Usuario';
    this.dogs = this.dogService.getAll();
    this.selectedDog = this.dogs[0];
  }

  selectDog(d: Dog) {
    this.selectedDog = d;
  }
}
