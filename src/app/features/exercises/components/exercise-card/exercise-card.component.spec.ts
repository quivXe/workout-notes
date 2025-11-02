import { MOCK_EXERCISES } from '@mocks/exercises.mock';
import { ExerciseCardComponent } from './exercise-card.component';
import { render, screen } from '@testing-library/angular';
import { Exercise } from '@features/exercises/models/exercise.model';

function renderCard(exercise: Exercise) {
  return render(ExerciseCardComponent, {
      inputs: { exercise }
    });
}

describe('ExerciseCardComponent', () => {
  it('should create card', async () => {
    const { fixture } = await renderCard(MOCK_EXERCISES[0]);

    expect(fixture.componentInstance).toBeTruthy();
  });
  it('should render exercise info', async () => {
    const ex = MOCK_EXERCISES[0];
    await renderCard(ex);

    expect(screen.findByText(ex.name)).toBeDefined();
    expect(screen.findByText(ex.measurementType)).toBeDefined();
    
    for (const group of ex.muscleGroups) {
      expect(screen.findByText(group)).toBeDefined();
    }
  })
});
