import { WorkoutSetWithExercise } from '@features/workouts/models/workout-set-with-exercise.model';
import { groupSetsByWorkoutAndExercise } from './group-sets.util';

describe('groupSetsByWorkoutAndExercise', () => {
  const mockSets: WorkoutSetWithExercise[] = [
    // Workout Session 1
    {
      id: 'set1',
      workoutId: 'workout1',
      exerciseId: 'exercise1',
      exerciseName: 'Bench Press',
      timestamp: new Date('2025-10-26T10:00:00Z'),
      type: 'weightedReps',
      weight: 60,
      reps: 10
    },
    {
      id: 'set2',
      workoutId: 'workout1',
      exerciseId: 'exercise1',
      exerciseName: 'Bench Press',
      timestamp: new Date('2025-10-26T10:02:00Z'),
      type: 'weightedReps',
      weight: 60,
      reps: 8
    },
    {
      id: 'set3',
      workoutId: 'workout1',
      exerciseId: 'exercise2',
      exerciseName: 'Squat',
      timestamp: new Date('2025-10-26T10:10:00Z'),
      type: 'weightedReps',
      weight: 80,
      reps: 8
    },
    
    // Workout Session 2
    {
      id: 'set4',
      workoutId: 'workout2',
      exerciseId: 'exercise1',
      exerciseName: 'Bench Press',
      timestamp: new Date('2025-10-26T18:00:00Z'),
      type: 'weightedReps',
      weight: 65,
      reps: 8
    },
    {
      id: 'set5',
      workoutId: 'workout2',
      exerciseId: 'exercise3',
      exerciseName: 'Plank',
      timestamp: new Date('2025-10-26T18:15:00Z'),
      type: 'timed',
      weight: null,
      time: 60
    }
  ];

  it('should return empty array when input is empty', () => {
    expect(groupSetsByWorkoutAndExercise([])).toEqual([]);
  });

  it('should group sets by workoutId and exerciseId correctly', () => {
    const result = groupSetsByWorkoutAndExercise(mockSets);
    
    expect(result).toEqual([
      {
        workoutId: 'workout1',
        exercises: [
          {
            exerciseName: 'Bench Press',
            exerciseId: 'exercise1',
            sets: [
              mockSets[0],
              mockSets[1]
            ]
          },
          {
            exerciseName: 'Squat',
            exerciseId: 'exercise2',
            sets: [
              mockSets[2]
            ]
          }
        ]
      },
      {
        workoutId: 'workout2',
        exercises: [
          {
            exerciseName: 'Bench Press',
            exerciseId: 'exercise1',
            sets: [
              mockSets[3]
            ]
          },
          {
            exerciseName: 'Plank',
            exerciseId: 'exercise3',
            sets: [
              mockSets[4]
            ]
          }
        ]
      }
    ]);
  });

  it('should maintain set order within groups', () => {
    const result = groupSetsByWorkoutAndExercise(mockSets);
    const benchPressSets = result[0].exercises[0].sets;
    
    // Should preserve original timestamp order
    expect(benchPressSets[0].timestamp.getTime()).toBeLessThan(benchPressSets[1].timestamp.getTime());
  });

  it('should handle sets with same workoutId and exerciseId', () => {
    const singleExerciseSets = mockSets.slice(0, 2); // Only Bench Press sets
    const result = groupSetsByWorkoutAndExercise(singleExerciseSets);
    
    expect(result).toEqual([
      {
        workoutId: 'workout1',
        exercises: [
          {
            exerciseName: 'Bench Press',
            exerciseId: 'exercise1',
            sets: [
              mockSets[0],
              mockSets[1]
            ]
          }
        ]
      }
    ]);
  });

  it('should handle multiple workouts with same exercise', () => {
    const result = groupSetsByWorkoutAndExercise(mockSets);
    
    // Bench Press appears in both workouts
    expect(result[0].exercises[0].exerciseName).toBe('Bench Press');
    expect(result[1].exercises[0].exerciseName).toBe('Bench Press');
    
    // But different sets
    expect(result[0].exercises[0].sets.length).toBe(2);
    expect(result[1].exercises[0].sets.length).toBe(1);
  });

  it('should not mutate input array', () => {
    const originalSets = [...mockSets];
    groupSetsByWorkoutAndExercise(mockSets);
    
    // Input should be unchanged
    expect(mockSets).toEqual(originalSets);
  });
});