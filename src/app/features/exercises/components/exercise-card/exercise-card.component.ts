import { Component, input } from '@angular/core';
import { Exercise } from '@features/exercises/models/exercise.model';

@Component({
  selector: 'app-exercise-card',
  imports: [],
  templateUrl: './exercise-card.component.html',
  styleUrl: './exercise-card.component.css'
})
export class ExerciseCardComponent {
  exercise = input.required<Exercise>();
}
