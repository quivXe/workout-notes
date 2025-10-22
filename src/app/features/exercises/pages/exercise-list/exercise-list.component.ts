import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ExercisesService } from '@core/services/exercises.service';
import { ExerciseCardComponent } from '@features/exercises/components/exercise-card/exercise-card.component';

@Component({
  selector: 'app-exercise-list',
  imports: [AsyncPipe, ExerciseCardComponent],
  templateUrl: './exercise-list.component.html',
  styleUrl: './exercise-list.component.css'
})
export class ExerciseListComponent {
  private readonly exercisesService = inject(ExercisesService);
  protected readonly exercises$ = this.exercisesService.getAll();
}
