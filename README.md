# Clearity (pyeongmyeong)

국어 퀴즈·학습·경쟁전 — **React Native (Expo)** + **NativeWind (Tailwind CSS)**.

## 디자인 시스템

| 토큰 | 값 | 용도 |
|------|-----|------|
| `clearity-pink` | `#E91E63` | 버튼·강조·활성 탭 |
| `clearity-bg` | `#F2F2F2` | 화면 배경 |
| `clearity-border` | `#D9D9D9` | 테두리 |
| `clearity-text` | `#333333` | 본문 |
| `clearity-tag` | `#FFD54F` | 분류 태그 |

- **폰트:** Cafe24 Oneprettynight (`assets/fonts/Cafe24Oneprettynight.ttf`)
- **로고:** `assets/images/clearity-logo.png`

## 실행

```bash
npm install
npx expo start -c
```

캐시 초기화(`-c`)는 NativeWind 적용 후 첫 실행 시 권장합니다.

## 네비게이션 (와이어프레임)

**하단 탭:** 홈 · 순위 · 프로필 · 설정

| 탭 | 역할 |
|----|------|
| 홈 | 레벨·학습·대전·교육 진입 |
| 순위 | 주간/월간/전체 리더보드 |
| 프로필 | 실적·그래프·실적 감추기·리포트 |
| 설정 | 음량·계정 삭제(`삭제하겠습니다`) |

## 로직 메모

- **단어·맞춤법 통합** — `INTEGRATED_QUIZ_LABEL`, `types/quiz.ts`의 `IntegratedContentType`
- **연습 게임** — `lib/constants/practice.ts`에 목록; UI는 **시연 페이지 연동 예정** (`DemoBanner`)

## 구조

```
app/
├── index.tsx              # 스플래시형 랜딩
├── (auth)/
└── (main)/
    ├── (tabs)/            # 홈·순위·프로필·설정
    ├── practice/          # 학습·연습·시험
    ├── contest/
    ├── education/
    └── profile/           # 리포트·분석·대전 상세
components/ui/             # Button, Card, Screen (Tailwind)
lib/theme/design.ts
tailwind.config.js
global.css
```

## 게임 (React Native 포팅)

| 구분 | 원본 경로 | RN 위치 | 상태 |
|------|-----------|---------|------|
| 십자말 | `game/crossword/crossword` | `games/crossword/` | RN UI + API 서버 필요 |
| 퀴즈 | `game/korean-quiz` | `games/quiz/` | RN (mock, Firestore 예정) |
| 부속 · 단어 연상 | `game/word-remind` | `games/word-remind/` | RN 완료 |
| 부속 · 야구 | `game/korean-baseball-game-app` | `games/baseball/` | 포팅 예정 |

- **연습 허브**: 십자말, 퀴즈
- **부속 게임** (`/(main)/extras`): 야구, 단어 연상 — 버튼만 분리, 구현은 RN

십자말 API만 별도 실행:

```bash
cd c:\deskt\Development\webproject\game\crossword\crossword
npm run dev
```
