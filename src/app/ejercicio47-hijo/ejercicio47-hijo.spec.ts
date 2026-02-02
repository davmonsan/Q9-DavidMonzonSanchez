import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejercicio47Hijo } from './ejercicio47-hijo';

describe('Ejercicio47Hijo', () => {
  let component: Ejercicio47Hijo;
  let fixture: ComponentFixture<Ejercicio47Hijo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejercicio47Hijo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejercicio47Hijo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
