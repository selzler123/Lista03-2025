import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-detalheimagemcomponent',
  imports: [],
  templateUrl: './detalheimagemcomponent.html',
  styleUrl: './detalheimagemcomponent.css'
})
export class Detalheimagemcomponent {

  constructor(private router : Router){}

  irParaFotos(){
    this.router.navigate(['./galeriacomponent'])
  }

  voltar() {
    this.router.navigate(['./home']);
  }
}
