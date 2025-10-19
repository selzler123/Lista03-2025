import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-produtos',
  imports: [],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css'
})
export class Produtos {
  produtos = ['Notebook', 'Celular', 'Fone de Ouvido'];

  constructor(private router: Router) {}

  verDetalhes() {
    this.router.navigate(['/produto']);
  }
}