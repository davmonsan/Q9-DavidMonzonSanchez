import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejercicio44 } from './ejercicio44';

describe('Ejercicio44', () => {
  let component: Ejercicio44;
  let fixture: ComponentFixture<Ejercicio44>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejercicio44]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejercicio44);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
