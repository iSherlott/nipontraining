import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { DataService } from './data.service';
import { IntroTopic } from './models';

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="hero">
      <h1>Comece do zero no japonês</h1>
      <p class="lead">
        Trilha inspirada no livro Marugoto. Dê seus primeiros passos com Hiragana e Katakana, com exercícios curtos e objetivos.
      </p>
      <div class="cta">
        <a class="btn primary" routerLink="/kana/hiragana">Praticar Hiragana</a>
        <a class="btn secondary" routerLink="/kana/katakana">Praticar Katakana</a>
      </div>
    </section>

    <section class="topics" *ngIf="topics$ | async as topics; else loading">
      <h2>Introdução</h2>
      <div class="cards">
        <article class="card" *ngFor="let t of topics">
          <h3>{{ t.title }}</h3>
          <ul>
            <li *ngFor="let p of t.points">• {{ p }}</li>
          </ul>
        </article>
      </div>
    </section>

    <ng-template #loading>
      <div class="loading">Carregando conteúdo...</div>
    </ng-template>
  `,
  styles: [`
    .hero {
      text-align: center; padding: 32px 16px; border-radius: 16px;
      background: linear-gradient(180deg, rgba(79,70,229,0.15), rgba(6,182,212,0.06));
      border: 1px solid #1f2a4a; margin-bottom: 24px;
    }
    .lead { opacity: 0.9; max-width: 800px; margin: 8px auto 16px; }
    .cta { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    .btn {
      padding: 10px 14px; border-radius: 10px; text-decoration: none; font-weight: 600; display: inline-block;
      border: 1px solid #2b385f; color: #e7ecf4; transition: transform 0.05s ease, background 0.2s ease;
    }
    .btn:hover { transform: translateY(-1px); }
    .btn.primary { background: #3b82f6; border-color: #3b82f6; }
    .btn.secondary { background: #0ea5e9; border-color: #0ea5e9; }
    .topics h2 { margin: 16px 0; }
    .cards {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px;
    }
    .card {
      background: #111734; border: 1px solid #1f2a4a; border-radius: 12px; padding: 16px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    }
    .card h3 { margin-top: 0; }
    .loading { opacity: 0.8; }
  `]
})
export class IntroComponent {
  topics$: Observable<IntroTopic[]>;
  constructor(private data: DataService) {
    this.topics$ = this.data.getIntroTopics();
  }
}