import { Exercise } from "@features/exercises/models/exercise.model";

export const MOCK_EXERCISES: Exercise[] = [
  {
    id: 'pull-up id',
    name: 'Pull-ups',
    muscleGroups: ['back', 'biceps'],
    measurementType: 'REPS'
  },
  {
    id: 'bench-press id',
    name: 'Bench Press',
    muscleGroups: ['chest', 'triceps', 'shoulders'],
    measurementType: 'REPS'
  },
  {
    id: 'dumbell curls id',
    name: 'Dumbbell Curls',
    muscleGroups: ['biceps'],
    measurementType: 'REPS'
  },
  {
    id: 'weighted-plank id',
    name: 'Weighted Plank',
    muscleGroups: ['core', 'shoulders'],
    measurementType: 'TIME'
  },
  {
    id: 'plank id',
    name: 'Plank',
    muscleGroups: ['core'],
    measurementType: 'TIME'
  }
];