import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejercicio43 } from './ejercicio43';

describe('Ejercicio43', () => {
  let component: Ejercicio43;
  let fixture: ComponentFixture<Ejercicio43>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejercicio43]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejercicio43);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
