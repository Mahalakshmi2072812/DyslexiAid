import { ComponentFixture, TestBed } from '@angular/core/testing';

import { resultsPage } from './results.page';

describe('resultsPage', () => {
  let component: resultsPage;
  let fixture: ComponentFixture<resultsPage>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(resultsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
