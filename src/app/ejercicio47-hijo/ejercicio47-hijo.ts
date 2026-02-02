import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ejercicio47-hijo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ejercicio47-hijo.html',
  styleUrl: './ejercicio47-hijo.css'
})
export class Ejercicio47Hijo {

  @Input() libro: any;

  @Output() cerrar = new EventEmitter<void>();

  cerrarModal() {
    this.cerrar.emit();
  }
}
