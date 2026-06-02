export type QuestionFormat = 'multiple_choice' | 'input' | 'ox';

export type QuizMode = 'practice' | 'exam' | 'contest';

/** 단어·맞춤법 통합 — 별도 파트 없이 동일 퀴즈 흐름에서 출제 */
export type IntegratedContentType = 'spelling' | 'vocabulary' | 'pronunciation';

export type QuestionTag = {
  id: string;
  label: string;
  /** 통합 태그: 맞춤법·단어·발음 표기 등 */
  contentType: IntegratedContentType;
};

export type QuizQuestion = {
  id: string;
  format: QuestionFormat;
  prompt: string;
  tags: QuestionTag[];
  requiresExpertReview?: boolean;
  starred?: boolean;
};

export type QuizReport = {
  questionId: string;
  correct: boolean;
  answeredAt: string;
  starred: boolean;
  contentType: IntegratedContentType;
};
