import { Routes } from '@angular/router';
import { Home } from './home/home';
import { HomeComponent } from './exercicio1/home-component/home-component';
import { SobreComponent } from './exercicio1/sobre-component/sobre-component';
import { ContatoComponent } from './exercicio1/contato-component/contato-component';
import { Detalheimagemcomponent } from './exercicio2/detalheimagemcomponent/detalheimagemcomponent';
import { Galeriacomponent } from './exercicio2/galeriacomponent/galeriacomponent';
import { Exercicio1 } from './exercicio1/exercicio1';
import { Login } from './exercicio3/login/login';
import { Dashboard } from './exercicio3/dashboard/dashboard';
import { Produtos } from './exercicio4/produtos/produtos';
import { DetalheProduto } from './exercicio4/detalhe-produto/detalhe-produto';

export const routes: Routes = [
  { path: 'homecomponent', component: HomeComponent },
  { path: 'sobrecomponent', component: SobreComponent },
  { path: 'contatocomponent', component: ContatoComponent },
  { path: 'home', component: Home },
  { path: 'exercicio1', component: Exercicio1 },
  { path: 'detalheimagemcomponent', component: Detalheimagemcomponent },
  { path: 'galeriacomponent', component: Galeriacomponent},
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard },
  { path: 'produtos', component: Produtos },
  { path: 'produto', component: DetalheProduto },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];
