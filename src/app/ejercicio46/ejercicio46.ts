import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

/* Validador personalizado para fechas */
function fechasValidas(control: AbstractControl): ValidationErrors | null {
  const inicio = control.get('fechaInicio')?.value;
  const fin = control.get('fechaFin')?.value;

  if (!inicio || !fin) {
    return null;
  }

  return inicio <= fin ? null : { fechasInvalidas: true };
}

@Component({
  selector: 'app-ejercicio46',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ejercicio46.html',
  styleUrl: './ejercicio46.css',
})
export class Ejercicio46 {

  tareaForm = new FormGroup(
    {
      nombre: new FormControl('', Validators.required),
      fechaInicio: new FormControl('', Validators.required),
      fechaFin: new FormControl('', Validators.required),
      prioridad: new FormControl('', Validators.required),
      estado: new FormControl('', Validators.required),
      descripcion: new FormControl('', Validators.required),
    },
    { validators: fechasValidas }
  );

  crearTarea() {
    if (this.tareaForm.valid) {
      const ok = confirm('La tarea se ha guardado correctamente');

      if (ok) {
        this.tareaForm.reset();
      }
    }
  }

  limpiar() {
    this.tareaForm.reset();
  }
}
