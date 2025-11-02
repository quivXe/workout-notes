import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { WorkoutSetsCardComponent } from "../workout-sets-card/workout-sets-card.component";
import { GroupedSetsForExercise } from '../../utils/group-sets.util';
import { Exercise } from '@features/exercises/models/exercise.model';

@Component({
  selector: 'app-workout-sets-list',
  imports: [WorkoutSetsCardComponent],
  templateUrl: './workout-sets-list.component.html',
  styleUrl: './workout-sets-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkoutSetsListComponent {
  exercisesWithGroupedSets = input.required<GroupedSetsForExercise[]>();
  exerciseSelected = output<Exercise['id']>();

  protected selectExercise(exerciseId: string) {
    this.exerciseSelected.emit(exerciseId);
  }
}
