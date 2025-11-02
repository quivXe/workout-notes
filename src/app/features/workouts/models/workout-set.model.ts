export type WorkoutSet = 
    | BodyweightRepsSet
    | WeightedRepsSet
    | WeightedTimedSet
    | BodyweightTimedSet;

interface BaseWorkoutSet {
    id: string,
    exerciseId: string,
    timestamp: Date,
    workoutId: string,

    weight?: number | null,
    reps?: number,
    time?: number,
}

export interface BodyweightRepsSet extends BaseWorkoutSet {
    type: 'bodyweightReps',
    weight: null,
    reps: number
}

export interface WeightedRepsSet extends BaseWorkoutSet {
    type: 'weightedReps',
    weight: number,
    reps: number
}

export interface WeightedTimedSet extends BaseWorkoutSet {
    type: 'weightedTimed',
    weight: number,
    time: number
}

export interface BodyweightTimedSet extends BaseWorkoutSet {
    type: 'timed',
    weight: null,
    time: number
}


