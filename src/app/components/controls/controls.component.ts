import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-controls',
  templateUrl: './controls.component.html',
  styleUrls: ['./controls.component.scss']
})
export class ControlsComponent {

  misColores = [
    { nombre: 'Rojo', valor: '#e74c3c' },
    { nombre: 'Azul', valor: '#3498db' },
    { nombre: 'Verde', valor: '#2ecc71' },
    { nombre: 'Púrpura', valor: '#9b59b6' }
  ];

  
  
@Output() alCambiarColor = new EventEmitter<any>();

presionarBoton(colorObjeto: any) {
  
  this.alCambiarColor.emit(colorObjeto);
}
}