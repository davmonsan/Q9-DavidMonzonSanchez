import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejercicio45 } from './ejercicio45';

describe('Ejercicio45', () => {
  let component: Ejercicio45;
  let fixture: ComponentFixture<Ejercicio45>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejercicio45]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejercicio45);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
