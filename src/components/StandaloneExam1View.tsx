import React, { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  CheckCircle2,
  Flag,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  FileText,
  ExternalLink,
  RotateCcw,
  Play,
  Headphones,
  BookOpenCheck,
  Eye,
  EyeOff,
} from 'lucide-react';
import { ExamAttempt, ExamPaper, SkillCategory } from '../types';
import {
  ExamSectionRange,
  STANDALONE_EXAM_1,
  STANDALONE_EXAM_1_PDF_HREF,
  STANDALONE_EXAM_1_SECTIONS,
} from '../data/standaloneExam1Data';
import {
  STANDALONE_EXAM_2,
  STANDALONE_EXAM_2_PDF_HREF,
  STANDALONE_EXAM_2_SECTIONS,
} from '../data/standaloneExam2Data';
import {
  STANDALONE_EXAM_3,
  STANDALONE_EXAM_3_PDF_HREF,
  STANDALONE_EXAM_3_SECTIONS,
} from '../data/standaloneExam3Data';
import {
  STANDALONE_EXAM_4,
  STANDALONE_EXAM_4_PDF_HREF,
  STANDALONE_EXAM_4_SECTIONS,
} from '../data/standaloneExam4Data';
import {
  STANDALONE_EXAM_5,
  STANDALONE_EXAM_5_PDF_HREF,
  STANDALONE_EXAM_5_SECTIONS,
} from '../data/standaloneExam5Data';
import {
  STANDALONE_EXAM_6,
  STANDALONE_EXAM_6_PDF_HREF,
  STANDALONE_EXAM_6_SECTIONS,
} from '../data/standaloneExam6Data';
import {
  STANDALONE_EXAM_7,
  STANDALONE_EXAM_7_PDF_HREF,
  STANDALONE_EXAM_7_SECTIONS,
} from '../data/standaloneExam7Data';
import {
  STANDALONE_EXAM_8,
  STANDALONE_EXAM_8_PDF_HREF,
  STANDALONE_EXAM_8_SECTIONS,
} from '../data/standaloneExam8Data';
import {
  STANDALONE_EXAM_9,
  STANDALONE_EXAM_9_PDF_HREF,
  STANDALONE_EXAM_9_SECTIONS,
} from '../data/standaloneExam9Data';
import {
  STANDALONE_EXAM_10,
  STANDALONE_EXAM_10_PDF_HREF,
  STANDALONE_EXAM_10_SECTIONS,
} from '../data/standaloneExam10Data';
import {
  STANDALONE_EXAM_11,
  STANDALONE_EXAM_11_PDF_HREF,
  STANDALONE_EXAM_11_SECTIONS,
} from '../data/standaloneExam11Data';
import {
  STANDALONE_EXAM_12,
  STANDALONE_EXAM_12_PDF_HREF,
  STANDALONE_EXAM_12_SECTIONS,
} from '../data/standaloneExam12Data';
import {
  STANDALONE_EXAM_13,
  STANDALONE_EXAM_13_PDF_HREF,
  STANDALONE_EXAM_13_SECTIONS,
} from '../data/standaloneExam13Data';
import {
  STANDALONE_EXAM_14,
  STANDALONE_EXAM_14_PDF_HREF,
  STANDALONE_EXAM_14_SECTIONS,
} from '../data/standaloneExam14Data';
import {
  STANDALONE_EXAM_15,
  STANDALONE_EXAM_15_PDF_HREF,
  STANDALONE_EXAM_15_SECTIONS,
} from '../data/standaloneExam15Data';
import {
  STANDALONE_EXAM_16,
  STANDALONE_EXAM_16_PDF_HREF,
  STANDALONE_EXAM_16_SECTIONS,
} from '../data/standaloneExam16Data';
import {
  STANDALONE_EXAM_17,
  STANDALONE_EXAM_17_PDF_HREF,
  STANDALONE_EXAM_17_SECTIONS,
} from '../data/standaloneExam17Data';
import {
  STANDALONE_EXAM_18,
  STANDALONE_EXAM_18_PDF_HREF,
  STANDALONE_EXAM_18_SECTIONS,
} from '../data/standaloneExam18Data';
import {
  STANDALONE_EXAM_19,
  STANDALONE_EXAM_19_PDF_HREF,
  STANDALONE_EXAM_19_SECTIONS,
} from '../data/standaloneExam19Data';
import {
  STANDALONE_EXAM_20,
  STANDALONE_EXAM_20_PDF_HREF,
  STANDALONE_EXAM_20_SECTIONS,
} from '../data/standaloneExam20Data';
import {
  STANDALONE_EXAM_21,
  STANDALONE_EXAM_21_PDF_HREF,
  STANDALONE_EXAM_21_SECTIONS,
} from '../data/standaloneExam21Data';
import {
  STANDALONE_EXAM_22,
  STANDALONE_EXAM_22_SECTIONS,
  STANDALONE_EXAM_22_TEACHER_GUIDE,
  TeacherGuideData,
} from '../data/standaloneExam22Data';
import { checkQuestionAnswer } from '../utils/storage';
import { stopSpeaking } from '../utils/speech';
import { QuestionInteractiveCard } from './QuestionInteractiveCard';

export type StandaloneExamKey =
  | 'de_1'
  | 'de_2'
  | 'de_3'
  | 'de_4'
  | 'de_5'
  | 'de_6'
  | 'de_7'
  | 'de_8'
  | 'de_9'
  | 'de_10'
  | 'de_11'
  | 'de_12'
  | 'de_13'
  | 'de_14'
  | 'de_15'
  | 'de_16'
  | 'de_17'
  | 'de_18'
  | 'de_19'
  | 'de_20'
  | 'de_21'
  | 'de_22';
type StandaloneMode = 'practice' | 'timed';

interface StandaloneExamBundle {
  key: StandaloneExamKey;
  tabLabel: string;
  storageKey: string;
  pdfHref?: string;
  pdfPages?: number;
  sectionsSummary: string;
  audioLabel?: string;
  scoringNote?: string;
  teacherGuide?: TeacherGuideData;
  exam: ExamPaper;
  sections: ExamSectionRange[];
}

const STANDALONE_BUNDLES: Record<StandaloneExamKey, StandaloneExamBundle> = {
  de_22: {
    key: 'de_22',
    tabLabel: 'Luyện Ngữ pháp & Viết lại (30 câu)',
    storageKey: 'eng8_standalone_exam_grammar_rewrite_30_v1',
    sectionsSummary: '3 phần (Phần A: 0,25đ/câu · Phần B: 0,2đ/câu · Phần C: 0,5đ/câu)',
    scoringNote:
      'Thang điểm theo trọng số: Phần A (8 × 0,25đ = 2,0đ), Phần B (10 × 0,2đ = 2,0đ), Phần C viết lại câu (12 × 0,5đ = 6,0đ). Tổng = 10 điểm.',
    teacherGuide: STANDALONE_EXAM_22_TEACHER_GUIDE,
    exam: STANDALONE_EXAM_22,
    sections: STANDALONE_EXAM_22_SECTIONS,
  },
  de_1: {
    key: 'de_1',
    tabLabel: 'Đề thi số 1 (40 câu)',
    storageKey: 'eng8_standalone_exam_1_v1',
    pdfHref: STANDALONE_EXAM_1_PDF_HREF,
    pdfPages: 19,
    sectionsSummary: '8 phần (Exercise 1 – Exercise 8)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 1–10)',
    exam: STANDALONE_EXAM_1,
    sections: STANDALONE_EXAM_1_SECTIONS,
  },
  de_2: {
    key: 'de_2',
    tabLabel: 'Đề thi số 2 (40 câu)',
    storageKey: 'eng8_standalone_exam_2_v1',
    pdfHref: STANDALONE_EXAM_2_PDF_HREF,
    pdfPages: 19,
    sectionsSummary: '9 phần (Exercise 1 – Exercise 9)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 1–10)',
    exam: STANDALONE_EXAM_2,
    sections: STANDALONE_EXAM_2_SECTIONS,
  },
  de_3: {
    key: 'de_3',
    tabLabel: 'Đề thi số 3 (40 câu)',
    storageKey: 'eng8_standalone_exam_3_v1',
    pdfHref: STANDALONE_EXAM_3_PDF_HREF,
    pdfPages: 19,
    sectionsSummary: '7 phần (Exercise 1 – Exercise 7)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 1–10)',
    exam: STANDALONE_EXAM_3,
    sections: STANDALONE_EXAM_3_SECTIONS,
  },
  de_4: {
    key: 'de_4',
    tabLabel: 'Đề thi số 4 (40 câu)',
    storageKey: 'eng8_standalone_exam_4_v1',
    pdfHref: STANDALONE_EXAM_4_PDF_HREF,
    pdfPages: 21,
    sectionsSummary: '8 phần (Exercise 1 – Exercise 8)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 1–10)',
    exam: STANDALONE_EXAM_4,
    sections: STANDALONE_EXAM_4_SECTIONS,
  },
  de_5: {
    key: 'de_5',
    tabLabel: 'Đề thi số 5 (40 câu)',
    storageKey: 'eng8_standalone_exam_5_v1',
    pdfHref: STANDALONE_EXAM_5_PDF_HREF,
    pdfPages: 21,
    sectionsSummary: '9 phần (Exercise 1 – Exercise 9)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 1–10)',
    exam: STANDALONE_EXAM_5,
    sections: STANDALONE_EXAM_5_SECTIONS,
  },
  de_6: {
    key: 'de_6',
    tabLabel: 'Đề thi số 6 (40 câu)',
    storageKey: 'eng8_standalone_exam_6_v1',
    pdfHref: STANDALONE_EXAM_6_PDF_HREF,
    pdfPages: 18,
    sectionsSummary: '4 phần lớn · 8 mục bài tập (Part 1 – Part 4)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 36–40)',
    exam: STANDALONE_EXAM_6,
    sections: STANDALONE_EXAM_6_SECTIONS,
  },
  de_7: {
    key: 'de_7',
    tabLabel: 'Đề thi số 7 (40 câu)',
    storageKey: 'eng8_standalone_exam_7_v1',
    pdfHref: STANDALONE_EXAM_7_PDF_HREF,
    pdfPages: 20,
    sectionsSummary: '4 phần lớn · 9 mục bài tập (Part I – Part IV)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 1–5)',
    exam: STANDALONE_EXAM_7,
    sections: STANDALONE_EXAM_7_SECTIONS,
  },
  de_8: {
    key: 'de_8',
    tabLabel: 'Đề thi số 8 (40 câu)',
    storageKey: 'eng8_standalone_exam_8_v1',
    pdfHref: STANDALONE_EXAM_8_PDF_HREF,
    pdfPages: 20,
    sectionsSummary: '4 phần lớn · 8 mục bài tập (Part I – Part IV)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 36–40)',
    exam: STANDALONE_EXAM_8,
    sections: STANDALONE_EXAM_8_SECTIONS,
  },
  de_9: {
    key: 'de_9',
    tabLabel: 'Đề 2024–2025 · Đề 1 (32 câu)',
    storageKey: 'eng8_standalone_exam_2024_1_v1',
    pdfHref: STANDALONE_EXAM_9_PDF_HREF,
    pdfPages: 5,
    sectionsSummary: '9 mục bài tập (Section I – Section IX)',
    exam: STANDALONE_EXAM_9,
    sections: STANDALONE_EXAM_9_SECTIONS,
  },
  de_10: {
    key: 'de_10',
    tabLabel: 'Đề 2024–2025 · Đề 2 (32 câu)',
    storageKey: 'eng8_standalone_exam_2024_2_v1',
    pdfHref: STANDALONE_EXAM_10_PDF_HREF,
    pdfPages: 6,
    sectionsSummary: '8 mục bài tập (Section I – Section VIII)',
    exam: STANDALONE_EXAM_10,
    sections: STANDALONE_EXAM_10_SECTIONS,
  },
  de_11: {
    key: 'de_11',
    tabLabel: 'Đề tham khảo số 1 (41 câu)',
    storageKey: 'eng8_standalone_exam_ref_1_v1',
    pdfHref: STANDALONE_EXAM_11_PDF_HREF,
    pdfPages: 7,
    sectionsSummary: '4 phần lớn · 8 mục bài tập (Part I – Part IV)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 1–5)',
    exam: STANDALONE_EXAM_11,
    sections: STANDALONE_EXAM_11_SECTIONS,
  },
  de_12: {
    key: 'de_12',
    tabLabel: 'Đề cương CK1 · 2048 (50 câu)',
    storageKey: 'eng8_standalone_outline_ck1_2048_v1',
    pdfHref: STANDALONE_EXAM_12_PDF_HREF,
    pdfPages: 7,
    sectionsSummary: '2 phần lớn · 10 bài tập (Part I – Part II)',
    exam: STANDALONE_EXAM_12,
    sections: STANDALONE_EXAM_12_SECTIONS,
  },
  de_13: {
    key: 'de_13',
    tabLabel: 'Đề GK1 · Tham khảo 1 (34 câu)',
    storageKey: 'eng8_standalone_exam_gk1_ref_1_v1',
    pdfHref: STANDALONE_EXAM_13_PDF_HREF,
    pdfPages: 6,
    sectionsSummary: '4 phần lớn · 8 mục bài tập (Part I – Part IV)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 1–4)',
    exam: STANDALONE_EXAM_13,
    sections: STANDALONE_EXAM_13_SECTIONS,
  },
  de_14: {
    key: 'de_14',
    tabLabel: 'Đề cương GK1 · 2048 (50 câu)',
    storageKey: 'eng8_standalone_outline_gk1_2048_v1',
    pdfHref: STANDALONE_EXAM_14_PDF_HREF,
    pdfPages: 7,
    sectionsSummary: '2 phần lớn · 10 bài tập (Part I – Part II)',
    exam: STANDALONE_EXAM_14,
    sections: STANDALONE_EXAM_14_SECTIONS,
  },
  de_15: {
    key: 'de_15',
    tabLabel: 'Đề 2023–2024 · Đề 1 (30 câu)',
    storageKey: 'eng8_standalone_exam_2023_1_v1',
    pdfHref: STANDALONE_EXAM_15_PDF_HREF,
    pdfPages: 5,
    sectionsSummary: '5 mục bài tập (Section I – Section V)',
    exam: STANDALONE_EXAM_15,
    sections: STANDALONE_EXAM_15_SECTIONS,
  },
  de_16: {
    key: 'de_16',
    tabLabel: 'Đề 2023–2024 · Đề 2 (40 câu)',
    storageKey: 'eng8_standalone_exam_2023_2_v1',
    pdfHref: STANDALONE_EXAM_16_PDF_HREF,
    pdfPages: 8,
    sectionsSummary: '11 mục trắc nghiệm (Phần I – Phần XI)',
    exam: STANDALONE_EXAM_16,
    sections: STANDALONE_EXAM_16_SECTIONS,
  },
  de_17: {
    key: 'de_17',
    tabLabel: 'Đề 2023–2024 · Đề 3 (40 câu)',
    storageKey: 'eng8_standalone_exam_2023_3_v1',
    pdfHref: STANDALONE_EXAM_17_PDF_HREF,
    pdfPages: 8,
    sectionsSummary: '10 mục trắc nghiệm (Phần I – Phần X)',
    exam: STANDALONE_EXAM_17,
    sections: STANDALONE_EXAM_17_SECTIONS,
  },
  de_18: {
    key: 'de_18',
    tabLabel: 'Bộ 5 đề GS · Đề 2 (34 câu)',
    storageKey: 'eng8_standalone_exam_bo5_2_v1',
    pdfHref: STANDALONE_EXAM_18_PDF_HREF,
    pdfPages: 5,
    sectionsSummary: '8 mục bài tập (Phần I – Phần VIII)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 1–5)',
    exam: STANDALONE_EXAM_18,
    sections: STANDALONE_EXAM_18_SECTIONS,
  },
  de_19: {
    key: 'de_19',
    tabLabel: 'Bộ 5 đề GS · Đề 3 (30 câu)',
    storageKey: 'eng8_standalone_exam_bo5_3_v1',
    pdfHref: STANDALONE_EXAM_19_PDF_HREF,
    pdfPages: 6,
    sectionsSummary: '7 mục bài tập (Phần I – Phần VII)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 1–5)',
    exam: STANDALONE_EXAM_19,
    sections: STANDALONE_EXAM_19_SECTIONS,
  },
  de_20: {
    key: 'de_20',
    tabLabel: 'Bộ 5 đề GS · Đề 4 (34 câu)',
    storageKey: 'eng8_standalone_exam_bo5_4_v1',
    pdfHref: STANDALONE_EXAM_20_PDF_HREF,
    pdfPages: 6,
    sectionsSummary: '7 mục bài tập (Phần I – Phần VII)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 1–5)',
    exam: STANDALONE_EXAM_20,
    sections: STANDALONE_EXAM_20_SECTIONS,
  },
  de_21: {
    key: 'de_21',
    tabLabel: 'Bộ 5 đề GS · Đề 5 (36 câu)',
    storageKey: 'eng8_standalone_exam_bo5_5_v1',
    pdfHref: STANDALONE_EXAM_21_PDF_HREF,
    pdfPages: 5,
    sectionsSummary: '7 mục bài tập (Phần I – Phần VII)',
    audioLabel: 'Có phát âm thanh Nghe hiểu (Câu 1–5)',
    exam: STANDALONE_EXAM_21,
    sections: STANDALONE_EXAM_21_SECTIONS,
  },
};

interface StandaloneExam1ViewProps {
  initialExamKey?: StandaloneExamKey;
}

function loadSavedAttempts(storageKey: string): ExamAttempt[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return [];
    return JSON.parse(raw) as ExamAttempt[];
  } catch {
    return [];
  }
}

function saveAttempt(storageKey: string, attempts: ExamAttempt[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(attempts.slice(0, 15)));
  } catch {
    // Ignore storage quota errors
  }
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(Math.max(0, totalSeconds) / 60);
  const secs = Math.max(0, totalSeconds) % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const StandaloneExam1View: React.FC<StandaloneExam1ViewProps> = ({
  initialExamKey = 'de_1',
}) => {
  const [selectedKey, setSelectedKey] = useState<StandaloneExamKey>(initialExamKey);
  const bundle = STANDALONE_BUNDLES[selectedKey];
  const { exam, sections, pdfHref, storageKey } = bundle;

  const [attemptsByExam, setAttemptsByExam] = useState<Record<StandaloneExamKey, ExamAttempt[]>>(
    () => ({
      de_1: loadSavedAttempts(STANDALONE_BUNDLES.de_1.storageKey),
      de_2: loadSavedAttempts(STANDALONE_BUNDLES.de_2.storageKey),
      de_3: loadSavedAttempts(STANDALONE_BUNDLES.de_3.storageKey),
      de_4: loadSavedAttempts(STANDALONE_BUNDLES.de_4.storageKey),
      de_5: loadSavedAttempts(STANDALONE_BUNDLES.de_5.storageKey),
      de_6: loadSavedAttempts(STANDALONE_BUNDLES.de_6.storageKey),
      de_7: loadSavedAttempts(STANDALONE_BUNDLES.de_7.storageKey),
      de_8: loadSavedAttempts(STANDALONE_BUNDLES.de_8.storageKey),
      de_9: loadSavedAttempts(STANDALONE_BUNDLES.de_9.storageKey),
      de_10: loadSavedAttempts(STANDALONE_BUNDLES.de_10.storageKey),
      de_11: loadSavedAttempts(STANDALONE_BUNDLES.de_11.storageKey),
      de_12: loadSavedAttempts(STANDALONE_BUNDLES.de_12.storageKey),
      de_13: loadSavedAttempts(STANDALONE_BUNDLES.de_13.storageKey),
      de_14: loadSavedAttempts(STANDALONE_BUNDLES.de_14.storageKey),
      de_15: loadSavedAttempts(STANDALONE_BUNDLES.de_15.storageKey),
      de_16: loadSavedAttempts(STANDALONE_BUNDLES.de_16.storageKey),
      de_17: loadSavedAttempts(STANDALONE_BUNDLES.de_17.storageKey),
      de_18: loadSavedAttempts(STANDALONE_BUNDLES.de_18.storageKey),
      de_19: loadSavedAttempts(STANDALONE_BUNDLES.de_19.storageKey),
      de_20: loadSavedAttempts(STANDALONE_BUNDLES.de_20.storageKey),
      de_21: loadSavedAttempts(STANDALONE_BUNDLES.de_21.storageKey),
      de_22: loadSavedAttempts(STANDALONE_BUNDLES.de_22.storageKey),
    })
  );

  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<StandaloneMode>('practice');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(exam.durationMinutes * 60);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');
  const [showTeacherKey, setShowTeacherKey] = useState(false);

  useEffect(() => {
    stopSpeaking();
    setSelectedKey(initialExamKey);
    setIsActive(false);
    setIsSubmitted(false);
    setShowTeacherKey(false);
  }, [initialExamKey]);

  const attempts = attemptsByExam[selectedKey];

  const bestAttempt = useMemo(() => {
    if (attempts.length === 0) return null;
    return attempts.reduce((best, cur) => (cur.scoreTen > best.scoreTen ? cur : best), attempts[0]);
  }, [attempts]);

  const handleSwitchExam = (key: StandaloneExamKey) => {
    stopSpeaking();
    setSelectedKey(key);
    setIsActive(false);
    setIsSubmitted(false);
    setShowTeacherKey(false);
  };

  const startSession = (selectedMode: StandaloneMode, jumpIdx = 0) => {
    stopSpeaking();
    setMode(selectedMode);
    setCurrentIdx(jumpIdx);
    setAnswers({});
    setCheckedIds({});
    setFlaggedIds({});
    setSecondsLeft(exam.durationMinutes * 60);
    setIsSubmitted(false);
    setReviewFilter('all');
    setIsActive(true);
  };

  useEffect(() => {
    if (!isActive || isSubmitted || mode !== 'timed') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isActive, isSubmitted, mode]);

  const handleSubmit = () => {
    if (isSubmitted) return;
    stopSpeaking();
    const total = exam.questions.length;
    const correctCount = exam.questions.filter((q) =>
      checkQuestionAnswer(q, answers[q.id] ?? '')
    ).length;
    const totalMaxPoints = exam.questions.reduce((sum, q) => sum + (q.points ?? 1), 0);
    const earnedPoints = exam.questions.reduce(
      (sum, q) => sum + (checkQuestionAnswer(q, answers[q.id] ?? '') ? (q.points ?? 1) : 0),
      0
    );
    const scoreTen = Number(((earnedPoints / totalMaxPoints) * 10).toFixed(2));
    const attempt: ExamAttempt = {
      examId: exam.id,
      scoreTen,
      correctCount,
      totalCount: total,
      completedAt: new Date().toISOString(),
      timeSpentSeconds: mode === 'timed' ? exam.durationMinutes * 60 - secondsLeft : 0,
    };
    const nextList = [attempt, ...attempts];
    saveAttempt(storageKey, nextList);
    setAttemptsByExam((prev) => ({ ...prev, [selectedKey]: nextList }));
    setIsSubmitted(true);
  };

  useEffect(() => {
    if (isActive && mode === 'timed' && secondsLeft === 0 && !isSubmitted) {
      handleSubmit();
    }
  }, [secondsLeft, isActive, mode, isSubmitted]);

  // =========================================================================
  // VIEW 1: STANDALONE EXAM INTRO & STRUCTURE BREAKDOWN
  // =========================================================================
  if (!isActive) {
    return (
      <div className="space-y-8">
        <div className="space-y-5 border-b border-slate-200 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1">
              {(Object.values(STANDALONE_BUNDLES) as StandaloneExamBundle[]).map((b) => {
                const isSelected = b.key === selectedKey;
                const bAttempts = attemptsByExam[b.key];
                const bBest =
                  bAttempts.length > 0
                    ? Math.max(...bAttempts.map((a) => a.scoreTen))
                    : null;
                return (
                  <button
                    key={b.key}
                    type="button"
                    onClick={() => handleSwitchExam(b.key)}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      isSelected
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {b.tabLabel}
                    {bBest !== null && (
                      <span className="ml-1.5 font-mono text-emerald-700">· {bBest}/10</span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {pdfHref && bundle.pdfPages && (
                <a
                  href={pdfHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <FileText className="h-4 w-4 text-blue-600" />
                  <span>Mở đề PDF gốc ({bundle.pdfPages} trang)</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              )}
              {bundle.teacherGuide && (
                <button
                  type="button"
                  onClick={() => setShowTeacherKey((prev) => !prev)}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  {showTeacherKey ? (
                    <EyeOff className="h-4 w-4 text-blue-600" />
                  ) : (
                    <Eye className="h-4 w-4 text-blue-600" />
                  )}
                  <span>
                    {showTeacherKey
                      ? 'Ẩn đáp án giáo viên'
                      : 'Đáp án giáo viên (tách riêng)'}
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="font-mono text-xs font-semibold text-blue-700">
              Đề thi tạo mới độc lập · Tách riêng hoàn toàn khỏi Đề cương & Bộ đề cũ
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {exam.title}
            </h1>
            <p className="text-sm text-slate-600">{exam.sourceLabel}</p>
          </div>
        </div>

        {/* Main Launch Card */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8 space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {exam.questions.length} câu hỏi
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{exam.durationMinutes} phút làm bài</span>
                <span aria-hidden="true">·</span>
                <span>{bundle.sectionsSummary}</span>
                {bundle.audioLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-medium text-blue-700">
                      <Headphones className="h-3.5 w-3.5" />
                      {bundle.audioLabel}
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm leading-relaxed text-slate-600">{exam.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => startSession('practice', 0)}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4" />
                <span>Luyện tập (Xem đáp án từng câu)</span>
              </button>
              <button
                type="button"
                onClick={() => startSession('timed', 0)}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Clock className="h-4 w-4 text-slate-600" />
                <span>Thi thử tính giờ ({exam.durationMinutes} phút)</span>
              </button>
            </div>
          </div>

          {/* Independent Score Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-4 space-y-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Thành tích {exam.code} (Lưu riêng)
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Lưu độc lập kết quả làm đề này, không trộn lẫn với các đề khác.
              </p>
            </div>

            {bestAttempt ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <p className="text-xs text-slate-500">Điểm cao nhất đã đạt</p>
                <p className="font-mono text-3xl font-extrabold text-emerald-700 tabular-nums">
                  {bestAttempt.scoreTen}
                  <span className="text-sm font-normal text-slate-400"> / 10</span>
                </p>
                <p className="text-xs text-slate-600 tabular-nums">
                  Đúng {bestAttempt.correctCount}/{bestAttempt.totalCount} câu · Đã làm{' '}
                  {attempts.length} lượt
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-4 text-xs text-slate-500">
                Bạn chưa nộp lượt thi nào cho đề này. Chọn chế độ Luyện tập hoặc Thi thử{' '}
                {exam.durationMinutes} phút để bắt đầu.
              </div>
            )}

            <p className="text-xs leading-relaxed text-slate-500">
              {bundle.scoringNote ? (
                bundle.scoringNote
              ) : (
                <>
                  Thang điểm chuẩn: mỗi câu đúng tính{' '}
                  <strong className="font-mono">
                    {Number((10 / exam.questions.length).toFixed(4))}
                  </strong>{' '}
                  điểm ({exam.questions.length} câu = 10 điểm).
                </>
              )}
            </p>
          </div>
        </section>

        {/* Exam Structure Table (Click any Exercise to jump directly in Practice Mode) */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Cấu trúc {sections.length} phần bài tập trong đề ({exam.questions.length} câu)
            </h2>
            <p className="text-xs text-slate-500">
              Nhấn trực tiếp vào bất kỳ phần nào để luyện tập ngay từ câu đầu của phần đó.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {sections.map((sec) => {
              const count = sec.endIdx - sec.startIdx + 1;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => startSession('practice', sec.startIdx)}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/30"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="font-mono text-xs font-semibold text-blue-700">
                      {sec.label} · {count} câu
                    </p>
                    <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                      {sec.title}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-600" />
                </button>
              );
            })}
          </div>
        </section>
        {/* Teacher Answer Key Panel (Detachable at the end) */}
        {bundle.teacherGuide && showTeacherKey && (
          <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                  <BookOpenCheck className="h-4 w-4" />
                  <span>Phần đáp án tách riêng · Dành cho giáo viên & tự kiểm tra</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  Đáp án & Hướng dẫn chấm bài (30 câu)
                </h2>
                <p className="text-xs leading-relaxed text-slate-600">
                  {bundle.teacherGuide.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowTeacherKey(false)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                Thu gọn đáp án
              </button>
            </div>

            {/* Phần A */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900">
                Phần A · Trắc nghiệm (8 câu × 0,25 điểm)
              </h3>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
                {bundle.teacherGuide.partA.map((item) => (
                  <div
                    key={item.num}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-center"
                  >
                    <p className="font-mono text-xs text-slate-500 tabular-nums">
                      Câu {item.num}
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-slate-900">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Phần B */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900">
                Phần B · Chia động từ & Sửa lỗi (10 câu × 0,2 điểm)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                      <th className="px-4 py-2.5 font-semibold w-16">Câu</th>
                      <th className="px-4 py-2.5 font-semibold">Đáp án chuẩn</th>
                      <th className="px-4 py-2.5 font-semibold">Kiến thức cần nhớ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bundle.teacherGuide.partB.map((row) => (
                      <tr key={row.num} className="bg-white">
                        <td className="px-4 py-2.5 font-mono font-semibold text-slate-700 tabular-nums">
                          {row.num}
                        </td>
                        <td className="px-4 py-2.5 font-semibold text-slate-900">
                          {row.answer}
                        </td>
                        <td className="px-4 py-2.5 text-slate-600">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Phần C */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900">
                Phần C · Viết lại câu nghĩa không đổi (12 câu × 0,5 điểm)
              </h3>
              <ol className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                {bundle.teacherGuide.partC.map((item) => (
                  <li
                    key={item.num}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs leading-relaxed text-slate-700"
                  >
                    <span className="mr-1.5 font-mono font-semibold text-blue-700 tabular-nums">
                      {item.num}.
                    </span>
                    <span>{item.prefix}</span>
                    <strong className="font-semibold text-slate-950">
                      {item.boldAnswer}
                    </strong>
                    {item.suffix ?? ''}
                  </li>
                ))}
              </ol>
            </div>

            {/* Lưu ý khi chữa Phần C */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
              <p className="font-bold">{bundle.teacherGuide.teachingNoteTitle}</p>
              <p className="mt-1 text-amber-900">{bundle.teacherGuide.teachingNoteBody}</p>
            </div>
          </section>
        )}
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: RESULT & SKILL BREAKDOWN
  // =========================================================================
  if (isSubmitted) {
    const total = exam.questions.length;
    const correctCount = exam.questions.filter((q) =>
      checkQuestionAnswer(q, answers[q.id] ?? '')
    ).length;
    const totalMaxPoints = exam.questions.reduce((sum, q) => sum + (q.points ?? 1), 0);
    const earnedPoints = exam.questions.reduce(
      (sum, q) => sum + (checkQuestionAnswer(q, answers[q.id] ?? '') ? (q.points ?? 1) : 0),
      0
    );
    const scoreTen = ((earnedPoints / totalMaxPoints) * 10).toFixed(2);

    const skillBreakdown = exam.questions.reduce<
      Record<string, { correct: number; total: number }>
    >((acc, q) => {
      const key: SkillCategory = q.category;
      if (!acc[key]) acc[key] = { correct: 0, total: 0 };
      acc[key].total += 1;
      if (checkQuestionAnswer(q, answers[q.id] ?? '')) {
        acc[key].correct += 1;
      }
      return acc;
    }, {});

    const displayedReview = exam.questions.filter((q) =>
      reviewFilter === 'all' ? true : !checkQuestionAnswer(q, answers[q.id] ?? '')
    );

    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setIsActive(false)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Quay lại trang thông tin {exam.code}</span>
          </button>
          <button
            type="button"
            onClick={() => startSession(mode, 0)}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Làm lại đề này</span>
          </button>
        </div>

        <section className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <p className="text-xs font-semibold text-blue-700">{exam.code} · Kết quả bài làm</p>
            <h1 className="text-2xl font-bold text-slate-900">{exam.title}</h1>
            <div className="flex items-baseline gap-3 pt-2">
              <span className="font-mono text-5xl font-extrabold text-slate-900 tabular-nums">
                {scoreTen}
              </span>
              <span className="font-mono text-lg text-slate-400">/ 10 điểm</span>
            </div>
            <p className="text-sm text-slate-600 tabular-nums">
              Đúng <strong className="text-emerald-700">{correctCount}</strong> / {total} câu · Sai{' '}
              <strong className="text-red-600">{total - correctCount}</strong> câu.
            </p>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-5 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <h2 className="text-sm font-bold text-slate-900">Phân tích điểm theo nhóm kỹ năng</h2>
            <div className="space-y-3">
              {Object.entries(skillBreakdown).map(([skill, stat]) => {
                const pct = Math.round((stat.correct / stat.total) * 100);
                return (
                  <div key={skill} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700">{skill}</span>
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        {stat.correct}/{stat.total} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${
                          pct >= 80
                            ? 'bg-emerald-600'
                            : pct >= 50
                            ? 'bg-blue-600'
                            : 'bg-red-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Detailed Answer Review */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-900">
              Xem lại lời giải chi tiết & transcript bài nghe
            </h2>
            <div className="flex items-center gap-1 rounded-xl bg-slate-200/70 p-1">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  reviewFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tất cả ({total})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('wrong')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  reviewFilter === 'wrong'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Chỉ xem câu sai ({total - correctCount})
              </button>
            </div>
          </div>

          {displayedReview.length === 0 ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <p className="mt-2 font-bold text-emerald-950">
                Xuất sắc! Bạn đã trả lời đúng trọn vẹn {total}/{total} câu!
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {displayedReview.map((q) => {
                const origIdx = exam.questions.findIndex((item) => item.id === q.id);
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <QuestionInteractiveCard
                      question={q}
                      indexLabel={`Câu ${origIdx + 1}/${total}`}
                      userAnswer={answers[q.id] ?? ''}
                      onAnswerChange={() => {}}
                      showFeedback={true}
                      disabled={true}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: ACTIVE 40-QUESTION WORKSPACE (TWO-ZONE)
  // =========================================================================
  const currentQuestion = exam.questions[currentIdx];
  const answeredCount = exam.questions.filter((q) => Boolean(answers[q.id]?.trim())).length;
  const showInstantFeedback = mode === 'practice' && Boolean(checkedIds[currentQuestion.id]);

  const handleAnswer = (val: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: val }));
    if (
      mode === 'practice' &&
      (currentQuestion.type === 'MCQ' || currentQuestion.type === 'LISTEN_CHOICE')
    ) {
      setCheckedIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Runner Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setIsActive(false);
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Thoát</span>
          </button>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900">{exam.title}</p>
            <p className="text-xs text-slate-500">
              {mode === 'timed'
                ? `Chế độ Thi thử ${exam.durationMinutes} phút · Chấm điểm sau khi nộp bài`
                : 'Chế độ Luyện tập · Xem đáp án & giải thích ngay'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          {mode === 'timed' && (
            <div
              className={`inline-flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums ${
                secondsLeft <= 300 ? 'text-red-600' : 'text-slate-900'
              }`}
            >
              <Clock className="h-4 w-4" />
              <span>{formatTime(secondsLeft)}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            className="h-9 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
          >
            Nộp bài ({answeredCount}/{exam.questions.length})
          </button>
        </div>
      </div>

      {/* Two-Zone Body */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8 space-y-6">
          <QuestionInteractiveCard
            question={currentQuestion}
            indexLabel={`Câu ${currentIdx + 1}/${exam.questions.length}`}
            userAnswer={answers[currentQuestion.id] ?? ''}
            onAnswerChange={handleAnswer}
            showFeedback={showInstantFeedback}
            onCheckSingle={
              mode === 'practice'
                ? () =>
                    setCheckedIds((prev) => ({
                      ...prev,
                      [currentQuestion.id]: true,
                    }))
                : undefined
            }
          />

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() =>
                setFlaggedIds((prev) => ({
                  ...prev,
                  [currentQuestion.id]: !prev[currentQuestion.id],
                }))
              }
              className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                flaggedIds[currentQuestion.id]
                  ? 'border-amber-400 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              <span>
                {flaggedIds[currentQuestion.id] ? 'Đã đánh dấu xem lại' : 'Đánh dấu xem lại'}
              </span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => {
                  stopSpeaking();
                  setCurrentIdx((i) => Math.max(0, i - 1));
                }}
                className="inline-flex h-10 items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Câu trước</span>
              </button>

              {currentIdx < exam.questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setCurrentIdx((i) => Math.min(exam.questions.length - 1, i + 1));
                  }}
                  className="inline-flex h-10 items-center gap-1 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <span>Câu tiếp theo</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-blue-600 px-5 text-xs font-semibold text-white hover:bg-blue-700 whitespace-nowrap shrink-0"
                >
                  <span>Nộp bài & Chấm điểm</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Panel: Grouped 40-Question Navigator */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-24 lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">
              Phiếu trả lời ({exam.questions.length} câu)
            </h3>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {answeredCount}/{exam.questions.length} đã làm
            </span>
          </div>

          <div className="max-h-[420px] space-y-3.5 overflow-y-auto pr-1">
            {sections.map((sec) => {
              const indices = Array.from(
                { length: sec.endIdx - sec.startIdx + 1 },
                (_, k) => sec.startIdx + k
              );
              return (
                <div key={sec.id} className="space-y-1.5">
                  <p className="font-mono text-[11px] font-semibold text-slate-500">
                    {sec.label} · Câu {sec.startIdx + 1}–{sec.endIdx + 1}
                  </p>
                  <div className="grid grid-cols-5 gap-1.5">
                    {indices.map((idx) => {
                      const q = exam.questions[idx];
                      const isCurrent = idx === currentIdx;
                      const isAnswered = Boolean(answers[q.id]?.trim());
                      const isChecked = mode === 'practice' && Boolean(checkedIds[q.id]);
                      const isCorrect = isChecked && checkQuestionAnswer(q, answers[q.id] ?? '');
                      const isFlagged = Boolean(flaggedIds[q.id]);

                      let btnStyle =
                        'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                      if (isChecked) {
                        btnStyle = isCorrect
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-red-300 bg-red-50 text-red-800';
                      } else if (isAnswered) {
                        btnStyle = 'border-blue-200 bg-blue-50 text-blue-800';
                      }

                      if (isCurrent) {
                        btnStyle += ' ring-2 ring-blue-600 ring-offset-1 font-bold';
                      }

                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => {
                            stopSpeaking();
                            setCurrentIdx(idx);
                          }}
                          className={`relative flex h-8 items-center justify-center rounded-lg border font-mono text-xs tabular-nums transition-all ${btnStyle}`}
                        >
                          {idx + 1}
                          {isFlagged && (
                            <span
                              aria-label="Đã đánh dấu"
                              className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-amber-500 ring-2 ring-white"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};
