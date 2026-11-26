import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Volume2,
  FileText,
  ExternalLink,
  RotateCcw,
  HelpCircle,
  Eye,
  BookOpen,
  ArrowRight,
} from 'lucide-react';
import {
  OUTLINE_EXERCISES,
  OUTLINE_SYLLABUS,
  OutlineExerciseGroup,
  OutlineMainSectionId,
  OutlineQuestion,
  STANDALONE_OUTLINE_PDF_HREF,
  TOTAL_OUTLINE_QUESTIONS,
} from '../data/studyOutlineData';
import { normalizeAnswer } from '../utils/storage';
import { speakEnglish } from '../utils/speech';
import { RichText } from './RichText';

type OutlineTab = 'syllabus' | OutlineMainSectionId;

interface OutlineSavedState {
  singleAnswers: Record<string, string>;
  multiAnswers: Record<string, string[]>;
  checkedIds: Record<string, boolean>;
}

const OUTLINE_STORAGE_KEY = 'eng8_standalone_outline_v1';
const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const ARTICLE_CHOICES = ['a', 'an', 'the', '0'];

function loadOutlineState(): OutlineSavedState {
  if (typeof window === 'undefined') {
    return { singleAnswers: {}, multiAnswers: {}, checkedIds: {} };
  }
  try {
    const raw = window.localStorage.getItem(OUTLINE_STORAGE_KEY);
    if (!raw) return { singleAnswers: {}, multiAnswers: {}, checkedIds: {} };
    const parsed = JSON.parse(raw) as Partial<OutlineSavedState>;
    return {
      singleAnswers: parsed.singleAnswers ?? {},
      multiAnswers: parsed.multiAnswers ?? {},
      checkedIds: parsed.checkedIds ?? {},
    };
  } catch {
    return { singleAnswers: {}, multiAnswers: {}, checkedIds: {} };
  }
}

function stripUnderlineMarkup(text: string): string {
  return text.replace(/\[u\]|\[\/u\]/g, '');
}

function isOutlineQuestionCorrect(
  q: OutlineQuestion,
  singleAns: string | undefined,
  multiAns: string[] | undefined
): boolean {
  if (q.format === 'mcq') {
    return Boolean(singleAns && q.correctAnswer && singleAns === q.correctAnswer);
  }
  if (q.format === 'fill') {
    const val = (singleAns ?? '').trim();
    if (!val || !q.correctAnswer) return false;
    const norm = normalizeAnswer(val);
    if (norm === normalizeAnswer(q.correctAnswer)) return true;
    return Boolean(q.acceptableAnswers?.some((a) => normalizeAnswer(a) === norm));
  }
  if ((q.format === 'multi_fill' || q.format === 'article_pair') && q.blanks) {
    const arr = multiAns ?? [];
    return q.blanks.every((blank, idx) => {
      const val = (arr[idx] ?? '').trim();
      if (!val) return false;
      const norm = normalizeAnswer(val);
      if (norm === normalizeAnswer(blank.correct)) return true;
      return Boolean(blank.acceptable?.some((a) => normalizeAnswer(a) === norm));
    });
  }
  return false;
}

function hasUserAttempted(
  q: OutlineQuestion,
  singleAns: string | undefined,
  multiAns: string[] | undefined
): boolean {
  if (q.format === 'mcq' || q.format === 'fill') {
    return Boolean(singleAns?.trim());
  }
  if ((q.format === 'multi_fill' || q.format === 'article_pair') && q.blanks) {
    const arr = multiAns ?? [];
    return q.blanks.every((_, idx) => Boolean(arr[idx]?.trim()));
  }
  return false;
}

export const StudyOutlineView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<OutlineTab>('syllabus');
  const [activeGroupBySection, setActiveGroupBySection] = useState<
    Record<OutlineMainSectionId, string>
  >({
    vocab: 'ol_vocab_u1',
    phonetics: 'ol_phonetics_all',
    grammar: 'ol_gr_ex1',
  });
  const [state, setState] = useState<OutlineSavedState>(() => loadOutlineState());
  const [hintOpenIds, setHintOpenIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(OUTLINE_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const allQuestions = useMemo(
    () => OUTLINE_EXERCISES.flatMap((g) => g.questions),
    []
  );

  const totalCorrectCount = useMemo(
    () =>
      allQuestions.filter(
        (q) =>
          state.checkedIds[q.id] &&
          isOutlineQuestionCorrect(q, state.singleAnswers[q.id], state.multiAnswers[q.id])
      ).length,
    [allQuestions, state]
  );

  const sectionStats = useMemo(() => {
    const calc = (sec: OutlineMainSectionId) => {
      const qs = OUTLINE_EXERCISES.filter((g) => g.section === sec).flatMap((g) => g.questions);
      const correct = qs.filter(
        (q) =>
          state.checkedIds[q.id] &&
          isOutlineQuestionCorrect(q, state.singleAnswers[q.id], state.multiAnswers[q.id])
      ).length;
      return { correct, total: qs.length };
    };
    return {
      vocab: calc('vocab'),
      phonetics: calc('phonetics'),
      grammar: calc('grammar'),
    };
  }, [state]);

  const currentSectionGroups = useMemo(() => {
    if (activeTab === 'syllabus') return [];
    return OUTLINE_EXERCISES.filter((g) => g.section === activeTab);
  }, [activeTab]);

  const activeGroup: OutlineExerciseGroup | undefined = useMemo(() => {
    if (activeTab === 'syllabus') return undefined;
    const wantedId = activeGroupBySection[activeTab];
    return (
      currentSectionGroups.find((g) => g.id === wantedId) ?? currentSectionGroups[0]
    );
  }, [activeTab, activeGroupBySection, currentSectionGroups]);

  const handleSingleChange = (q: OutlineQuestion, value: string, autoCheck = false) => {
    setState((prev) => ({
      ...prev,
      singleAnswers: { ...prev.singleAnswers, [q.id]: value },
      checkedIds: autoCheck ? { ...prev.checkedIds, [q.id]: true } : prev.checkedIds,
    }));
  };

  const handleMultiChange = (qId: string, blankIdx: number, value: string, totalBlanks: number) => {
    setState((prev) => {
      const existing = prev.multiAnswers[qId]
        ? [...prev.multiAnswers[qId]]
        : Array.from({ length: totalBlanks }, () => '');
      existing[blankIdx] = value;
      return {
        ...prev,
        multiAnswers: { ...prev.multiAnswers, [qId]: existing },
      };
    });
  };

  const handleCheckQuestion = (qId: string) => {
    setState((prev) => ({
      ...prev,
      checkedIds: { ...prev.checkedIds, [qId]: true },
    }));
  };

  const handleCheckGroup = (group: OutlineExerciseGroup) => {
    setState((prev) => {
      const nextChecked = { ...prev.checkedIds };
      for (const q of group.questions) {
        nextChecked[q.id] = true;
      }
      return { ...prev, checkedIds: nextChecked };
    });
  };

  const handleResetGroup = (group: OutlineExerciseGroup) => {
    setState((prev) => {
      const nextSingle = { ...prev.singleAnswers };
      const nextMulti = { ...prev.multiAnswers };
      const nextChecked = { ...prev.checkedIds };
      for (const q of group.questions) {
        delete nextSingle[q.id];
        delete nextMulti[q.id];
        delete nextChecked[q.id];
      }
      return {
        singleAnswers: nextSingle,
        multiAnswers: nextMulti,
        checkedIds: nextChecked,
      };
    });
  };

  const handleResetAll = () => {
    setState({ singleAnswers: {}, multiAnswers: {}, checkedIds: {} });
    setHintOpenIds({});
  };

  const getGroupScore = (group: OutlineExerciseGroup) => {
    let checked = 0;
    let correct = 0;
    for (const q of group.questions) {
      if (state.checkedIds[q.id]) {
        checked += 1;
        if (isOutlineQuestionCorrect(q, state.singleAnswers[q.id], state.multiAnswers[q.id])) {
          correct += 1;
        }
      }
    }
    return { checked, correct, total: group.questions.length };
  };

  const overallPct = Math.round((totalCorrectCount / TOTAL_OUTLINE_QUESTIONS) * 100);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="space-y-5 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-blue-700">
              Bộ Đề cương Độc lập · Global Success 8 (Trang 1–8)
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {OUTLINE_SYLLABUS.title}
            </h1>
            <p className="text-sm text-slate-600">
              {OUTLINE_SYLLABUS.subtitle} — Đầy đủ Phần A (Nội dung ôn tập) và Phần B ({TOTAL_OUTLINE_QUESTIONS} câu bài tập tương tác chấm điểm ngay).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={STANDALONE_OUTLINE_PDF_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <FileText className="h-4 w-4 text-blue-600" />
              <span>Mở PDF gốc (8 trang)</span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
            </a>
            {Object.keys(state.checkedIds).length > 0 && (
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Làm lại từ đầu</span>
              </button>
            )}
          </div>
        </div>

        {/* Progress bar + Main 4-tab switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1">
            {[
              { id: 'syllabus', label: 'A. Nội dung ôn tập' },
              {
                id: 'vocab',
                label: `B.I. Từ vựng (${sectionStats.vocab.correct}/${sectionStats.vocab.total})`,
              },
              {
                id: 'phonetics',
                label: `B.II. Ngữ âm (${sectionStats.phonetics.correct}/${sectionStats.phonetics.total})`,
              },
              {
                id: 'grammar',
                label: `B.III. Ngữ pháp (${sectionStats.grammar.correct}/${sectionStats.grammar.total})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as OutlineTab)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  activeTab === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
              Hoàn thành đúng: <strong className="text-emerald-700">{totalCorrectCount}</strong> /{' '}
              {TOTAL_OUTLINE_QUESTIONS} câu ({overallPct}%)
            </span>
            <div className="hidden h-2 w-28 overflow-hidden rounded-full bg-slate-200 sm:block">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${overallPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* TAB 1: PART A — NỘI DUNG ÔN TẬP (TRANG 1–2)                        */}
      {/* =================================================================== */}
      {activeTab === 'syllabus' && (
        <div className="space-y-8">
          {/* A.I. Từ vựng */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-mono font-semibold text-blue-700">Phần A · Mục I · Trang 1</p>
                <h2 className="mt-0.5 text-xl font-bold text-slate-900">I. Từ vựng trọng tâm (Unit 1 – Unit 6)</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('vocab')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap"
              >
                <span>Làm 31 câu bài tập Từ vựng</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {OUTLINE_SYLLABUS.vocabUnits.map((u) => (
                <div
                  key={u.unit}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2"
                >
                  <p className="font-mono text-xs font-semibold text-blue-700">{u.unit}</p>
                  <h3 className="text-sm font-bold text-slate-900">{u.title}</h3>
                  <ul className="space-y-1 text-xs leading-relaxed text-slate-600">
                    {u.points.map((pt, idx) => (
                      <li key={idx}>• {pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* A.II. Ngữ âm */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-mono font-semibold text-blue-700">Phần A · Mục II · Trang 1</p>
                <h2 className="mt-0.5 text-xl font-bold text-slate-900">II. Ngữ âm — 6 cặp âm trọng tâm</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('phonetics')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap"
              >
                <span>Làm 20 câu bài tập Ngữ âm</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {OUTLINE_SYLLABUS.phoneticPairs.map((pair) => (
                <div
                  key={pair.index}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-slate-900">
                      {pair.index}. {pair.sounds}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {pair.samples.map((s) => (
                      <button
                        key={s.word}
                        type="button"
                        onClick={() => speakEnglish(s.word, { rate: 0.88 })}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5 text-blue-600" />
                        <span>{s.word}</span>
                        <span className="font-mono font-normal text-slate-500">{s.ipa}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">{pair.tip}</p>
                </div>
              ))}
            </div>
          </section>

          {/* A.III. Ngữ pháp */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-mono font-semibold text-blue-700">Phần A · Mục III · Trang 1–2</p>
                <h2 className="mt-0.5 text-xl font-bold text-slate-900">III. Ngữ pháp — 8 điểm kiến thức cốt lõi</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('grammar')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap"
              >
                <span>Làm 8 bài tập Ngữ pháp (46 câu)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              {OUTLINE_SYLLABUS.grammarPoints.map((gp) => (
                <div
                  key={gp.index}
                  className="flex flex-col gap-1 px-4 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <p className="text-sm font-semibold text-slate-900">
                    <span className="mr-2 font-mono text-xs text-blue-700">0{gp.index}.</span>
                    {gp.title}
                  </p>
                  <p className="font-mono text-xs text-slate-600 sm:text-right">{gp.formula}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-xs text-slate-500">
                Đã nắm rõ phạm vi ôn tập Phần A? Chuyển ngay sang Phần B để thực hành trọn bộ {TOTAL_OUTLINE_QUESTIONS} câu hỏi.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('vocab')}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                <span>Bắt đầu làm Bài tập Phần B</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2–4: PART B — INTERACTIVE EXERCISES                            */}
      {/* =================================================================== */}
      {activeTab !== 'syllabus' && activeGroup && (
        <div className="space-y-6">
          {/* Sub-exercise navigation pills (when a section has multiple exercises) */}
          {currentSectionGroups.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5">
              {currentSectionGroups.map((g) => {
                const stats = getGroupScore(g);
                const isSelected = g.id === activeGroup.id;
                const isDone = stats.correct === stats.total && stats.total > 0;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() =>
                      setActiveGroupBySection((prev) => ({
                        ...prev,
                        [activeTab]: g.id,
                      }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      isSelected
                        ? 'bg-slate-900 text-white'
                        : isDone
                        ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span>{g.shortTitle}</span>
                    {stats.checked > 0 && (
                      <span
                        className={`font-mono text-[11px] ${
                          isSelected ? 'text-slate-300' : 'text-emerald-700'
                        }`}
                      >
                        · {stats.correct}/{stats.total}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Active Exercise Card Header */}
          {(() => {
            const gStats = getGroupScore(activeGroup);
            const allChecked = gStats.checked === gStats.total;
            return (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
                  <div className="space-y-1">
                    <p className="font-mono text-xs font-semibold text-blue-700">
                      {activeGroup.pageLabel} · {activeGroup.questions.length} câu hỏi
                    </p>
                    <h2 className="text-xl font-bold text-slate-900">{activeGroup.title}</h2>
                    <p className="text-sm font-medium text-slate-600">{activeGroup.instruction}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {gStats.checked > 0 && (
                      <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums mr-1">
                        Đúng <strong className="text-emerald-700">{gStats.correct}</strong>/
                        {gStats.total}
                      </span>
                    )}
                    {!allChecked && (
                      <button
                        type="button"
                        onClick={() => handleCheckGroup(activeGroup)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Chấm & Xem đáp án cả mục</span>
                      </button>
                    )}
                    {gStats.checked > 0 && (
                      <button
                        type="button"
                        onClick={() => handleResetGroup(activeGroup)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Làm lại mục này</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Optional Word Bank (Exercise 7) */}
                {activeGroup.wordBank && (
                  <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 space-y-2">
                    <p className="text-xs font-semibold text-blue-900">
                      Bảng động từ gợi ý (Word bank — dùng với will hoặc won&apos;t):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeGroup.wordBank.map((w) => (
                        <span
                          key={w}
                          className="rounded-lg border border-blue-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-slate-900"
                        >
                          {w}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Optional Context Dialogue / Passage (Exercise 1, Exercise 7) */}
                {activeGroup.contextLines && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <BookOpen className="h-4 w-4 text-blue-600" />
                      <span>{activeGroup.contextTitle ?? 'Ngữ cảnh bài tập'}</span>
                    </div>
                    <div className="space-y-1.5 text-sm leading-relaxed text-slate-800">
                      {activeGroup.contextLines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>
                )}

                {/* Question List */}
                <div className="divide-y divide-slate-200">
                  {activeGroup.questions.map((q) => {
                    const singleVal = state.singleAnswers[q.id] ?? '';
                    const multiVal =
                      state.multiAnswers[q.id] ??
                      Array.from({ length: q.blanks?.length ?? 0 }, () => '');
                    const isChecked = Boolean(state.checkedIds[q.id]);
                    const isCorrect = isChecked
                      ? isOutlineQuestionCorrect(q, singleVal, multiVal)
                      : false;
                    const canCheck = hasUserAttempted(q, singleVal, multiVal);
                    const isPhonetics = activeGroup.section === 'phonetics';

                    return (
                      <div key={q.id} className="py-6 first:pt-1 last:pb-1 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-slate-900">
                            {q.numberLabel}
                          </span>
                          {q.hint && !isChecked && (
                            <button
                              type="button"
                              onClick={() =>
                                setHintOpenIds((prev) => ({
                                  ...prev,
                                  [q.id]: !prev[q.id],
                                }))
                              }
                              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                            >
                              <HelpCircle className="h-3.5 w-3.5" />
                              <span>{hintOpenIds[q.id] ? 'Ẩn gợi ý' : 'Gợi ý'}</span>
                            </button>
                          )}
                        </div>

                        <p className="text-base font-semibold leading-relaxed text-slate-900">
                          <RichText text={q.prompt} />
                        </p>

                        {hintOpenIds[q.id] && q.hint && !isChecked && (
                          <div className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-950">
                            <span className="font-semibold">Gợi ý: </span>
                            {q.hint}
                          </div>
                        )}

                        {/* FORMAT 1: MCQ */}
                        {q.format === 'mcq' && q.options && (
                          <div
                            className={`grid grid-cols-1 gap-2.5 ${
                              q.options.length === 2 ? 'sm:grid-cols-2 max-w-xl' : 'sm:grid-cols-2'
                            }`}
                          >
                            {q.options.map((opt, idx) => {
                              const isSelected = singleVal === opt;
                              const isRight = opt === q.correctAnswer;

                              let style =
                                'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
                              if (isChecked) {
                                if (isRight) {
                                  style =
                                    'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                                } else if (isSelected && !isRight) {
                                  style = 'border-red-400 bg-red-50 text-red-950';
                                } else {
                                  style = 'border-slate-200 bg-white text-slate-400';
                                }
                              } else if (isSelected) {
                                style = 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600';
                              }

                              return (
                                <div key={idx} className="flex items-stretch gap-1.5">
                                  <button
                                    type="button"
                                    disabled={isChecked}
                                    onClick={() => handleSingleChange(q, opt, true)}
                                    className={`flex min-h-[48px] flex-1 items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all ${style}`}
                                  >
                                    <span
                                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold ${
                                        isChecked && isRight
                                          ? 'bg-emerald-600 text-white'
                                          : isChecked && isSelected && !isRight
                                          ? 'bg-red-600 text-white'
                                          : 'bg-slate-100 text-slate-600'
                                      }`}
                                    >
                                      {OPTION_LETTERS[idx] ?? idx + 1}
                                    </span>
                                    <span>
                                      <RichText text={opt} />
                                    </span>
                                  </button>
                                  {isPhonetics && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        speakEnglish(stripUnderlineMarkup(opt), { rate: 0.85 })
                                      }
                                      aria-label={`Nghe phát âm ${stripUnderlineMarkup(opt)}`}
                                      className="flex w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                                    >
                                      <Volume2 className="h-4 w-4" />
                                    </button>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {/* FORMAT 2: SINGLE FILL */}
                        {q.format === 'fill' && (
                          <div className="flex flex-col gap-2.5 sm:flex-row">
                            <input
                              type="text"
                              value={singleVal}
                              disabled={isChecked}
                              onChange={(e) => handleSingleChange(q, e.target.value, false)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && !isChecked && canCheck) {
                                  handleCheckQuestion(q.id);
                                }
                              }}
                              placeholder="Nhập đáp án tiếng Anh..."
                              className="h-11 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:bg-slate-50"
                            />
                            {!isChecked && (
                              <button
                                type="button"
                                disabled={!canCheck}
                                onClick={() => handleCheckQuestion(q.id)}
                                className="h-11 rounded-xl bg-blue-600 px-5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-300 whitespace-nowrap shrink-0"
                              >
                                Kiểm tra
                              </button>
                            )}
                          </div>
                        )}

                        {/* FORMAT 3: ARTICLE PAIR (Exercise 6) */}
                        {q.format === 'article_pair' && q.blanks && (
                          <div className="flex flex-wrap items-center gap-4">
                            {q.blanks.map((blank, bIdx) => {
                              const picked = multiVal[bIdx] ?? '';
                              return (
                                <div
                                  key={bIdx}
                                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
                                >
                                  <span className="font-mono text-xs font-semibold text-slate-600">
                                    Chỗ trống ({bIdx + 1}):
                                  </span>
                                  <div className="flex items-center gap-1">
                                    {ARTICLE_CHOICES.map((choice) => {
                                      const active = picked.toLowerCase() === choice;
                                      const isChoiceRight =
                                        blank.correct.toLowerCase() === choice;
                                      let btnStyle =
                                        'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                                      if (isChecked) {
                                        if (isChoiceRight) {
                                          btnStyle =
                                            'border-emerald-600 bg-emerald-600 text-white font-bold';
                                        } else if (active && !isChoiceRight) {
                                          btnStyle = 'border-red-500 bg-red-500 text-white';
                                        } else {
                                          btnStyle = 'border-slate-200 bg-white text-slate-400';
                                        }
                                      } else if (active) {
                                        btnStyle = 'border-blue-600 bg-blue-600 text-white';
                                      }
                                      return (
                                        <button
                                          key={choice}
                                          type="button"
                                          disabled={isChecked}
                                          onClick={() =>
                                            handleMultiChange(
                                              q.id,
                                              bIdx,
                                              choice,
                                              q.blanks!.length
                                            )
                                          }
                                          className={`min-w-[38px] rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${btnStyle}`}
                                        >
                                          {choice}
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            })}
                            {!isChecked && (
                              <button
                                type="button"
                                disabled={!canCheck}
                                onClick={() => handleCheckQuestion(q.id)}
                                className="h-10 rounded-xl bg-blue-600 px-5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-300 whitespace-nowrap shrink-0"
                              >
                                Kiểm tra
                              </button>
                            )}
                          </div>
                        )}

                        {/* FORMAT 4: MULTI-BLANK INPUTS (Exercise 8) */}
                        {q.format === 'multi_fill' && q.blanks && (
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                            <div
                              className={`grid flex-1 grid-cols-1 gap-3 ${
                                q.blanks.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
                              }`}
                            >
                              {q.blanks.map((blank, bIdx) => (
                                <div key={bIdx} className="space-y-1">
                                  <label className="block text-xs font-medium text-slate-600">
                                    [{bIdx + 1}] {blank.placeholder}
                                  </label>
                                  <input
                                    type="text"
                                    value={multiVal[bIdx] ?? ''}
                                    disabled={isChecked}
                                    onChange={(e) =>
                                      handleMultiChange(
                                        q.id,
                                        bIdx,
                                        e.target.value,
                                        q.blanks!.length
                                      )
                                    }
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' && !isChecked && canCheck) {
                                        handleCheckQuestion(q.id);
                                      }
                                    }}
                                    placeholder={`Đáp án [${bIdx + 1}]...`}
                                    className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:bg-slate-50"
                                  />
                                </div>
                              ))}
                            </div>
                            {!isChecked && (
                              <button
                                type="button"
                                disabled={!canCheck}
                                onClick={() => handleCheckQuestion(q.id)}
                                className="h-10 rounded-xl bg-blue-600 px-5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-300 whitespace-nowrap shrink-0"
                              >
                                Kiểm tra
                              </button>
                            )}
                          </div>
                        )}

                        {/* FEEDBACK & EXPLANATION */}
                        {isChecked && (
                          <div
                            className={`rounded-xl border p-3.5 text-sm ${
                              isCorrect
                                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                                : 'border-red-200 bg-red-50/70 text-red-950'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              {isCorrect ? (
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                              ) : (
                                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                              )}
                              <div className="space-y-1">
                                <p className="font-semibold">
                                  {isCorrect ? 'Chính xác' : 'Cần ôn lại'}
                                  {!isCorrect && (
                                    <span className="font-normal text-slate-700">
                                      {' '}
                                      — Đáp án đúng:{' '}
                                      <strong className="font-semibold text-slate-950">
                                        {q.blanks ? (
                                          q.blanks.map((b) => b.correct).join(' – ')
                                        ) : (
                                          <RichText text={q.correctAnswer ?? ''} />
                                        )}
                                      </strong>
                                    </span>
                                  )}
                                </p>
                                <p className="text-xs leading-relaxed text-slate-700">
                                  {q.explanation}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};
