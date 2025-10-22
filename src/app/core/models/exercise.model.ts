export interface Exercise {
    id: number,
    name: string,
    muscleGroups: string[],
    measurementType: "REPS" | "TIME"
}