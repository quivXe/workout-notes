import { Exercise } from "@features/exercises/models/exercise.model";
import { WorkoutSet } from "./workout-set.model";

export type WorkoutSetWithExercise = WorkoutSet & {
    exerciseName: Exercise['name'];
} 