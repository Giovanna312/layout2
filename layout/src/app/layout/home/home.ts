import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  requisicao = [
    {
      tecnologia: 'HTML',
      descricao: 'HTML (HyperText Markup Language) é a linguagem usada para criar a estrutura de páginas da internet. Ele organiza o conteúdo com elementos como títulos, parágrafos, imagens e links, dizendo ao navegador o que cada parte da página é e como deve ser exibida.',
    },
    {
      tecnologia: 'CSS',
      descricao: 'CSS (Cascading Style Sheets) é a linguagem usada para definir o estilo e a apresentação de páginas da internet. Ele controla a aparência dos elementos HTML, como cores, fontes, espaçamento e layout.',
    },
    {
      tecnologia: 'JavaScript',
      descricao: 'JavaScript é a linguagem de programação usada para adicionar interatividade e comportamento dinâmico às páginas da internet.',
    }
  ];

}