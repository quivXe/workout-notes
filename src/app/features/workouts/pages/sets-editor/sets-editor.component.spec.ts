import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetsEditorComponent } from './sets-editor.component';

describe('SetsEditorComponent', () => {
  let component: SetsEditorComponent;
  let fixture: ComponentFixture<SetsEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetsEditorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetsEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
