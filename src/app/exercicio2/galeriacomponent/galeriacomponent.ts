import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-galeriacomponent',
  imports: [],
  templateUrl: './galeriacomponent.html',
  styleUrl: './galeriacomponent.css'
})
export class Galeriacomponent {

  constructor(private router: Router) {}
  
  irParaDetalhe(){
    this.router.navigate(['./detalheimagemcomponent'])
  }
  
  voltar() {
    this.router.navigate(['./home']);
  }
}

