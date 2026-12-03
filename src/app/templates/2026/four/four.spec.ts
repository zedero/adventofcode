import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Four } from './four';

describe('One', () => {
  let component: Four;
  let fixture: ComponentFixture<Four>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Four],
    }).compileComponents();

    fixture = TestBed.createComponent(Four);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
