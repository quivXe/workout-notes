import { ExerciseListComponent } from './exercise-list.component';
import { render, screen } from '@testing-library/angular';

describe('ExerciseListComponent', () => {
  it('should create list', async () => {
    const { fixture } = await render(ExerciseListComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
