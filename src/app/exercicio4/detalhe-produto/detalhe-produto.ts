import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-detalhe-produto',
  imports: [],
  templateUrl: './detalhe-produto.html',
  styleUrl: './detalhe-produto.css'
})
export class DetalheProduto {


  
  constructor(private router : Router){}

  voltar() {
    this.router.navigate(['./home']);
  }
}
