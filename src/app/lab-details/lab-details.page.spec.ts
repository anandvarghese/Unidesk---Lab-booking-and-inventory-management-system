import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LabDetailsPage } from './lab-details.page';

describe('LabDetailsPage', () => {
  let component: LabDetailsPage;
  let fixture: ComponentFixture<LabDetailsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LabDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
