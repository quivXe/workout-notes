import { ChangeDetectionStrategy, Component, computed, inject, signal } from "@angular/core";
import { WeekSliderComponent } from "../components/week-slider/week-slider.component";
import { WorkoutSetsListComponent } from "@features/workouts/components/workout-sets-list/workout-sets-list.component";
import { ExercisesService } from "@features/exercises/services/exercises.service";
import { WorkoutSetsService } from "@features/workouts/services/workout-sets.service";
import { groupSetsByWorkoutAndExercise, GroupedSetsForExercise, WorkoutSession } from "@features/workouts/utils/group-sets.util";
import { DatePipe } from "@angular/common";

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrl: './home.component.css',
    imports: [WeekSliderComponent, WorkoutSetsListComponent, DatePipe],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
    private readonly setsService = inject(WorkoutSetsService);

    protected readonly selectedDate = signal<Date>(new Date());

    protected readonly workoutsWithGroupedExercises = computed<WorkoutSession[]>(() => {
        const allSets = this.setsService.getAllWithExerciseForDate(this.selectedDate());
        return groupSetsByWorkoutAndExercise(allSets());
    })

    navigateToEditor(exerciseId: string) {
        alert('Navigate to editor ' + exerciseId);
    }
}