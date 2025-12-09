import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScreeningFormPage } from './screening-form.page';

describe('ScreeningFormPage', () => {
  let component: ScreeningFormPage;
  let fixture: ComponentFixture<ScreeningFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ScreeningFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
