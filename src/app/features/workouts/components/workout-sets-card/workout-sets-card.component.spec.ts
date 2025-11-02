import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkoutSetsCardComponent } from './workout-sets-card.component';

describe('WorkoutSetsCardComponent', () => {
  let component: WorkoutSetsCardComponent;
  let fixture: ComponentFixture<WorkoutSetsCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkoutSetsCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkoutSetsCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
