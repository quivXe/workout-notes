import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, ComponentRef, ElementRef, Signal, ViewChild, computed, input, model, output, signal } from '@angular/core';
import { addDays, isEqual, isSameDay, setWeek, startOfWeek } from 'date-fns';
import KeenSlider, { KeenSliderInstance } from 'keen-slider';

@Component({
  selector: 'app-week-slider',
  imports: [DatePipe],
  templateUrl: './week-slider.component.html',
  styleUrls: [
    '../../../../../../node_modules/keen-slider/keen-slider.min.css',
    './week-slider.component.css'
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WeekSliderComponent {
  @ViewChild('sliderRef') private readonly sliderRef!: ElementRef<HTMLElement>;
  slider?: KeenSliderInstance;

  selectedDate = model(new Date());
  selectedChange = output<Date>(); // TODO: remove?
  
  protected readonly prevWeek = signal<Date[]>([]);
  protected readonly currWeek = signal<Date[]>([]);
  protected readonly nextWeek = signal<Date[]>([]);

  private readonly centerIdx = 1;

  constructor() {
    this.initWeeks(); 
  }

  ngAfterViewInit() {
    this.slider = new KeenSlider(this.sliderRef.nativeElement, {
      loop: true,
      mode: 'snap',
      slides: { perView: 1, spacing: 0 },
      initial: 1,
      slideChanged: s => this.updateWeeksAfterSlide(s),
    })
  }
  ngOnDestroy() {
    if (this.slider) this.slider.destroy();
  }

  // selectDayAndUpdateSlider(date: Date) {
  //   // this.selectDayIndex(index);
  // }

  protected selectDay(day: Date) {
    this.selectedDate.set(day);
    this.selectedChange.emit(day);
  }

  protected isSelected(day: Date): boolean {
    return isSameDay(day, this.selectedDate());
  }

  private initWeeks() {
    const currentStartOfWeek = startOfWeek(this.selectedDate(), { weekStartsOn: 1 });
    this.setWeeksByCurrentStartOfWeek(currentStartOfWeek);
  }

  private setWeeksByCurrentStartOfWeek(startOfWeek: Date) {
    this.prevWeek.set(this.makeWeek( addDays(startOfWeek, -7) ));
    this.currWeek.set(this.makeWeek( startOfWeek ));
    this.nextWeek.set(this.makeWeek( addDays(startOfWeek, 7) ));
  }
  private makeWeek(start: Date): Date[] {
    return Array.from({length: 7}, (_, i) => addDays(start, i));
  }

  private updateWeeksAfterSlide(slider: KeenSliderInstance) {
    const newIdx = slider.track.details.rel;

    if (newIdx > this.centerIdx) {
      this.shiftWeeksForward();
    }
    else if (newIdx < this.centerIdx) {
      this.shiftWeeksBackward();
    }
    slider.moveToIdx(this.centerIdx, false, { duration: 0 });
  }

  private shiftWeeksForward() {
    const newNextWeekStart = addDays(this.nextWeek()[0], 7);
    this.prevWeek.set(this.currWeek());
    this.currWeek.set(this.nextWeek());
    this.nextWeek.set(this.makeWeek(newNextWeekStart));
  }

  private shiftWeeksBackward() {
    const newPrevWeekStart = addDays(this.prevWeek()[0], -7);
    this.nextWeek.set(this.currWeek());
    this.currWeek.set(this.prevWeek());
    this.prevWeek.set(this.makeWeek(newPrevWeekStart));
  }

}
