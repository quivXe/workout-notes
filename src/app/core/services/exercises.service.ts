import { Injectable } from '@angular/core';
import { Exercise } from '@core/models/exercise.model';
import { MOCK_EXERCISES } from '@mocks/exercises.mock';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExercisesService {
  
  getAll(): Observable<Exercise[]> {
    return of(MOCK_EXERCISES);
  }
}
