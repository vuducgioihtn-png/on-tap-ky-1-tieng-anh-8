import React, { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  CheckCircle2,
  XCircle,
  Flag,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  FileText,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import {
  ExamAttempt,
  ExamPaper,
  Question,
  SkillCategory,
  UserProgress,
} from '../types';
import { ALL_EXAMS } from '../data/quickDrills';
import { PDF_ARCHIVE } from '../data/examsPart2';
import { checkQuestionAnswer } from '../utils/storage';
import { stopSpeaking } from '../utils/speech';
import { QuestionInteractiveCard } from './QuestionInteractiveCard';

type ExamMode = 'timed' | 'practice';

interface ExamCenterViewProps {
  initialExamId?: string | null;
  progress: UserProgress;
  onCompleteExam: (
    attempt: ExamAttempt,
    wrongItems: Array<{ question: Question; wrongAnswer: string; examTitle: string }>
  ) => void;
  onClearInitialExam: () => void;
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(Math.max(0, totalSeconds) / 60);
  const secs = Math.max(0, totalSeconds) % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ExamCenterView: React.FC<ExamCenterViewProps> = ({
  initialExamId,
  progress,
  onCompleteExam,
  onClearInitialExam,
}) => {
  const [activeExam, setActiveExam] = useState<ExamPaper | null>(null);
  const [examMode, setExamMode] = useState<ExamMode>('practice');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(1800);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');
  const [showPdfArchive, setShowPdfArchive] = useState(false);

  const startExam = (exam: ExamPaper, mode: ExamMode) => {
    stopSpeaking();
    setActiveExam(exam);
    setExamMode(mode);
    setCurrentIdx(0);
    setAnswers({});
    setCheckedIds({});
    setFlaggedIds({});
    setSecondsLeft(exam.durationMinutes * 60);
    setIsSubmitted(false);
    setReviewFilter('all');
  };

  useEffect(() => {
    if (initialExamId) {
      const found = ALL_EXAMS.find((e) => e.id === initialExamId);
      if (found) {
        startExam(found, 'practice');
      }
      onClearInitialExam();
    }
  }, [initialExamId]);

  // Countdown timer for timed mode
  useEffect(() => {
    if (!activeExam || isSubmitted || examMode !== 'timed') return;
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
  }, [activeExam, isSubmitted, examMode]);

  // Auto submit when timer hits 0
  useEffect(() => {
    if (activeExam && examMode === 'timed' && secondsLeft === 0 && !isSubmitted) {
      handleSubmitExam();
    }
  }, [secondsLeft, activeExam, examMode, isSubmitted]);

  const handleSubmitExam = () => {
    if (!activeExam || isSubmitted) return;
    stopSpeaking();
    const total = activeExam.questions.length;
    let correct = 0;
    const wrongItems: Array<{ question: Question; wrongAnswer: string; examTitle: string }> = [];

    for (const q of activeExam.questions) {
      const userAns = answers[q.id] ?? '';
      if (checkQuestionAnswer(q, userAns)) {
        correct += 1;
      } else {
        wrongItems.push({
          question: q,
          wrongAnswer: userAns || '(Chưa trả lời)',
          examTitle: activeExam.title,
        });
      }
    }

    const scoreTen = Number(((correct / total) * 10).toFixed(2));
    const timeSpentSeconds =
      examMode === 'timed'
        ? activeExam.durationMinutes * 60 - secondsLeft
        : 0;

    onCompleteExam(
      {
        examId: activeExam.id,
        scoreTen,
        correctCount: correct,
        totalCount: total,
        completedAt: new Date().toISOString(),
        timeSpentSeconds,
      },
      wrongItems
    );
    setIsSubmitted(true);
  };

  const bestScoresByExam = useMemo(() => {
    const map: Record<string, ExamAttempt> = {};
    for (const attempt of progress.examAttempts) {
      if (!map[attempt.examId] || attempt.scoreTen > map[attempt.examId].scoreTen) {
        map[attempt.examId] = attempt;
      }
    }
    return map;
  }, [progress.examAttempts]);

  // ==========================================
  // VIEW 1: EXAM CATALOG
  // ==========================================
  if (!activeExam) {
    return (
      <div className="space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Bộ Đề thi Cuối kì 1 Tiếng Anh 8
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              6 bộ đề tương tác (144 câu) được biên soạn sát từ 14 đề thi & đề cương Global Success
              2023–2025, đầy đủ đáp án và giải thích chi tiết.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPdfArchive((prev) => !prev)}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <FileText className="h-4 w-4 text-blue-600" />
            <span>
              {showPdfArchive
                ? `Ẩn kho ${PDF_ARCHIVE.length} tài liệu PDF gốc`
                : `Mở kho ${PDF_ARCHIVE.length} tài liệu PDF gốc`}
            </span>
          </button>
        </div>

        {/* Original PDF Archive Drawer */}
        {showPdfArchive && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Thư viện {PDF_ARCHIVE.length} đề thi, đề cương & sổ tay từ vựng PDF gốc
              </h2>
              <p className="text-xs text-slate-500">
                Nhấn vào từng tài liệu để mở bản in PDF đầy đủ trong thẻ mới.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {PDF_ARCHIVE.map((pdf) => (
                <a
                  key={pdf.id}
                  href={pdf.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm transition-colors hover:border-blue-300 hover:bg-blue-50/40"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-900">{pdf.title}</p>
                    <p className="text-xs text-slate-500 tabular-nums">
                      {pdf.category} · {pdf.questionCount}{' '}
                      {pdf.id === 'pdf_15' ? 'mục từ vựng' : 'câu hỏi'}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                </a>
              ))}
            </div>
          </section>
        )}

        {/* 6 Exam Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {ALL_EXAMS.map((exam) => {
            const best = bestScoresByExam[exam.id];
            return (
              <div
                key={exam.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-blue-700">{exam.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exam.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{exam.questions.length} câu</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{exam.durationMinutes} phút</span>
                    </div>
                    {best && (
                      <span className="font-mono font-bold text-emerald-700 tabular-nums">
                        Cao nhất: {best.scoreTen}/10
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg font-bold text-slate-900">{exam.title}</h2>
                  <p className="text-xs font-medium text-slate-500">{exam.sourceLabel}</p>
                  <p className="text-sm leading-relaxed text-slate-600">{exam.description}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() => startExam(exam, 'practice')}
                    className="flex-1 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
                  >
                    Luyện tập (Xem đáp án ngay)
                  </button>
                  <button
                    type="button"
                    onClick={() => startExam(exam, 'timed')}
                    className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
                  >
                    Thi thử tính giờ ({exam.durationMinutes} phút)
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: EXAM RESULT & SKILL ANALYSIS
  // ==========================================
  if (isSubmitted) {
    const total = activeExam.questions.length;
    const correctCount = activeExam.questions.filter((q) =>
      checkQuestionAnswer(q, answers[q.id] ?? '')
    ).length;
    const scoreTen = ((correctCount / total) * 10).toFixed(2);

    const skillBreakdown = activeExam.questions.reduce<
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

    const displayedReview = activeExam.questions.filter((q) =>
      reviewFilter === 'all'
        ? true
        : !checkQuestionAnswer(q, answers[q.id] ?? '')
    );

    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveExam(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Quay lại danh sách bộ đề</span>
          </button>
          <button
            type="button"
            onClick={() => startExam(activeExam, examMode)}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Làm lại đề này</span>
          </button>
        </div>

        {/* Score Summary Card */}
        <section className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <p className="text-xs font-semibold text-blue-700">{activeExam.code} · Kết quả bài làm</p>
            <h1 className="text-2xl font-bold text-slate-900">{activeExam.title}</h1>
            <div className="flex items-baseline gap-3 pt-2">
              <span className="font-mono text-5xl font-extrabold text-slate-900 tabular-nums">
                {scoreTen}
              </span>
              <span className="font-mono text-lg text-slate-400">/ 10 điểm</span>
            </div>
            <p className="text-sm text-slate-600 tabular-nums">
              Đúng <strong className="text-emerald-700">{correctCount}</strong> / {total} câu · Sai{' '}
              <strong className="text-red-600">{total - correctCount}</strong> câu (đã tự động lưu
              vào Sổ tay lỗi sai để bạn ôn lại).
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
              Xem lại lời giải chi tiết từng câu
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
                Tuyệt vời! Bạn không sai câu nào trong đề thi này.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {displayedReview.map((q) => {
                const origIdx = activeExam.questions.findIndex((item) => item.id === q.id);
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

  // ==========================================
  // VIEW 3: ACTIVE EXAM RUNNER (TWO-ZONE)
  // ==========================================
  const currentQuestion = activeExam.questions[currentIdx];
  const answeredCount = activeExam.questions.filter((q) =>
    Boolean(answers[q.id]?.trim())
  ).length;
  const showInstantFeedback =
    examMode === 'practice' && Boolean(checkedIds[currentQuestion.id]);

  const handleAnswerInExam = (val: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: val }));
    if (
      examMode === 'practice' &&
      (currentQuestion.type === 'MCQ' ||
        currentQuestion.type === 'LISTEN_CHOICE' ||
        (currentQuestion.type === 'MATCHING' && val === 'all_matched'))
    ) {
      setCheckedIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Exam Workspace Top Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setActiveExam(null);
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Thoát</span>
          </button>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900">{activeExam.title}</p>
            <p className="text-xs text-slate-500">
              {examMode === 'timed'
                ? 'Chế độ Thi thử · Chấm điểm sau khi nộp bài'
                : 'Chế độ Luyện tập · Hiện giải thích ngay sau mỗi câu'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          {examMode === 'timed' && (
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
            onClick={handleSubmitExam}
            className="h-9 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
          >
            Nộp bài ({answeredCount}/{activeExam.questions.length})
          </button>
        </div>
      </div>

      {/* Two-Zone Exam Body */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Stage: Active Question */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8 space-y-6">
          <QuestionInteractiveCard
            question={currentQuestion}
            indexLabel={`Câu ${currentIdx + 1}/${activeExam.questions.length}`}
            userAnswer={answers[currentQuestion.id] ?? ''}
            onAnswerChange={handleAnswerInExam}
            showFeedback={showInstantFeedback}
            onCheckSingle={
              examMode === 'practice'
                ? () =>
                    setCheckedIds((prev) => ({
                      ...prev,
                      [currentQuestion.id]: true,
                    }))
                : undefined
            }
          />

          {/* Bottom Question Navigation */}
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

              {currentIdx < activeExam.questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setCurrentIdx((i) => Math.min(activeExam.questions.length - 1, i + 1));
                  }}
                  className="inline-flex h-10 items-center gap-1 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <span>Câu tiếp theo</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-blue-600 px-5 text-xs font-semibold text-white hover:bg-blue-700 whitespace-nowrap shrink-0"
                >
                  <span>Nộp bài & Chấm điểm</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Panel: Question Navigator Grid */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-24 lg:col-span-4 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Danh sách câu hỏi</h3>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {answeredCount}/{activeExam.questions.length} đã làm
            </span>
          </div>

          <div className="grid grid-cols-6 gap-2">
            {activeExam.questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = Boolean(answers[q.id]?.trim());
              const isChecked = examMode === 'practice' && Boolean(checkedIds[q.id]);
              const isCorrect = isChecked && checkQuestionAnswer(q, answers[q.id] ?? '');
              const isFlagged = Boolean(flaggedIds[q.id]);

              let btnStyle = 'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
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
                  className={`relative flex h-9 items-center justify-center rounded-lg border font-mono text-xs tabular-nums transition-all ${btnStyle}`}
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

          <div className="space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
            <div className="flex items-center justify-between">
              <span>Đã trả lời</span>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">
                {answeredCount} câu
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Đánh dấu xem lại</span>
              <span className="font-mono font-semibold text-amber-700 tabular-nums">
                {Object.values(flaggedIds).filter(Boolean).length} câu
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
