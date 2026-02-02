import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejercicio46 } from './ejercicio46';

describe('Ejercicio46', () => {
  let component: Ejercicio46;
  let fixture: ComponentFixture<Ejercicio46>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejercicio46]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejercicio46);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
