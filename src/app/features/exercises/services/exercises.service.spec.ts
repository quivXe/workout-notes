import { TestBed } from '@angular/core/testing';

import { ExercisesService } from './exercises.service';
import { MOCK_EXERCISES } from '@mocks/exercises.mock';

describe('ExercisesService', () => {
  let service: ExercisesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExercisesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return all exercises', () => {
    expect(service.getAll()()).toEqual(MOCK_EXERCISES);
  })
});
