import { ExamAttempt, Question, UserProgress, VocabMastery } from '../types';

const STORAGE_KEY = 'eng8_master_progress_v1';

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getDefaultProgress(): UserProgress {
  return {
    vocabStatus: {},
    examAttempts: [],
    mistakes: {},
    totalQuizzesAnswered: 0,
    totalQuizzesCorrect: 0,
    lastActiveDate: getTodayIso(),
    streakDays: 1,
  };
}

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return getDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = getTodayIso();
    let streakDays = parsed.streakDays ?? 1;
    const lastDate = parsed.lastActiveDate ?? today;

    if (lastDate !== today) {
      const diffMs = new Date(today).getTime() - new Date(lastDate).getTime();
      const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        streakDays += 1;
      } else if (diffDays > 1) {
        streakDays = 1;
      }
    }

    return {
      vocabStatus: parsed.vocabStatus ?? {},
      examAttempts: parsed.examAttempts ?? [],
      mistakes: parsed.mistakes ?? {},
      totalQuizzesAnswered: parsed.totalQuizzesAnswered ?? 0,
      totalQuizzesCorrect: parsed.totalQuizzesCorrect ?? 0,
      lastActiveDate: today,
      streakDays,
    };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function updateVocabMastery(
  progress: UserProgress,
  vocabId: string,
  status: VocabMastery
): UserProgress {
  const next: UserProgress = {
    ...progress,
    vocabStatus: {
      ...progress.vocabStatus,
      [vocabId]: status,
    },
    lastActiveDate: getTodayIso(),
  };
  saveProgress(next);
  return next;
}

export function recordExamAttempt(
  progress: UserProgress,
  attempt: ExamAttempt,
  wrongItems: Array<{ question: Question; wrongAnswer: string; examTitle: string }>
): UserProgress {
  const nextMistakes = { ...progress.mistakes };
  const now = new Date().toISOString();

  for (const item of wrongItems) {
    const existing = nextMistakes[item.question.id];
    nextMistakes[item.question.id] = {
      questionId: item.question.id,
      examTitle: item.examTitle,
      question: item.question,
      wrongAnswer: item.wrongAnswer,
      wrongCount: (existing?.wrongCount ?? 0) + 1,
      lastWrongAt: now,
    };
  }

  const next: UserProgress = {
    ...progress,
    examAttempts: [attempt, ...progress.examAttempts].slice(0, 30),
    mistakes: nextMistakes,
    totalQuizzesAnswered: progress.totalQuizzesAnswered + attempt.totalCount,
    totalQuizzesCorrect: progress.totalQuizzesCorrect + attempt.correctCount,
    lastActiveDate: getTodayIso(),
  };
  saveProgress(next);
  return next;
}

export function recordSingleAnswer(
  progress: UserProgress,
  question: Question,
  isCorrect: boolean,
  userAnswer: string,
  sourceTitle: string
): UserProgress {
  const nextMistakes = { ...progress.mistakes };
  if (!isCorrect) {
    const existing = nextMistakes[question.id];
    nextMistakes[question.id] = {
      questionId: question.id,
      examTitle: sourceTitle,
      question,
      wrongAnswer: userAnswer,
      wrongCount: (existing?.wrongCount ?? 0) + 1,
      lastWrongAt: new Date().toISOString(),
    };
  }

  const next: UserProgress = {
    ...progress,
    mistakes: nextMistakes,
    totalQuizzesAnswered: progress.totalQuizzesAnswered + 1,
    totalQuizzesCorrect: progress.totalQuizzesCorrect + (isCorrect ? 1 : 0),
    lastActiveDate: getTodayIso(),
  };
  saveProgress(next);
  return next;
}

export function resolveMistake(progress: UserProgress, questionId: string): UserProgress {
  const nextMistakes = { ...progress.mistakes };
  delete nextMistakes[questionId];
  const next: UserProgress = {
    ...progress,
    mistakes: nextMistakes,
    lastActiveDate: getTodayIso(),
  };
  saveProgress(next);
  return next;
}

export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,?!])/g, '$1')
    .replace(/[.?!]+$/, '');
}

export function checkQuestionAnswer(question: Question, userAnswer: string): boolean {
  if (!userAnswer.trim()) return false;
  const normUser = normalizeAnswer(userAnswer);
  if (normUser === normalizeAnswer(question.correctAnswer)) return true;
  if (question.acceptableAnswers) {
    return question.acceptableAnswers.some((ans) => normalizeAnswer(ans) === normUser);
  }
  return false;
}
