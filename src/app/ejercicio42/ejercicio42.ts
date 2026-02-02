import { Component } from '@angular/core';

@Component({
  selector: 'app-ejercicio42',
  standalone: true,
  templateUrl: './ejercicio42.html',
  styleUrl: './ejercicio42.css'
})
export class Ejercicio42 {

  contador: number = 0;

  sumar() {
    this.contador++;
  }

  restar() {
    this.contador--;
  }

}
