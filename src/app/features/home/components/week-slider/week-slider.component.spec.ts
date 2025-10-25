import { WeekSliderComponent } from './week-slider.component';
import { render, screen } from '@testing-library/angular';
import { fireEvent, waitFor } from '@testing-library/dom';

describe('WeekSliderComponent', () => {
  it('should create slider', async () => {
    const { fixture } = await render(WeekSliderComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render slider based on initial date', async () => {
    const initialDate = new Date(2025, 9, 24);
    await render(WeekSliderComponent, { inputs: { selectedDate: initialDate } });

    // every day in a week
    for (let day=20; day<28; day++) {
      expect(screen.findByText(day.toString())).toBeDefined();
    }

    const selectedDay = await screen.findByText('24');
    expect(selectedDay.classList.contains('bg-primary'));
  });

  
  it('selected day should have bg-primary class and change on click', async () => {
    const initialDate = new Date(2025, 9, 24);

    await render(WeekSliderComponent, { inputs: { selectedDate: initialDate } });

    const selectedDay = (await screen.findByText('24')).parentElement!;
    expect(selectedDay.classList.contains('bg-primary')).toBeTrue();

    const differentDay = (await screen.findByText('23')).parentElement!;
    fireEvent.click(differentDay);
    expect(differentDay.classList.contains('bg-primary')).toBeTrue();
    expect(selectedDay.classList.contains('bg-primary')).not.toBeTrue();
  });

  // TODO: add buttons for pc versions that slides left and right so you can test sliding easier.


});
