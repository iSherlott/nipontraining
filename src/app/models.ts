export type KanaType = 'hiragana' | 'katakana';

export interface KanaItem {
  char: string;   // Ex.: 'あ'
  romaji: string; // Ex.: 'a'
}

export interface Progress {
  correct: number;
  total: number;
  streak: number;
  lastUpdated: number; // epoch ms
}

export interface IntroTopic {
  title: string;
  points: string[];
}