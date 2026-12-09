import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { IntroTopic, KanaItem, KanaType, Progress } from './models';

@Injectable({ providedIn: 'root' })
export class DataService {
  private storageKey = 'jp_course_progress_v1';
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  // Subconjuntos iniciais (expansível). Mantemos enxuto para MVP.
  private readonly hiragana: KanaItem[] = [
    { char: 'あ', romaji: 'a' }, { char: 'い', romaji: 'i' }, { char: 'う', romaji: 'u' },
    { char: 'え', romaji: 'e' }, { char: 'お', romaji: 'o' },
    { char: 'か', romaji: 'ka' }, { char: 'き', romaji: 'ki' }, { char: 'く', romaji: 'ku' },
    { char: 'け', romaji: 'ke' }, { char: 'こ', romaji: 'ko' },
    { char: 'さ', romaji: 'sa' }, { char: 'し', romaji: 'shi' }, { char: 'す', romaji: 'su' },
    { char: 'せ', romaji: 'se' }, { char: 'そ', romaji: 'so' }
  ];

  private readonly katakana: KanaItem[] = [
    { char: 'ア', romaji: 'a' }, { char: 'イ', romaji: 'i' }, { char: 'ウ', romaji: 'u' },
    { char: 'エ', romaji: 'e' }, { char: 'オ', romaji: 'o' },
    { char: 'カ', romaji: 'ka' }, { char: 'キ', romaji: 'ki' }, { char: 'ク', romaji: 'ku' },
    { char: 'ケ', romaji: 'ke' }, { char: 'コ', romaji: 'ko' },
    { char: 'サ', romaji: 'sa' }, { char: 'シ', romaji: 'shi' }, { char: 'ス', romaji: 'su' },
    { char: 'セ', romaji: 'se' }, { char: 'ソ', romaji: 'so' }
  ];

  getIntroTopics(): Observable<IntroTopic[]> {
    const topics: IntroTopic[] = [
      {
        title: 'Bem-vindo(a) ao Marugoto',
        points: [
          'Marugoto é um curso de japonês focado em comunicação prática.',
          'Os níveis seguem a escala A1, A2, B1... (CEFR).',
          'Neste app, você tem uma trilha inicial para começar do zero.'
        ],
      },
      {
        title: 'Como começar',
        points: [
          'Aprenda Hiragana e Katakana: como “alfabetos” fonéticos do japonês.',
          'Pratique diariamente exercícios curtos e variados.',
          'Use repetição espaçada e revise os erros com foco.'
        ],
      },
      {
        title: 'Sistema de escrita',
        points: [
          'Hiragana: usado em palavras nativas e partículas.',
          'Katakana: usado para palavras estrangeiras, onomatopeias e ênfase.',
          'Kanji: caracteres de origem chinesa (níveis seguintes).'
        ],
      },
      {
        title: 'Dica de estudo',
        points: [
          'Falar em voz alta ajuda a fixar pronúncia e ritmo.',
          'Associe sons a imagens/emoções para lembrar melhor.',
          'Aprenda em blocos (a-i-u-e-o, depois k-... s-...).'
        ],
      },
    ];
    return of(topics).pipe(delay(200));
  }

  getKanaSet(type: KanaType): Observable<KanaItem[]> {
    const set = type === 'hiragana' ? this.hiragana : this.katakana;
    return of(set).pipe(delay(200));
  }

  getProgress(scope: string): Observable<Progress> {
    const all = this.readAllProgress();
    const p = all[scope] ?? { correct: 0, total: 0, streak: 0, lastUpdated: Date.now() };
    return of(p).pipe(delay(120));
  }

  updateProgress(scope: string, didCorrect: boolean): void {
    // SSR-safe: não grava progresso no lado do servidor
    if (!this.isBrowser) return;
    const all = this.readAllProgress();
    const prev = all[scope] ?? { correct: 0, total: 0, streak: 0, lastUpdated: Date.now() };
    const total = prev.total + 1;
    const correct = prev.correct + (didCorrect ? 1 : 0);
    const streak = didCorrect ? prev.streak + 1 : 0;
    all[scope] = { correct, total, streak, lastUpdated: Date.now() };
    this.writeAllProgress(all);
  }

  resetProgress(scope: string): void {
    if (!this.isBrowser) return;
    const all = this.readAllProgress();
    delete all[scope];
    this.writeAllProgress(all);
  }

  getChoiceOptions(all: KanaItem[], correct: KanaItem, count = 4): string[] {
    // Gera opções de múltipla escolha (romaji): 1 correta + (count-1) distratores
    const pool = all.filter(k => k.romaji !== correct.romaji).map(k => k.romaji);
    this.shuffleInPlace(pool);
    const distractors = pool.slice(0, Math.max(0, count - 1));
    const options = [correct.romaji, ...distractors];
    return this.shuffle(options);
  }

  private readAllProgress(): Record<string, Progress> {
    if (!this.isBrowser) return {};
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  private writeAllProgress(map: Record<string, Progress>): void {
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(map));
    } catch {
      // ignore quota errors
    }
  }

  private shuffleInPlace<T>(arr: T[]): void {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  private shuffle<T>(arr: T[]): T[] {
    const copy = [...arr];
    this.shuffleInPlace(copy);
    return copy;
  }
}