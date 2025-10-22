import { Exercise } from '@core/models/exercise.model';

export const MOCK_EXERCISES: Exercise[] = [
  { id: 1, name: 'Bench Press', muscleGroups: ['Chest'], measurementType: 'REPS' },
  { id: 2, name: 'Squat', muscleGroups: ['Legs'], measurementType: 'REPS' },
  { id: 3, name: 'Pull-up', muscleGroups: ['Back'], measurementType: 'REPS' },
];
