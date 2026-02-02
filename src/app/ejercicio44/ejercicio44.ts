import { Component } from '@angular/core';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-ejercicio44',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './ejercicio44.html',
  styleUrl: './ejercicio44.css'
})
export class Ejercicio44 {

  nombre = new FormControl('', Validators.required);

  enviar() {
    console.log('Nombre enviado:', this.nombre.value);
  }

}
