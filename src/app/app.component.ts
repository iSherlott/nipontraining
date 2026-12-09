import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLinkActive],
  template: `
    <header class="header">
      <div class="brand">
        <span class="logo">あA</span>
        <strong>Marugoto JP</strong>
        <small class="subtitle">Curso de Japonês</small>
      </div>
      <nav class="nav">
        <a routerLink="/intro" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Introdução</a>
        <a routerLink="/kana/hiragana" routerLinkActive="active">Hiragana</a>
        <a routerLink="/kana/katakana" routerLinkActive="active">Katakana</a>
      </nav>
    </header>

    <main class="content">
      <router-outlet />
    </main>

    <footer class="footer">
      <span>Baseado no método Marugoto. MVP para prática de leitura e iniciação.</span>
    </footer>
  `,
  styles: [`
    :host { display: block; min-height: 100vh; background: #0b1020; color: #e7ecf4; }
    .header {
      position: sticky; top: 0; z-index: 10;
      display: flex; justify-content: space-between; align-items: center;
      padding: 12px 16px; background: rgba(19, 25, 52, 0.9); backdrop-filter: blur(6px);
      border-bottom: 1px solid #1f2a4a;
    }
    .brand { display: flex; align-items: baseline; gap: 8px; }
    .logo {
      display: inline-flex; align-items: center; justify-content: center;
      width: 28px; height: 28px; border-radius: 6px; background: linear-gradient(135deg, #4f46e5, #06b6d4);
      font-weight: 700; color: #fff; margin-right: 6px;
    }
    .subtitle { opacity: 0.7; font-size: 12px; }
    .nav a {
      margin-left: 10px; padding: 8px 10px; border-radius: 8px; text-decoration: none;
      color: #cfe3ff; transition: background 0.2s ease, color 0.2s ease;
    }
    .nav a:hover { background: #1a2140; color: #fff; }
    .nav a.active { background: #2a376a; color: #fff; }
    .content { max-width: 960px; margin: 24px auto; padding: 0 16px; }
    .footer { padding: 20px 16px; text-align: center; opacity: 0.7; border-top: 1px solid #1f2a4a; }
  `]
})
export class AppComponent {}