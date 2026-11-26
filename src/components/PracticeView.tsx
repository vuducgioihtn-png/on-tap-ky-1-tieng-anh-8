import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  RotateCcw,
  Trash2,
  Play,
  AlertCircle,
} from 'lucide-react';
import { Question, UnitId, UserProgress } from '../types';
import { FOUR_FORMAT_DRILLS } from '../data/quickDrills';
import { UNITS } from '../data/units';
import { checkQuestionAnswer } from '../utils/storage';
import { stopSpeaking } from '../utils/speech';
import { QuestionInteractiveCard } from './QuestionInteractiveCard';

interface PracticeViewProps {
  initialSection?: 'drill' | 'mistakes';
  progress: UserProgress;
  onRecordAnswer: (
    question: Question,
    isCorrect: boolean,
    userAnswer: string,
    sourceTitle: string
  ) => void;
  onResolveMistake: (questionId: string) => void;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  initialSection = 'drill',
  progress,
  onRecordAnswer,
  onResolveMistake,
}) => {
  const [section, setSection] = useState<'drill' | 'mistakes'>(initialSection);

  // 4-Format Drill Configuration
  const [unitFilter, setUnitFilter] = useState<UnitId | 'all'>('all');
  const [countOption, setCountOption] = useState<4 | 8 | 12 | 24>(8);
  const [sessionQuestions, setSessionQuestions] = useState<Question[] | null>(null);
  const [sessionIdx, setSessionIdx] = useState(0);
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, string>>({});
  const [sessionChecked, setSessionChecked] = useState<Record<string, boolean>>({});
  const [sessionFinished, setSessionFinished] = useState(false);

  // Mistake review interactive retry state
  const [mistakeRetryAnswers, setMistakeRetryAnswers] = useState<Record<string, string>>({});
  const [mistakeRetryChecked, setMistakeRetryChecked] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  const mistakeList = useMemo(
    () =>
      Object.values(progress.mistakes).sort(
        (a, b) => new Date(b.lastWrongAt).getTime() - new Date(a.lastWrongAt).getTime()
      ),
    [progress.mistakes]
  );

  const startDrillSession = () => {
    stopSpeaking();
    const pool =
      unitFilter === 'all'
        ? FOUR_FORMAT_DRILLS
        : FOUR_FORMAT_DRILLS.filter((q) => q.unit === unitFilter);

    const limit = unitFilter === 'all' ? Math.min(countOption, pool.length) : pool.length;

    // Ensure balanced distribution across the 4 types (FILL_BLANK, REARRANGE, LISTEN_CHOICE, MATCHING)
    const byType: Record<string, Question[]> = {
      FILL_BLANK: pool.filter((q) => q.type === 'FILL_BLANK'),
      REARRANGE: pool.filter((q) => q.type === 'REARRANGE'),
      LISTEN_CHOICE: pool.filter((q) => q.type === 'LISTEN_CHOICE'),
      MATCHING: pool.filter((q) => q.type === 'MATCHING'),
    };

    const selected: Question[] = [];
    const order = ['FILL_BLANK', 'REARRANGE', 'LISTEN_CHOICE', 'MATCHING'];
    let round = 0;
    while (selected.length < limit) {
      let addedAny = false;
      for (const typeKey of order) {
        const list = byType[typeKey];
        if (list[round] && selected.length < limit) {
          selected.push(list[round]);
          addedAny = true;
        }
      }
      if (!addedAny) break;
      round += 1;
    }

    setSessionQuestions(selected);
    setSessionIdx(0);
    setSessionAnswers({});
    setSessionChecked({});
    setSessionFinished(false);
  };

  const handleSubmitDrillQuestion = (q: Question, ans: string) => {
    if (sessionChecked[q.id]) return;
    const isRight = checkQuestionAnswer(q, ans);
    setSessionChecked((prev) => ({ ...prev, [q.id]: true }));
    onRecordAnswer(q, isRight, ans, `Luyện nhanh 4 dạng · Unit ${q.unit}`);
  };

  return (
    <div className="space-y-8">
      {/* Header & Section Switch */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Luyện nhanh 4 Dạng bài & Sổ tay Lỗi sai
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Rèn phản xạ đều 4 kỹ năng: Điền từ, Sắp xếp câu, Nghe hiểu và Ghép cặp từ vựng.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setSection('drill')}
            className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              section === 'drill'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Luyện nhanh 4 dạng
          </button>
          <button
            type="button"
            onClick={() => setSection('mistakes')}
            className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
              section === 'mistakes'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sổ tay lỗi sai ({mistakeList.length})
          </button>
        </div>
      </div>

      {/* SECTION A: MIXED 4-FORMAT DRILL */}
      {section === 'drill' && (
        <>
          {!sessionQuestions ? (
            <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Thiết lập phiên luyện tập tương tác
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Hệ thống tự động phân bổ đều 4 dạng bài: Điền từ (Fill-in-blank), Sắp xếp câu
                  (Rearrange), Nghe hiểu (Listen & Choice) và Ghép cặp từ vựng (Matching).
                </p>
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-semibold text-slate-600">
                  1. Chọn phạm vi kiến thức
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setUnitFilter('all')}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      unitFilter === 'all'
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    Tổng hợp 6 Unit
                  </button>
                  {UNITS.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setUnitFilter(u.id)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        unitFilter === u.id
                          ? 'border-blue-600 bg-blue-50 text-blue-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      Unit {u.id}: {u.title}
                    </button>
                  ))}
                </div>
              </div>

              {unitFilter === 'all' && (
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-slate-600">
                    2. Chọn số lượng câu hỏi
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {([4, 8, 12, 24] as const).map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setCountOption(cnt)}
                        className={`rounded-xl border px-4 py-2 font-mono text-xs font-semibold tabular-nums transition-colors ${
                          countOption === cnt
                            ? 'border-blue-600 bg-blue-50 text-blue-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {cnt} câu ({cnt / 4} mỗi dạng)
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={startDrillSession}
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <Play className="h-4 w-4" />
                  <span>Bắt đầu phiên luyện nhanh</span>
                </button>
              </div>
            </div>
          ) : sessionFinished ? (
            <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-5">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h2 className="text-2xl font-bold text-slate-900">
                Hoàn thành phiên luyện tập 4 dạng bài!
              </h2>
              <p className="text-sm text-slate-600 tabular-nums">
                Bạn đã trả lời đúng{' '}
                <strong className="font-mono text-emerald-700">
                  {
                    sessionQuestions.filter((q) =>
                      checkQuestionAnswer(q, sessionAnswers[q.id] ?? '')
                    ).length
                  }
                  /{sessionQuestions.length}
                </strong>{' '}
                câu hỏi. Các câu chưa chính xác đã được lưu vào Sổ tay lỗi sai.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={startDrillSession}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Luyện phiên mới</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSessionQuestions(null)}
                  className="h-10 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Đổi cấu hình Unit
                </button>
              </div>
            </div>
          ) : (
            (() => {
              const q = sessionQuestions[sessionIdx];
              const isChecked = Boolean(sessionChecked[q.id]);
              return (
                <div className="mx-auto max-w-3xl space-y-5">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-800 tabular-nums">
                      Tiến độ: {sessionIdx + 1} / {sessionQuestions.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        stopSpeaking();
                        setSessionQuestions(null);
                      }}
                      className="font-semibold text-slate-600 hover:text-slate-900"
                    >
                      Dừng phiên này
                    </button>
                  </div>

                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all duration-300"
                      style={{
                        width: `${((sessionIdx + 1) / sessionQuestions.length) * 100}%`,
                      }}
                    />
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
                    <QuestionInteractiveCard
                      question={q}
                      indexLabel={`Câu ${sessionIdx + 1}/${sessionQuestions.length}`}
                      userAnswer={sessionAnswers[q.id] ?? ''}
                      onAnswerChange={(val) => {
                        setSessionAnswers((prev) => ({ ...prev, [q.id]: val }));
                        if (
                          q.type === 'MCQ' ||
                          q.type === 'LISTEN_CHOICE' ||
                          (q.type === 'MATCHING' && val === 'all_matched')
                        ) {
                          handleSubmitDrillQuestion(q, val);
                        }
                      }}
                      showFeedback={isChecked}
                      onCheckSingle={() =>
                        handleSubmitDrillQuestion(q, sessionAnswers[q.id] ?? '')
                      }
                    />

                    {isChecked && (
                      <div className="flex justify-end border-t border-slate-100 pt-4">
                        {sessionIdx < sessionQuestions.length - 1 ? (
                          <button
                            type="button"
                            onClick={() => {
                              stopSpeaking();
                              setSessionIdx((i) => i + 1);
                            }}
                            className="h-10 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-slate-800"
                          >
                            Câu tiếp theo →
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              stopSpeaking();
                              setSessionFinished(true);
                            }}
                            className="h-10 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700"
                          >
                            Xem tổng kết phiên
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })()
          )}
        </>
      )}

      {/* SECTION B: MISTAKE NOTEBOOK */}
      {section === 'mistakes' && (
        <div className="space-y-5">
          {mistakeList.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900">
                Sổ tay lỗi sai đang trống
              </h2>
              <p className="mx-auto max-w-md text-sm text-slate-600">
                Mỗi khi bạn trả lời nhầm trong Bộ đề thi hoặc Luyện nhanh, câu hỏi sẽ tự động lưu
                tại đây để bạn làm lại cho đến khi thuộc chắc.
              </p>
              <button
                type="button"
                onClick={() => setSection('drill')}
                className="mt-2 inline-flex h-10 items-center rounded-xl bg-blue-600 px-5 text-xs font-semibold text-white hover:bg-blue-700"
              >
                Luyện nhanh ngay
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
                <span>
                  Làm đúng lại từng câu bên dưới để xóa khỏi danh sách cần ôn tập.
                </span>
              </div>

              {mistakeList.map((record) => {
                const retryVal = mistakeRetryAnswers[record.questionId] ?? '';
                const isChecked = Boolean(mistakeRetryChecked[record.questionId]);
                const nowCorrect =
                  isChecked && checkQuestionAnswer(record.question, retryVal);

                return (
                  <div
                    key={record.questionId}
                    className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs text-slate-500">
                      <span>
                        Nguồn: <strong className="text-slate-700">{record.examTitle}</strong> · Sai{' '}
                        <span className="font-mono font-semibold text-red-600 tabular-nums">
                          {record.wrongCount}
                        </span>{' '}
                        lần (lần gần nhất chọn: "{record.wrongAnswer}")
                      </span>
                      <button
                        type="button"
                        onClick={() => onResolveMistake(record.questionId)}
                        className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-emerald-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Đánh dấu đã hiểu</span>
                      </button>
                    </div>

                    <QuestionInteractiveCard
                      question={record.question}
                      userAnswer={retryVal}
                      onAnswerChange={(val) => {
                        setMistakeRetryAnswers((prev) => ({
                          ...prev,
                          [record.questionId]: val,
                        }));
                        if (
                          record.question.type === 'MCQ' ||
                          record.question.type === 'LISTEN_CHOICE' ||
                          (record.question.type === 'MATCHING' && val === 'all_matched')
                        ) {
                          setMistakeRetryChecked((prev) => ({
                            ...prev,
                            [record.questionId]: true,
                          }));
                        }
                      }}
                      showFeedback={isChecked}
                      onCheckSingle={() =>
                        setMistakeRetryChecked((prev) => ({
                          ...prev,
                          [record.questionId]: true,
                        }))
                      }
                    />

                    {nowCorrect && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => onResolveMistake(record.questionId)}
                          className="h-9 rounded-lg bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700"
                        >
                          Đã làm đúng — Xóa khỏi sổ tay lỗi sai
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
