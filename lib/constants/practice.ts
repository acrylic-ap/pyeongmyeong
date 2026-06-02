import { CORE_GAMES, type GameId } from '@/lib/constants/games';

export const INTEGRATED_QUIZ_LABEL = '국어 통합';

/** 학습 · 연습 허브 — 십자말, 퀴즈 (React Native) */
export const PRACTICE_GAMES = CORE_GAMES.map((game) => ({
  id: game.id,
  title: game.title,
  description: game.description,
  href: practiceRoute(game.id as 'crossword' | 'quiz'),
}));

export function practiceRoute(id: GameId): string {
  if (id === 'crossword') return '/(main)/practice/crossword';
  if (id === 'quiz') return '/(main)/practice/quiz';
  return '/(main)/practice';
}

export function extraGameRoute(id: GameId): string {
  return `/(main)/extras/${id}`;
}

export const EXAM_MODES = [
  {
    id: 'exam',
    title: '시험 형식',
    description: '통합 국어 — 정답만 채점, 입력형 전문가 검수.',
    href: '/(main)/practice/exam',
  },
] as const;
