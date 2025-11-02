export interface Exercise {
    id: string,
    name: string,
    muscleGroups: string[],
    measurementType: "REPS" | "TIME"
}