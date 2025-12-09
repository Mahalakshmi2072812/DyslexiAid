import { ComponentFixture, TestBed } from '@angular/core/testing';

import { screeningPage } from './screening.page';

describe('screeningPage', () => {
  let component: screeningPage;
  let fixture: ComponentFixture<screeningPage>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(screeningPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
