import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Five } from './five';

describe('One', () => {
  let component: Five;
  let fixture: ComponentFixture<Five>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Five],
    }).compileComponents();

    fixture = TestBed.createComponent(Five);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
