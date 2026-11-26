import React, { useState } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, Lightbulb } from 'lucide-react';
import { UnitId } from '../types';
import { GRAMMAR_TOPICS } from '../data/grammar';
import { RichText } from './RichText';

interface GrammarViewProps {
  initialUnit?: UnitId | null;
}

export const GrammarView: React.FC<GrammarViewProps> = ({ initialUnit }) => {
  const defaultTopicId =
    (initialUnit
      ? GRAMMAR_TOPICS.find((t) => t.unitId === initialUnit)?.id
      : undefined) ?? GRAMMAR_TOPICS[0].id;

  const [selectedTopicId, setSelectedTopicId] = useState<string>(defaultTopicId);
  const [miniAnswers, setMiniAnswers] = useState<Record<string, string>>({});

  React.useEffect(() => {
    if (initialUnit) {
      const matched = GRAMMAR_TOPICS.find((t) => t.unitId === initialUnit);
      if (matched) setSelectedTopicId(matched.id);
    }
  }, [initialUnit]);

  const topic =
    GRAMMAR_TOPICS.find((t) => t.id === selectedTopicId) ?? GRAMMAR_TOPICS[0];

  const answeredInTopic = topic.miniQuiz.filter((q) => Boolean(miniAnswers[q.id])).length;
  const correctInTopic = topic.miniQuiz.filter(
    (q) => miniAnswers[q.id] === q.correctAnswer
  ).length;

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Sơ đồ Ngữ pháp & Phát âm Trực quan
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          7 chuyên đề cốt lõi Học kì 1 được trình bày thành bảng công thức ngắn gọn, lỗi bẫy hay gặp
          và bài kiểm tra nhanh 4 câu ngay bên dưới.
        </p>
      </div>

      {/* Two-Zone Studio Layout */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left Navigation Deck */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-3 lg:sticky lg:top-24 lg:col-span-4">
          <p className="px-3 py-2 text-xs font-semibold text-slate-500">
            Chọn chuyên đề ôn tập (7 mục)
          </p>
          <div className="space-y-1">
            {GRAMMAR_TOPICS.map((t, index) => {
              const isActive = t.id === topic.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTopicId(t.id)}
                  className={`flex w-full flex-col rounded-xl px-3.5 py-3 text-left transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`text-xs font-medium ${
                      isActive ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    0{index + 1}. {t.unitLabel}
                  </span>
                  <span className="mt-0.5 text-sm font-semibold leading-snug">{t.title}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Interactive Concept Stage */}
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-semibold text-blue-700">{topic.unitLabel}</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                {topic.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{topic.summary}</p>
            </div>

            {/* Golden Rule Key Takeaway */}
            <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-blue-950">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
              <p className="leading-relaxed font-medium">{topic.keyTakeaway}</p>
            </div>

            {/* Visual Formula Board */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-900">Bảng công thức ghi nhớ nhanh</h3>
              <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200">
                {topic.rules.map((rule, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-3 bg-white p-4 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-3">
                      <p className="text-sm font-bold text-slate-900">{rule.label}</p>
                    </div>
                    <div className="space-y-1.5 sm:col-span-9">
                      <p className="rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs font-semibold text-slate-900">
                        {rule.formula}
                      </p>
                      <p className="text-sm text-slate-800">
                        <span className="font-medium text-slate-500">Ví dụ: </span>
                        {rule.example}
                      </p>
                      <p className="text-xs text-slate-500">{rule.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Common Exam Traps */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Bẫy đề thi hay gặp (Tránh mất điểm oan)
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {topic.traps.map((trap, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-sm"
                  >
                    <div className="flex items-start gap-2 text-red-700">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span className="line-through">{trap.wrong}</span>
                    </div>
                    <div className="flex items-start gap-2 font-semibold text-emerald-800">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{trap.right}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600">{trap.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive 4-Question Mini-Check */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Kiểm tra hiểu bài ngay (4 câu trích từ đề thi thật)
                </h3>
                <p className="text-xs text-slate-500">
                  Chọn đáp án để xem giải thích chi tiết tức thì
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-semibold text-slate-700 tabular-nums">
                  {correctInTopic}/{topic.miniQuiz.length} đúng
                </span>
                {answeredInTopic > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const next = { ...miniAnswers };
                      for (const q of topic.miniQuiz) delete next[q.id];
                      setMiniAnswers(next);
                    }}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-5">
              {topic.miniQuiz.map((q, qIdx) => {
                const picked = miniAnswers[q.id];
                const isDone = Boolean(picked);
                const isRight = picked === q.correctAnswer;

                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3"
                  >
                    <p className="text-sm font-semibold text-slate-900">
                      <span className="mr-2 font-mono text-blue-700">Câu {qIdx + 1}.</span>
                      <RichText text={q.prompt} />
                    </p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt) => {
                        const isSelected = picked === opt;
                        const isCorrectOpt = opt === q.correctAnswer;
                        let style =
                          'border-slate-200 bg-white text-slate-800 hover:border-blue-400';
                        if (isDone) {
                          if (isCorrectOpt)
                            style = 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-950';
                          else if (isSelected)
                            style = 'border-red-400 bg-red-50 text-red-900';
                          else style = 'border-slate-200 bg-white text-slate-400';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={isDone}
                            onClick={() =>
                              setMiniAnswers((prev) => ({ ...prev, [q.id]: opt }))
                            }
                            className={`rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {isDone && (
                      <p
                        className={`text-xs leading-relaxed ${
                          isRight ? 'text-emerald-800' : 'text-red-800'
                        }`}
                      >
                        <strong>{isRight ? 'Chính xác: ' : `Đáp án đúng là "${q.correctAnswer}": `}</strong>
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
