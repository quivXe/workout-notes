import { computed, Injectable, Signal, signal } from '@angular/core';
import { WorkoutSet } from '../models/workout-set.model';
import { MOCK_WORKOUT_SETS } from '@mocks/workout-sets.mock';
import { MOCK_EXERCISES } from '@mocks/exercises.mock';
import { WorkoutSetWithExercise } from '../models/workout-set-with-exercise.model';
import { isSameDay } from 'date-fns';

@Injectable({ providedIn: 'root' })
export class WorkoutSetsService {
  private exercises = new Map(MOCK_EXERCISES.map(ex => [ex.id, ex]));
  private sets = signal<WorkoutSet[]>(MOCK_WORKOUT_SETS);

  getAllWithExerciseForDate(date: Date): Signal<WorkoutSetWithExercise[]> {
    return computed(() => {

      const filteredSets = this.sets().filter(set => 
        isSameDay(set.timestamp, date)
      );
      
      return filteredSets.map(set => ({
        ...set,
        exerciseName: this.exercises.get(set.exerciseId)!.name
      }));
    });
  }
}