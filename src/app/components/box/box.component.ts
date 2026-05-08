import { Component } from '@angular/core';

@Component({
  selector: 'app-box',
  templateUrl: './box.component.html',
  styleUrls: ['./box.component.scss']
})
export class BoxComponent {
  fondoNegro: string = 'black';
  bordeAmarillo: string = 'yellow';
  
  // Variables para el estado actual
  colorActualCaja: string = 'white'; 
  nombreActualColor: string = 'Blanco'; // Nombre inicial

  actualizarColor(objetoRecibido: any) {
    this.colorActualCaja = objetoRecibido.valor;
    this.nombreActualColor = objetoRecibido.nombre;
  }
}