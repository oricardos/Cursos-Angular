import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {

  exibeHome: boolean = true;
  destruir(){
    this.exibeHome = false;
  }
}
