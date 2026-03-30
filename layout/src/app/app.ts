import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Home } from './layout/home/home';
import { Footer } from './layout/footer/footer';
import { Mogador } from './pages/mogador/mogador';
import { Farmador } from './pages/farmador/farmador';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,Header,Home,Footer, Mogador,Farmador, RouterLink
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = signal('meu-app');
}