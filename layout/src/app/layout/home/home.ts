import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  requisicao = {
    tecnologia:'HTML',
    descricao: 'Estrutura da página',
  }
  requisicao2 = {
    tecnologia: 'CSS',
    descricao: 'Estilo da página',
  }
  requisicao3 = {
    tecnologia: 'JavaScript',
    descricao: 'Comportamento da página',
  }
}
