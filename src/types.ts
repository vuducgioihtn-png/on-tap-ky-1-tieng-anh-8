export type AppTab = 'overview' | 'vocab' | 'grammar' | 'outline' | 'exam_new_1' | 'exams' | 'practice';

export type UnitId = 1 | 2 | 3 | 4 | 5 | 6;

export type VocabGroup = UnitId | 'extended' | 'solutions';

export type VocabMastery = 'unseen' | 'learning' | 'mastered';

export interface UnitInfo {
  id: UnitId;
  code: string;
  title: string;
  vietnameseTitle: string;
  grammarFocus: string;
  pronunciationFocus: string;
  keyTopics: string[];
  examWeight: string;
}

export interface VocabItem {
  id: string;
  group: VocabGroup;
  unit?: UnitId;
  page: number;
  word: string;
  ipa: string;
  partOfSpeech: string;
  meaning: string;
  memoryTip: string;
  exampleEn: string;
  exampleVi: string;
  examRefs?: string;
  synonym?: string;
  antonym?: string;
}

export interface GrammarRuleRow {
  label: string;
  formula: string;
  example: string;
  note: string;
}

export interface GrammarTrap {
  wrong: string;
  right: string;
  reason: string;
}

export interface GrammarMiniQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface GrammarTopic {
  id: string;
  unitLabel: string;
  unitId?: UnitId;
  title: string;
  summary: string;
  keyTakeaway: string;
  rules: GrammarRuleRow[];
  traps: GrammarTrap[];
  miniQuiz: GrammarMiniQuestion[];
}

export type QuestionType =
  | 'MCQ'
  | 'FILL_BLANK'
  | 'REARRANGE'
  | 'LISTEN_CHOICE'
  | 'MATCHING';

export type SkillCategory =
  | 'Phát âm & Trọng âm'
  | 'Từ vựng & Giao tiếp'
  | 'Ngữ pháp'
  | 'Đọc hiểu'
  | 'Nghe hiểu'
  | 'Viết & Sắp xếp câu';

export interface MatchingPair {
  left: string;
  right: string;
}

export interface Question {
  id: string;
  unit: UnitId;
  category: SkillCategory;
  type: QuestionType;
  instruction?: string;
  passageTitle?: string;
  passageText?: string;
  questionText: string;
  audioScript?: string;
  options?: string[];
  segments?: string[];
  pairs?: MatchingPair[];
  correctAnswer: string;
  acceptableAnswers?: string[];
  points?: number;
  hint?: string;
  explanation: string;
}

export interface ExamPaper {
  id: string;
  code: string;
  title: string;
  sourceLabel: string;
  year: string;
  durationMinutes: number;
  difficulty: 'Cơ bản' | 'Chuẩn đề thi' | 'Vận dụng cao';
  description: string;
  questions: Question[];
}

export interface PdfArchiveItem {
  id: string;
  title: string;
  category: string;
  questionCount: number;
  href: string;
}

export interface ExamAttempt {
  examId: string;
  scoreTen: number;
  correctCount: number;
  totalCount: number;
  completedAt: string;
  timeSpentSeconds: number;
}

export interface MistakeRecord {
  questionId: string;
  examTitle: string;
  question: Question;
  wrongAnswer: string;
  wrongCount: number;
  lastWrongAt: string;
}

export interface UserProgress {
  vocabStatus: Record<string, VocabMastery>;
  examAttempts: ExamAttempt[];
  mistakes: Record<string, MistakeRecord>;
  totalQuizzesAnswered: number;
  totalQuizzesCorrect: number;
  lastActiveDate: string;
  streakDays: number;
}
