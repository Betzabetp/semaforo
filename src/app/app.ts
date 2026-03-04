import { Component} from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  //styleUrl: './app.css'
})
export class App {
colorActivo: string = 'rojo'; // Estado inicial

  cambiarColor(nuevoColor: string) {
    this.colorActivo = nuevoColor;
  }
}
