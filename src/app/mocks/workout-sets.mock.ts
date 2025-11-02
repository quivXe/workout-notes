// mocks/workout-sets.mock.ts
import { WorkoutSet } from '../features/workouts/models/workout-set.model';

export const MOCK_WORKOUT_SETS: WorkoutSet[] = [
  // Bodyweight Reps (e.g., Pull-ups)
  {
    id: 'set1 id',
    exerciseId: 'pull-up id',
    timestamp: new Date('2025-10-26T09:30:00Z'),
    workoutId: 'pull workout1 id',
    type: 'bodyweightReps',
    weight: null,
    reps: 8
  },
  {
    id: 'set2 id',
    exerciseId: 'pull-up id',
    timestamp: new Date('2025-10-26T09:32:00Z'),
    workoutId: 'pull workout1 id',
    type: 'bodyweightReps',
    weight: null,
    reps: 6
  },

  // Weighted Reps (e.g., Bench Press)
  {
    id: 'set1 id benchpress',
    exerciseId: 'bench-press id',
    timestamp: new Date('2025-10-26T10:15:00Z'),
    workoutId: 'push workout1 id',
    type: 'weightedReps',
    weight: 60,
    reps: 10
  },
  {
    id: 'set2 id benchpress',
    exerciseId: 'bench-press id',
    timestamp: new Date('2025-10-26T10:18:00Z'),
    workoutId: 'push workout1 id',
    type: 'weightedReps',
    weight: 60,
    reps: 8
  },
  {
    id: 'set1 id curls',
    exerciseId: 'dumbell curls id',
    timestamp: new Date('2025-10-26T10:21:00Z'),
    workoutId: 'push workout1 id',
    type: 'weightedReps',
    weight: 55,
    reps: 12
  },

  // Weighted Timed (e.g., Weighted Plank)
  {
    id: 'set1 id weighted plank',
    exerciseId: 'weighted-plank id',
    timestamp: new Date('2025-10-26T11:05:00Z'),
    workoutId: 'abs workout1 id',
    type: 'weightedTimed',
    weight: 10,
    time: 45 // seconds
  },

  // Bodyweight Timed (e.g., Regular Plank)
  {
    id: 'set1 id plank',
    exerciseId: 'plank id',
    timestamp: new Date('2025-10-26T11:10:00Z'),
    workoutId: 'abs workout1 id',
    type: 'timed',
    weight: null,
    time: 60 // seconds
  },

  // Bodyweight Timed (e.g., Regular Plank) DIFF DATE
  {
    id: 'set1 id plank (diff workout)',
    exerciseId: 'plank id',
    timestamp: new Date('2025-10-25T11:10:00Z'),
    workoutId: 'abs workout2 id',
    type: 'timed',
    weight: null,
    time: 60 // seconds
  }
];