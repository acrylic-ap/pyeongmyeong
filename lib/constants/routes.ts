export const ROUTES = {
  home: '/',
  auth: {
    login: '/(auth)/login',
    register: '/(auth)/register',
  },
  main: {
    /** 하단 탭 */
    homeTab: '/(main)/(tabs)',
    rankingTab: '/(main)/(tabs)/ranking',
    profileTab: '/(main)/(tabs)/profile',
    settingsTab: '/(main)/(tabs)/settings',
    /** 학습 · 연습 (단어·맞춤법 통합) */
    practiceHub: '/(main)/practice',
    practiceCrossword: '/(main)/practice/crossword',
    practiceQuiz: '/(main)/practice/quiz',
    practiceExam: '/(main)/practice/exam',
    /** 부속 게임 (별도 화면, 확장 예정) */
    extrasHub: '/(main)/extras',
    practiceExamSpelling: '/(main)/practice/exam/spelling',
    practiceExamPronunciation: '/(main)/practice/exam/pronunciation',
    practiceExamWord: '/(main)/practice/exam/word',
    /** 대전 */
    contestHub: '/(main)/contest',
    contestMatch: '/(main)/contest/match',
    contestPlay: '/(main)/contest/play',
    contestResult: '/(main)/contest/result',
    /** 교육 (홈·학습에서 진입) */
    educationHub: '/(main)/education',
    educationDictionary: '/(main)/education/dictionary',
    educationQa: '/(main)/education/qa',
    educationKnowledgeNote: '/(main)/education/knowledge-note',
    educationReading: '/(main)/education/reading',
    educationDiscussion: '/(main)/education/discussion',
    /** 프로필 상세 */
    profileReports: '/(main)/profile/reports',
    profileAnalyze: '/(main)/profile/analyze',
    profileContest: '/(main)/profile/contest',
    promotion: '/(main)/promotion',
  },
} as const;
