import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, ParamMap, Router, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { DataService } from './data.service';
import { KanaItem, KanaType } from './models';

@Component({
  selector: 'app-kana-trainer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="trainer">
      <div class="head">
        <div class="tabs" role="tablist" aria-label="Selecionar modo">
          <button class="tab" role="tab" [attr.aria-selected]="type === 'hiragana'" [class.active]="type === 'hiragana'" (click)="go('hiragana')">Hiragana</button>
          <button class="tab" role="tab" [attr.aria-selected]="type === 'katakana'" [class.active]="type === 'katakana'" (click)="go('katakana')">Katakana</button>
        </div>
        <div class="stats" aria-label="Estatísticas">
          <span>Acertos: <strong>{{ correct }}</strong></span>
          <span>Total: <strong>{{ total }}</strong></span>
          <span>Streak: <strong>{{ streak }}</strong></span>
        </div>
      </div>

      <div class="card" *ngIf="current">
        <div class="kana" aria-live="polite">{{ current.char }}</div>
        <div class="options">
          <button
            class="opt"
            *ngFor="let o of options"
            [disabled]="locked"
            [class.right]="locked && o === current.romaji"
            [class.wrong]="locked && selected === o && o !== current.romaji"
            (click)="answer(o)"
          >
            {{ o }}
          </button>
        </div>
        <div class="feedback" [class.ok]="lastCorrect === true" [class.err]="lastCorrect === false" *ngIf="lastCorrect !== null">
          {{ lastCorrect ? 'Correto! 🎉' : 'Tente novamente! 💡' }}
        </div>
        <div class="actions">
          <button class="btn ghost" (click)="skip()">Pular</button>
          <button class="btn" (click)="next()">Próximo</button>
          <button class="btn warn" (click)="resetProgress()">Zerar progresso</button>
        </div>
      </div>

      <div class="loading" *ngIf="!current">Carregando...</div>
    </section>
  `,
  styles: [`
    .trainer { display: grid; gap: 16px; padding: 8px; }
    .head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
    .tabs { display: inline-flex; background: #111734; border: 1px solid #1f2a4a; border-radius: 12px; overflow: hidden; }
    .tab {
      padding: 10px 14px; cursor: pointer; text-decoration: none; color: #cfe3ff; border-right: 1px solid #1f2a4a;
      user-select: none; background: transparent; border: none; font-weight: 600;
      min-width: 120px;
      touch-action: manipulation;
    }
    .tab:last-child { border-right: none; }
    .tab.active { background: #2a376a; color: #fff; }
    .stats { display: inline-flex; gap: clamp(8px, 2.5vw, 12px); opacity: 0.9; flex-wrap: wrap; }
    .card {
      background: #0f1630; border: 1px solid #1f2a4a; border-radius: 16px; padding: clamp(14px, 3vw, 20px);
      box-shadow: 0 8px 28px rgba(0,0,0,0.25);
    }
    .kana { font-size: clamp(44px, 12vw, 96px); text-align: center; margin: 8px 0 16px; font-weight: 800; letter-spacing: 2px; line-height: 1; }
    .options { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
    @media (max-width: 900px) { .options { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (max-width: 560px) { .options { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .opt {
      padding: clamp(10px, 3vw, 14px); border-radius: 10px; border: 1px solid #2b385f; background: #101a3a; color: #e7ecf4;
      cursor: pointer; font-weight: 700; letter-spacing: 0.5px; min-height: 44px;
      transition: transform .05s ease, background .2s ease, border-color .2s ease;
      -webkit-tap-highlight-color: transparent;
      touch-action: manipulation;
    }
    .opt:active { transform: translateY(1px); }
    .opt.right { border-color: #22c55e; background: rgba(34,197,94,0.15); }
    .opt.wrong { border-color: #ef4444; background: rgba(239,68,68,0.15); }
    .feedback { margin-top: 8px; font-weight: 700; }
    .feedback.ok { color: #22c55e; }
    .feedback.err { color: #ef4444; }
    .actions { display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; margin-top: 10px; }
    .btn {
      padding: 10px 14px; border-radius: 10px; border: 1px solid #2b385f; color: #e7ecf4; background: #233062;
      cursor: pointer; font-weight: 600; min-height: 42px; touch-action: manipulation;
    }
    .btn:hover { background: #2a376a; }
    .btn.ghost { background: transparent; }
    .btn.warn { background: #7c2d12; border-color: #b45309; }
    .loading { opacity: 0.8; }
  `]
})
export class KanaTrainerComponent implements OnInit, OnDestroy {
  type: KanaType = 'hiragana';
  set: KanaItem[] = [];
  current: KanaItem | null = null;
  options: string[] = [];

  correct = 0;
  total = 0;
  streak = 0;

  locked = false;
  selected: string | null = null;
  lastCorrect: boolean | null = null;

  private sub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private data: DataService
  ) {}

  ngOnInit(): void {
    this.sub = this.route.paramMap.subscribe((pm: ParamMap) => {
      const t = (pm.get('type') as KanaType) || 'hiragana';
      this.type = (t === 'katakana') ? 'katakana' : 'hiragana';
      this.loadSet();
      this.loadProgress();
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  go(t: KanaType): void {
    this.router.navigate(['/kana', t]);
  }

  private loadSet(): void {
    this.current = null;
    this.options = [];
    this.data.getKanaSet(this.type).subscribe(items => {
      this.set = items;
      this.next();
    });
  }

  private loadProgress(): void {
    this.data.getProgress(this.scope()).subscribe(p => {
      this.correct = p.correct;
      this.total = p.total;
      this.streak = p.streak;
    });
  }

  private scope(): string {
    return `kana_${this.type}`;
  }

  next(): void {
    if (!this.set.length) return;
    this.locked = false;
    this.selected = null;
    this.lastCorrect = null;
    this.current = this.set[Math.floor(Math.random() * this.set.length)];
    this.options = this.data.getChoiceOptions(this.set, this.current, 4);
  }

  skip(): void {
    this.lastCorrect = null;
    this.selected = null;
    this.locked = false;
    this.next();
  }

  answer(choice: string): void {
    if (!this.current || this.locked) return;
    this.selected = choice;
    const ok = choice === this.current.romaji;
    this.lastCorrect = ok;
    this.total += 1;
    if (ok) { this.correct += 1; this.streak += 1; } else { this.streak = 0; }
    this.locked = true;

    this.data.updateProgress(this.scope(), ok);

    // Avança automaticamente após breve pausa (não depende de APIs do navegador)
    setTimeout(() => this.next(), 800);
  }

  resetProgress(): void {
    this.data.resetProgress(this.scope());
    this.correct = 0;
    this.total = 0;
    this.streak = 0;
  }
}