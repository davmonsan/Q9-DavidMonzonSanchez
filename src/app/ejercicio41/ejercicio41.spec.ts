import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejercicio41 } from './ejercicio41';

describe('Ejercicio41', () => {
  let component: Ejercicio41;
  let fixture: ComponentFixture<Ejercicio41>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejercicio41]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejercicio41);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
