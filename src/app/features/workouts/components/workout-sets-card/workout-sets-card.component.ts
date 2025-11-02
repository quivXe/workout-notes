import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Exercise } from '@features/exercises/models/exercise.model';
import { WorkoutSet } from '@features/workouts/models/workout-set.model';

@Component({
  selector: 'app-workout-sets-card',
  imports: [],
  templateUrl: './workout-sets-card.component.html',
  styleUrl: './workout-sets-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkoutSetsCardComponent {
  exerciseName = input.required<Exercise['name']>();
  sets = input.required<WorkoutSet[]>();

  exerciseSelected = output<void>();
  protected selectExercise() {
    this.exerciseSelected.emit();
  }
}
