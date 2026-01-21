import { Component, DoCheck, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnDestroy, DoCheck {
  ngOnDestroy(): void {
    console.log('componente home destruido')
  }

  ngDoCheck(): void {
    console.log('uma mudança foi feita')
  }

    num: number = 0;

  remover(){
    if(this.num === 0) return;
    this.num--;
  }

  adicionar(){
    this.num++
  }
}
