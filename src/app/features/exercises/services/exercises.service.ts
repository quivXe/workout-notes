import { Injectable, Signal, signal } from '@angular/core';
import { Exercise } from '@features/exercises/models/exercise.model';
import { MOCK_EXERCISES } from '@mocks/exercises.mock';

@Injectable({
  providedIn: 'root'
})
export class ExercisesService {
  
  getAll(): Signal<Exercise[]> {
    return signal<Exercise[]>(MOCK_EXERCISES);
  }
  
}
