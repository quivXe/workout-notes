import { Exercise } from '@features/exercises/models/exercise.model';
import { WorkoutSetWithExercise } from '../models/workout-set-with-exercise.model';

export interface GroupedSetsForExercise {
  exerciseId: Exercise['id'];
  exerciseName: Exercise['name'];
  sets: WorkoutSetWithExercise[];
}

export interface WorkoutSession {
  workoutId: string;
  exercises: GroupedSetsForExercise[];
}

export function groupSetsByWorkoutAndExercise(
  sets: WorkoutSetWithExercise[]
): WorkoutSession[] {
  if (sets.length === 0) return [];

  // Group by workoutId
  const sessions = new Map<string, WorkoutSetWithExercise[]>();
  for (const set of sets) {
    if (!sessions.has(set.workoutId)) {
      sessions.set(set.workoutId, []);
    }
    sessions.get(set.workoutId)!.push(set);
  }

  // Group each session by exercise
  return Array.from(sessions.entries()).map(([workoutId, setsInSession]) => {
    const exerciseGroups = new Map<string, WorkoutSetWithExercise[]>();
    for (const set of setsInSession) {
      const key = set.exerciseId;
      if (!exerciseGroups.has(key)) {
        exerciseGroups.set(key, []);
      }
      exerciseGroups.get(key)!.push(set);
    }

    const exercises = Array.from(exerciseGroups.values()).map(sets => ({
      exerciseId: sets[0].exerciseId,
      exerciseName: sets[0].exerciseName,
      sets
    }));

    return { workoutId, exercises };
  });
}