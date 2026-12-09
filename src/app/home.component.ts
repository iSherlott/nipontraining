import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="hero">
      <div class="hero-inner">
        <h1 class="title">Marugoto JP</h1>
        <p class="subtitle">
          Sistema de curso de japonês inspirado no Marugoto.<br />
          Comece pela base e evolua com prática diária.
        </p>
        <div class="cta">
          <a class="btn primary" routerLink="/intro">Introdução</a>
          <a class="btn" routerLink="/kana/hiragana">Praticar Hiragana</a>
          <a class="btn" routerLink="/kana/katakana">Praticar Katakana</a>
        </div>
      </div>
    </section>

    <section class="features">
      <div class="cards">
        <article class="card">
          <h3>Aprenda os Kana</h3>
          <p>Treinos curtos, feedback imediato e repetição espaçada.</p>
          <a class="link" routerLink="/kana/hiragana">Começar</a>
        </article>
        <article class="card">
          <h3>Trilha Marugoto</h3>
          <p>Conteúdo organizado em lições Katsudoo/Rikai (A1+).</p>
          <a class="link" routerLink="/intro">Ver introdução</a>
        </article>
        <article class="card">
          <h3>Mobile-first</h3>
          <p>Interface responsiva com botões tocáveis e tipografia fluida.</p>
          <span class="link disabled">Em evolução</span>
        </article>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; color: #e7ecf4; }
    .hero {
      padding: clamp(24px, 6vw, 48px) 16px;
      background: radial-gradient(1200px 600px at 10% 10%, rgba(79,70,229,0.25), transparent 60%),
                  radial-gradient(800px 400px at 90% 0%, rgba(6,182,212,0.18), transparent 55%),
                  #0b1020;
      border-bottom: 1px solid #1f2a4a;
    }
    .hero-inner { max-width: 960px; margin: 0 auto; text-align: center; }
    .title { font-size: clamp(28px, 6.5vw, 48px); margin: 0 0 8px; }
    .subtitle { font-size: clamp(14px, 3.8vw, 18px); opacity: 0.9; margin: 0 auto 16px; max-width: 740px; }
    .cta { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
    .btn {
      padding: 12px 16px; border-radius: 10px; border: 1px solid #2b385f; background: #101a3a; color: #e7ecf4;
      text-decoration: none; font-weight: 700; letter-spacing: 0.3px; min-width: 140px; text-align: center;
      touch-action: manipulation;
    }
    .btn.primary { background: #3b82f6; border-color: #3b82f6; }
    .btn:active { transform: translateY(1px); }
    .features { padding: 16px; }
    .cards { max-width: 960px; margin: 0 auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    @media (max-width: 900px) { .cards { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 560px) { .cards { grid-template-columns: 1fr; } }
    .card { background: #0f1630; border: 1px solid #1f2a4a; border-radius: 14px; padding: 16px; }
    .card h3 { margin: 0 0 6px; font-size: clamp(18px, 4.5vw, 22px); }
    .card p { margin: 0 0 12px; opacity: 0.9; font-size: clamp(13px, 3.8vw, 16px); }
    .link {
      display: inline-block; color: #cfe3ff; border: 1px solid #2b385f; border-radius: 8px; padding: 8px 12px;
      text-decoration: none; background: #101a3a; font-weight: 600;
    }
    .link:hover { background: #17214b; }
    .disabled { opacity: 0.6; cursor: not-allowed; }
  `]
})
export class HomeComponent {}