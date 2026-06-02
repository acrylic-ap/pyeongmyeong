/**
 * 게임 레지스트리 — 모두 Clearity 앱 내 React Native 화면
 *
 * 원본 Next 프로젝트 (포팅·참고):
 * - crossword  → game/crossword/crossword  (API 서버 별도 실행)
 * - quiz       → game/korean-quiz           (Firestore 연동 예정, 현재 mock)
 * - baseball   → game/korean-baseball-game-app (부속, 포팅 예정)
 * - word-remind → game/word-remind          (부속, RN 완료)
 */

export type GameKind = 'core' | 'extra';

export type GameId = 'crossword' | 'quiz' | 'baseball' | 'word-remind';

export type GameDefinition = {
  id: GameId;
  title: string;
  description: string;
  kind: GameKind;
  sourcePath: string;
};

export const GAMES: Record<GameId, GameDefinition> = {
  crossword: {
    id: 'crossword',
    title: '십자말풀이',
    description: '칸 클릭 시 뜻, 가로·세로 토글.',
    kind: 'core',
    sourcePath: 'game/crossword/crossword',
  },
  quiz: {
    id: 'quiz',
    title: '퀴즈',
    description: '통합 맞춤법·단어, 태그 힌트·별표 복습.',
    kind: 'core',
    sourcePath: 'game/korean-quiz',
  },
  baseball: {
    id: 'baseball',
    title: '국어 야구',
    description: '단어·맞춤법 대전 부속 게임.',
    kind: 'extra',
    sourcePath: 'game/korean-baseball-game-app',
  },
  'word-remind': {
    id: 'word-remind',
    title: '단어 연상',
    description: '10초 안에 연관 단어 최대한 입력.',
    kind: 'extra',
    sourcePath: 'game/word-remind',
  },
};

export const CORE_GAMES = Object.values(GAMES).filter((g) => g.kind === 'core');
export const EXTRA_GAMES = Object.values(GAMES).filter((g) => g.kind === 'extra');
