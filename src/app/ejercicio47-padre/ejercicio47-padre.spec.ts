import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejercicio47Padre } from './ejercicio47-padre';

describe('Ejercicio47Padre', () => {
  let component: Ejercicio47Padre;
  let fixture: ComponentFixture<Ejercicio47Padre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejercicio47Padre]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejercicio47Padre);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
