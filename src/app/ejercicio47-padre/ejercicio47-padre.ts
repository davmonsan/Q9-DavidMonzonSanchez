import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ejercicio47Hijo } from '../ejercicio47-hijo/ejercicio47-hijo';


interface Libro {
  titulo: string;
  autor: string;
  anio: number;
  editorial: string;
  paginas: number;
  descripcion: string;
}

@Component({
  selector: 'app-ejercicio47-padre',
  standalone: true,
  imports: [CommonModule, Ejercicio47Hijo],
  templateUrl: './ejercicio47-padre.html',
  styleUrl: './ejercicio47-padre.css'
})
export class Ejercicio47Padre {

  libros: Libro[] = [
    {
      titulo: 'El Quijote',
      autor: 'Miguel de Cervantes',
      anio: 1605,
      editorial: 'Francisco de Robles',
      paginas: 863,
      descripcion: 'Una de las obras más importantes de la literatura española.'
    },
    {
      titulo: 'Cien años de soledad',
      autor: 'Gabriel García Márquez',
      anio: 1967,
      editorial: 'Sudamericana',
      paginas: 471,
      descripcion: 'La historia de la familia Buendía en Macondo.'
    },
    {
      titulo: '1984',
      autor: 'George Orwell',
      anio: 1949,
      editorial: 'Secker & Warburg',
      paginas: 328,
      descripcion: 'Una distopía sobre vigilancia y control.'
    }
  ];

  libroSeleccionado: any = null;

  seleccionarLibro(libro: any) {
    this.libroSeleccionado = libro;
  }

  cerrarModal() {
  this.libroSeleccionado = null;
}


}

