import React, { useMemo, useState } from 'react';
import {
  Volume2,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Shuffle,
  Search,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { UserProgress, VocabGroup, VocabItem, VocabMastery } from '../types';
import {
  VOCABULARY,
  VOCAB_GROUPS,
  VOCAB_PDF_HREF,
  getVocabGroupLabel,
} from '../data/vocabulary';
import { speakEnglish, stopSpeaking } from '../utils/speech';
import { VocabDictationMode } from './VocabDictationMode';

export type VocabMode = 'flashcard' | 'match' | 'listen' | 'dictation' | 'spelling' | 'list';

interface VocabViewProps {
  initialUnit: VocabGroup | 'all';
  initialMode?: VocabMode;
  progress: UserProgress;
  onUpdateMastery: (vocabId: string, status: VocabMastery) => void;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function maskWord(word: string): string {
  return word
    .split(' ')
    .map((part) => {
      if (part.length <= 2) return part;
      return part
        .split('')
        .map((ch, idx) => (idx === 0 || idx === part.length - 1 || ch === '-' ? ch : '_'))
        .join(' ');
    })
    .join('   ');
}

export const VocabView: React.FC<VocabViewProps> = ({
  initialUnit,
  initialMode = 'flashcard',
  progress,
  onUpdateMastery,
}) => {
  const [selectedUnit, setSelectedUnit] = useState<VocabGroup | 'all'>(initialUnit);
  const [mode, setMode] = useState<VocabMode>(initialMode);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPage, setSelectedPage] = useState<number | 'all'>('all');
  const [masteryFilter, setMasteryFilter] = useState<'all' | 'unmastered' | 'mastered'>('all');

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Matching game state
  const [matchRoundSeed, setMatchRoundSeed] = useState(1);
  const [matchSelectedLeft, setMatchSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchWrongId, setMatchWrongId] = useState<string | null>(null);
  const [matchMistakes, setMatchMistakes] = useState(0);

  // Listening MCQ state
  const [listenIndex, setListenIndex] = useState(0);
  const [listenSelected, setListenSelected] = useState<string | null>(null);
  const [listenScore, setListenScore] = useState({ correct: 0, total: 0 });

  // Spelling trainer state
  const [spellIndex, setSpellIndex] = useState(0);
  const [spellInput, setSpellInput] = useState('');
  const [spellChecked, setSpellChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const scopedWords = useMemo(() => {
    return selectedUnit === 'all'
      ? VOCABULARY
      : VOCABULARY.filter((v) => v.group === selectedUnit);
  }, [selectedUnit]);

  const availablePages = useMemo(() => {
    const pages = Array.from(new Set(scopedWords.map((v) => v.page))).sort((a, b) => a - b);
    return pages;
  }, [scopedWords]);

  const filteredWords = useMemo(() => {
    if (mode !== 'list') return scopedWords;

    const q = searchQuery.toLowerCase().trim();
    return scopedWords.filter((v) => {
      if (selectedPage !== 'all' && v.page !== selectedPage) return false;
      const st = progress.vocabStatus[v.id] ?? 'unseen';
      if (masteryFilter === 'mastered' && st !== 'mastered') return false;
      if (masteryFilter === 'unmastered' && st === 'mastered') return false;
      if (!q) return true;
      return (
        v.word.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        v.ipa.toLowerCase().includes(q) ||
        v.memoryTip.toLowerCase().includes(q) ||
        (v.examRefs ? v.examRefs.toLowerCase().includes(q) : false) ||
        `trang ${v.page}`.includes(q)
      );
    });
  }, [scopedWords, searchQuery, selectedPage, masteryFilter, mode, progress.vocabStatus]);

  const activeGroupMeta = useMemo(
    () => (selectedUnit === 'all' ? null : VOCAB_GROUPS.find((g) => g.id === selectedUnit) ?? null),
    [selectedUnit]
  );

  // Reset indices when group changes
  const handleSelectUnit = (u: VocabGroup | 'all') => {
    setSelectedUnit(u);
    setSelectedPage('all');
    setCardIndex(0);
    setIsFlipped(false);
    setListenIndex(0);
    setListenSelected(null);
    setSpellIndex(0);
    setSpellInput('');
    setSpellChecked('idle');
    setMatchedIds([]);
    setMatchSelectedLeft(null);
    setMatchMistakes(0);
    setMatchRoundSeed((s) => s + 1);
  };

  const masteredInScope = scopedWords.filter(
    (v) => progress.vocabStatus[v.id] === 'mastered'
  ).length;

  const activeWord: VocabItem | undefined =
    scopedWords[cardIndex % Math.max(1, scopedWords.length)];

  // Matching round items (6 pairs)
  const matchItems = useMemo(() => {
    const picked = shuffleArray(scopedWords).slice(0, 6);
    return {
      left: picked,
      right: shuffleArray(picked),
    };
  }, [scopedWords, matchRoundSeed]);

  // Listening MCQ current item & 4 options
  const listenWord = scopedWords[listenIndex % Math.max(1, scopedWords.length)];
  const listenOptions = useMemo(() => {
    if (!listenWord) return [];
    const others = shuffleArray(
      VOCABULARY.filter((v) => v.id !== listenWord.id && v.meaning !== listenWord.meaning)
    ).slice(0, 3);
    return shuffleArray([listenWord, ...others]);
  }, [listenWord?.id]);

  // Spelling current word
  const spellWord = scopedWords[spellIndex % Math.max(1, scopedWords.length)];

  const handleMatchRightClick = (rightItem: VocabItem) => {
    if (!matchSelectedLeft || matchedIds.includes(rightItem.id)) return;
    if (matchSelectedLeft === rightItem.id) {
      const nextMatched = [...matchedIds, rightItem.id];
      setMatchedIds(nextMatched);
      setMatchSelectedLeft(null);
      onUpdateMastery(rightItem.id, 'mastered');
    } else {
      setMatchMistakes((m) => m + 1);
      setMatchWrongId(rightItem.id);
      window.setTimeout(() => setMatchWrongId(null), 450);
    }
  };

  const handleCheckSpelling = () => {
    if (!spellWord || !spellInput.trim()) return;
    const isRight =
      spellInput.trim().toLowerCase() === spellWord.word.toLowerCase();
    setSpellChecked(isRight ? 'correct' : 'wrong');
    if (isRight) {
      onUpdateMastery(spellWord.id, 'mastered');
    } else {
      onUpdateMastery(spellWord.id, 'learning');
    }
  };

  const handleSelectListenOption = (opt: VocabItem) => {
    if (listenSelected || !listenWord) return;
    setListenSelected(opt.id);
    const correct = opt.id === listenWord.id;
    setListenScore((prev) => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1,
    }));
    onUpdateMastery(listenWord.id, correct ? 'mastered' : 'learning');
  };

  const currentStatus = activeWord ? progress.vocabStatus[activeWord.id] ?? 'unseen' : 'unseen';

  return (
    <div className="space-y-8">
      {/* Header & Unit Filter Toolbar */}
      <div className="flex flex-col gap-5 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Phòng ghi nhớ Từ vựng Lớp 8
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Trọn bộ {VOCABULARY.length} mục từ vựng Học kì 1 (Trang 1–15): 207 mục theo chủ đề
              Unit 1–6 & Mở rộng + 229 mục từ trong lời giải đề thi.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="text-sm text-slate-600 tabular-nums">
              Đã thuộc{' '}
              <strong className="font-mono font-bold text-emerald-700">{masteredInScope}</strong> /{' '}
              <span className="font-mono">{scopedWords.length}</span> mục
            </div>
            <a
              href={VOCAB_PDF_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <FileText className="h-3.5 w-3.5 text-blue-600" />
              <span>PDF gốc (Tr.1–15)</span>
              <ExternalLink className="h-3 w-3 text-slate-400" />
            </a>
          </div>
        </div>

        {/* Unit/Group selector + Mode segmented controls */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => handleSelectUnit('all')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  selectedUnit === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tất cả ({VOCABULARY.length})
              </button>
              {VOCAB_GROUPS.map((g) => (
                <button
                  key={String(g.id)}
                  type="button"
                  onClick={() => handleSelectUnit(g.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    selectedUnit === g.id
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {g.shortLabel} ({g.count})
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1">
              {[
                { id: 'flashcard', label: 'Thẻ Flashcard' },
                { id: 'match', label: 'Ghép cặp' },
                { id: 'listen', label: 'Nghe & Chọn' },
                { id: 'dictation', label: 'Nghe & Viết lại' },
                { id: 'spelling', label: 'Gõ chính tả' },
                { id: 'list', label: 'Bảng từ vựng' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setMode(tab.id as VocabMode);
                  }}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    mode === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-500">
            {activeGroupMeta
              ? `Đang ôn: ${activeGroupMeta.title} · ${activeGroupMeta.pageRange} (${activeGroupMeta.count} mục)`
              : `Đang ôn: Toàn bộ Trang 1–15 · 6 Unit + Mở rộng + Từ trong lời giải (${VOCABULARY.length} mục)`}
          </p>
        </div>
      </div>

      {/* MODE 1: FLASHCARD */}
      {mode === 'flashcard' && activeWord && (
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-mono font-semibold text-slate-700 tabular-nums">
                Thẻ {(cardIndex % scopedWords.length) + 1} / {scopedWords.length} ·{' '}
                {getVocabGroupLabel(activeWord)} · Trang {activeWord.page}
              </span>
              <span>
                Trạng thái:{' '}
                <strong
                  className={
                    currentStatus === 'mastered'
                      ? 'text-emerald-700'
                      : currentStatus === 'learning'
                      ? 'text-amber-700'
                      : 'text-slate-600'
                  }
                >
                  {currentStatus === 'mastered'
                    ? 'Đã thuộc lòng'
                    : currentStatus === 'learning'
                    ? 'Đang ôn tập'
                    : 'Chưa học'}
                </strong>
              </span>
            </div>

            {/* Interactive Card Stage */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => setIsFlipped((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  setIsFlipped((prev) => !prev);
                }
              }}
              className="flex min-h-[340px] cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 transition-colors hover:border-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  {isFlipped ? 'Mặt sau · Nghĩa & Mẹo ghi nhớ' : 'Mặt trước · Từ vựng & Phiên âm'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakEnglish(activeWord.word, { rate: 0.92 });
                    }}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-700 whitespace-nowrap shrink-0"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>Nghe chuẩn</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakEnglish(activeWord.word, { rate: 0.68 });
                    }}
                    className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    0.7x
                  </button>
                </div>
              </div>

              {!isFlipped ? (
                <div className="my-10 text-center">
                  <p className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    {activeWord.word}
                  </p>
                  <p className="mt-3 font-mono text-base text-blue-700">
                    {activeWord.ipa} · <span className="italic text-slate-500">{activeWord.partOfSpeech}</span>
                  </p>
                  <p className="mt-6 text-xs text-slate-400">
                    Nhấn vào thẻ hoặc phím Space để lật xem nghĩa và câu ví dụ
                  </p>
                </div>
              ) : (
                <div className="my-6 space-y-5">
                  <div>
                    <p className="text-2xl font-bold text-slate-900">{activeWord.meaning}</p>
                    <p className="mt-1 font-mono text-xs text-slate-500">
                      {activeWord.word} {activeWord.ipa} ({activeWord.partOfSpeech})
                    </p>
                  </div>

                  <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950">
                    <span className="font-semibold">Mẹo nhớ đi thi: </span>
                    {activeWord.memoryTip}
                  </div>

                  <div className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900">{activeWord.exampleEn}</p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakEnglish(activeWord.exampleEn, { rate: 0.92 });
                        }}
                        aria-label="Nghe câu ví dụ"
                        className="rounded-md p-1.5 text-slate-500 hover:bg-white hover:text-blue-600 shrink-0"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-slate-600">{activeWord.exampleVi}</p>
                  </div>

                  {(activeWord.synonym || activeWord.antonym || activeWord.examRefs) && (
                    <div className="flex flex-wrap gap-6 text-xs text-slate-600">
                      {activeWord.examRefs && (
                        <span>
                          Mã đề xuất hiện:{' '}
                          <strong className="font-mono font-semibold text-blue-700">
                            {activeWord.examRefs}
                          </strong>
                        </span>
                      )}
                      {activeWord.synonym && (
                        <span>
                          Đồng nghĩa:{' '}
                          <strong className="font-semibold text-emerald-700">
                            {activeWord.synonym}
                          </strong>
                        </span>
                      )}
                      {activeWord.antonym && (
                        <span>
                          Trái nghĩa:{' '}
                          <strong className="font-semibold text-red-700">
                            {activeWord.antonym}
                          </strong>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <RotateCw className="h-3.5 w-3.5" />
                  Nhấn thẻ để lật mặt
                </span>
                <span>
                  Global Success Lớp 8 · Trang {activeWord.page}
                </span>
              </div>
            </div>

            {/* Navigation & Self-Rating Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCardIndex((i) => (i - 1 + scopedWords.length) % scopedWords.length);
                    setIsFlipped(false);
                  }}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Trước</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCardIndex((i) => (i + 1) % scopedWords.length);
                    setIsFlipped(false);
                  }}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <span>Tiếp theo</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onUpdateMastery(activeWord.id, 'learning');
                    setCardIndex((i) => (i + 1) % scopedWords.length);
                    setIsFlipped(false);
                  }}
                  className="h-10 rounded-xl border border-amber-300 bg-amber-50 px-4 text-sm font-semibold text-amber-900 hover:bg-amber-100 whitespace-nowrap shrink-0"
                >
                  Cần ôn thêm
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onUpdateMastery(activeWord.id, 'mastered');
                    setCardIndex((i) => (i + 1) % scopedWords.length);
                    setIsFlipped(false);
                  }}
                  className="h-10 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0"
                >
                  Đã thuộc lòng
                </button>
              </div>
            </div>
          </div>

          {/* Right Deck List */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">Danh sách thẻ trong nhóm</h3>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {scopedWords.length} mục
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Nhấn trực tiếp để chuyển nhanh tới từ cần ôn
            </p>
            <div className="mt-4 max-h-[380px] space-y-1 overflow-y-auto pr-1">
              {scopedWords.map((w, idx) => {
                const st = progress.vocabStatus[w.id];
                const isCurrent = idx === cardIndex % scopedWords.length;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => {
                      setCardIndex(idx);
                      setIsFlipped(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                      isCurrent
                        ? 'bg-blue-50 font-semibold text-blue-900'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="truncate">{w.word}</span>
                    <span
                      className={`shrink-0 font-medium tabular-nums ${
                        st === 'mastered'
                          ? 'text-emerald-600'
                          : st === 'learning'
                          ? 'text-amber-600'
                          : 'text-slate-400'
                      }`}
                    >
                      {st === 'mastered' ? 'Thuộc' : st === 'learning' ? 'Đang học' : `Tr.${w.page}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: MATCHING GAME */}
      {mode === 'match' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Trò chơi Ghép cặp Từ vựng (6 cặp)
              </h2>
              <p className="mt-0.5 text-sm text-slate-600">
                Chọn 1 từ tiếng Anh bên trái, sau đó chọn nghĩa tiếng Việt tương ứng bên phải.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm text-slate-600 tabular-nums">
                Đúng: <strong className="text-emerald-700">{matchedIds.length}/6</strong> · Nhầm:{' '}
                <strong className="text-red-600">{matchMistakes}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setMatchedIds([]);
                  setMatchSelectedLeft(null);
                  setMatchMistakes(0);
                  setMatchRoundSeed((s) => s + 1);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Bộ mới</span>
              </button>
            </div>
          </div>

          {matchedIds.length === matchItems.left.length ? (
            <div className="my-10 text-center space-y-4">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h3 className="text-xl font-bold text-slate-900">
                Hoàn thành xuất sắc vòng ghép cặp!
              </h3>
              <p className="text-sm text-slate-600">
                Bạn đã ghép đúng toàn bộ 6 từ vựng với {matchMistakes} lần chọn nhầm. Tất cả 6 từ đã
                được đánh dấu là Đã thuộc.
              </p>
              <button
                type="button"
                onClick={() => {
                  setMatchedIds([]);
                  setMatchSelectedLeft(null);
                  setMatchMistakes(0);
                  setMatchRoundSeed((s) => s + 1);
                }}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Shuffle className="h-4 w-4" />
                <span>Chơi vòng tiếp theo</span>
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-500">Cột A · Từ tiếng Anh</p>
                {matchItems.left.map((item) => {
                  const done = matchedIds.includes(item.id);
                  const active = matchSelectedLeft === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={done}
                      onClick={() => {
                        setMatchSelectedLeft(item.id);
                        speakEnglish(item.word, { rate: 0.95 });
                      }}
                      className={`flex min-h-[56px] w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                        done
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          : active
                          ? 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600'
                          : 'border-slate-200 bg-white text-slate-900 hover:border-blue-300'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold">{item.word}</p>
                        <p className="font-mono text-xs text-slate-500">{item.ipa}</p>
                      </div>
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      ) : (
                        <Volume2 className="h-4 w-4 text-slate-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-500">Cột B · Nghĩa Tiếng Việt</p>
                {matchItems.right.map((item) => {
                  const done = matchedIds.includes(item.id);
                  const isWrong = matchWrongId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={done || !matchSelectedLeft}
                      onClick={() => handleMatchRightClick(item)}
                      className={`flex min-h-[56px] w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                        done
                          ? 'border-emerald-200 bg-emerald-50 font-medium text-emerald-800'
                          : isWrong
                          ? 'border-red-500 bg-red-50 text-red-900'
                          : matchSelectedLeft
                          ? 'border-slate-300 bg-white text-slate-900 hover:border-blue-500 hover:bg-blue-50/40'
                          : 'border-slate-200 bg-slate-50 text-slate-500'
                      }`}
                    >
                      <span>{item.meaning}</span>
                      {done && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 3: LISTEN & CHOOSE */}
      {mode === 'listen' && listenWord && (
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-mono font-semibold text-slate-700 tabular-nums">
              Câu {(listenIndex % scopedWords.length) + 1} / {scopedWords.length} ·{' '}
              {getVocabGroupLabel(listenWord)} · Trang {listenWord.page}
            </span>
            <span className="font-mono tabular-nums">
              Đúng: {listenScore.correct}/{listenScore.total}
            </span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center space-y-4">
            <p className="text-sm font-medium text-slate-600">
              Nghe phát âm tiếng Anh và chọn nghĩa Tiếng Việt đúng nhất
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => speakEnglish(listenWord.word, { rate: 0.92 })}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Volume2 className="h-4 w-4" />
                <span>Nghe từ vựng</span>
              </button>
              <button
                type="button"
                onClick={() => speakEnglish(listenWord.exampleEn, { rate: 0.9 })}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Volume2 className="h-4 w-4" />
                <span>Nghe trong câu ví dụ</span>
              </button>
            </div>
            {listenSelected && (
              <p className="pt-2 font-mono text-base font-bold text-slate-900">
                {listenWord.word} <span className="font-normal text-blue-700">{listenWord.ipa}</span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {listenOptions.map((opt, idx) => {
              const isPicked = listenSelected === opt.id;
              const isRight = opt.id === listenWord.id;
              let cls = 'border-slate-200 bg-white text-slate-800 hover:border-blue-400';
              if (listenSelected) {
                if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                else if (isPicked) cls = 'border-red-400 bg-red-50 text-red-900';
                else cls = 'border-slate-200 bg-white text-slate-400';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(listenSelected)}
                  onClick={() => handleSelectListenOption(opt)}
                  className={`flex min-h-[54px] items-center gap-3 rounded-xl border p-4 text-left text-sm transition-all ${cls}`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 font-mono text-xs font-semibold text-slate-600">
                    {['A', 'B', 'C', 'D'][idx]}
                  </span>
                  <span>{opt.meaning}</span>
                </button>
              );
            })}
          </div>

          {listenSelected && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-sm text-slate-700">
                <p className="font-semibold text-slate-900">{listenWord.exampleEn}</p>
                <p className="mt-0.5 text-xs text-slate-600">{listenWord.memoryTip}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setListenSelected(null);
                  setListenIndex((i) => (i + 1) % scopedWords.length);
                }}
                className="h-10 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                Từ tiếp theo →
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 3B: LISTEN & WRITE DICTATION */}
      {mode === 'dictation' && (
        <VocabDictationMode
          scopedWords={scopedWords}
          progress={progress}
          onUpdateMastery={onUpdateMastery}
        />
      )}

      {/* MODE 4: SPELLING FILL-BLANK */}
      {mode === 'spelling' && spellWord && (
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-mono font-semibold text-slate-700 tabular-nums">
              Luyện viết chính tả {(spellIndex % scopedWords.length) + 1} / {scopedWords.length} ·{' '}
              {getVocabGroupLabel(spellWord)} · Trang {spellWord.page}
            </span>
            <button
              type="button"
              onClick={() => speakEnglish(spellWord.word, { rate: 0.85 })}
              className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:text-blue-700"
            >
              <Volume2 className="h-4 w-4" />
              <span>Nghe gợi ý</span>
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-3">
            <p className="text-xs font-medium text-slate-500">Nghĩa tiếng Việt ({spellWord.partOfSpeech})</p>
            <p className="text-2xl font-bold text-slate-900">{spellWord.meaning}</p>
            <p className="font-mono text-lg tracking-wider text-blue-700">
              {maskWord(spellWord.word)}
            </p>
            <p className="text-xs text-slate-500">Phiên âm: {spellWord.ipa}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={spellInput}
              disabled={spellChecked !== 'idle'}
              onChange={(e) => setSpellInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && spellChecked === 'idle') {
                  handleCheckSpelling();
                }
              }}
              placeholder="Gõ chính xác từ hoặc cụm từ tiếng Anh..."
              className="h-12 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
            {spellChecked === 'idle' ? (
              <button
                type="button"
                onClick={handleCheckSpelling}
                disabled={!spellInput.trim()}
                className="h-12 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-slate-300 whitespace-nowrap shrink-0"
              >
                Kiểm tra
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSpellInput('');
                  setSpellChecked('idle');
                  setSpellIndex((i) => (i + 1) % scopedWords.length);
                }}
                className="h-12 rounded-xl bg-slate-900 px-6 text-sm font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                Từ tiếp theo →
              </button>
            )}
          </div>

          {spellChecked !== 'idle' && (
            <div
              className={`rounded-xl border p-4 text-sm ${
                spellChecked === 'correct'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  : 'border-red-200 bg-red-50 text-red-950'
              }`}
            >
              <div className="flex items-start gap-3">
                {spellChecked === 'correct' ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                )}
                <div className="space-y-1">
                  <p className="font-semibold">
                    {spellChecked === 'correct'
                      ? `Chính xác! "${spellWord.word}"`
                      : `Chưa chính xác — Đáp án đúng: "${spellWord.word}"`}
                  </p>
                  <p className="text-slate-700">{spellWord.memoryTip}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 5: FULL SEARCHABLE TABLE */}
      {mode === 'list' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[260px]">
              <div className="relative flex-1 min-w-[240px] max-w-md">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm từ tiếng Anh, nghĩa Việt, phiên âm hoặc mã đề..."
                  className="h-10 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              {availablePages.length > 1 && (
                <select
                  aria-label="Lọc theo trang PDF"
                  value={selectedPage === 'all' ? 'all' : String(selectedPage)}
                  onChange={(e) =>
                    setSelectedPage(e.target.value === 'all' ? 'all' : Number(e.target.value))
                  }
                  className="h-10 rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none"
                >
                  <option value="all">
                    Tất cả trang ({availablePages[0]}–{availablePages[availablePages.length - 1]})
                  </option>
                  {availablePages.map((p) => (
                    <option key={p} value={String(p)}>
                      Trang {p}
                    </option>
                  ))}
                </select>
              )}

              <select
                aria-label="Lọc theo trạng thái thuộc"
                value={masteryFilter}
                onChange={(e) =>
                  setMasteryFilter(e.target.value as 'all' | 'unmastered' | 'mastered')
                }
                className="h-10 rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 focus:border-blue-600 focus:outline-none"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="unmastered">Chưa thuộc</option>
                <option value="mastered">Đã thuộc</option>
              </select>
            </div>

            <p className="font-mono text-xs text-slate-500 tabular-nums">
              Hiển thị {filteredWords.length} / {scopedWords.length} mục
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Từ vựng & Phiên âm</th>
                  <th className="px-4 py-3">Nghĩa tiếng Việt</th>
                  <th className="px-4 py-3">Lưu ý đi thi & Nguồn đề</th>
                  <th className="px-4 py-3 text-right">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredWords.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-10 text-center text-sm text-slate-500">
                      Không tìm thấy mục từ vựng nào khớp với bộ lọc hiện tại.
                    </td>
                  </tr>
                ) : (
                  filteredWords.map((v) => {
                    const st = progress.vocabStatus[v.id] ?? 'unseen';
                    return (
                      <tr key={v.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3.5 align-top">
                          <div className="flex items-start gap-2">
                            <button
                              type="button"
                              onClick={() => speakEnglish(v.word, { rate: 0.92 })}
                              aria-label={`Phát âm ${v.word}`}
                              className="mt-0.5 rounded-md p-1 text-slate-400 hover:bg-blue-50 hover:text-blue-600 shrink-0"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                            <div>
                              <p className="font-semibold text-slate-900">{v.word}</p>
                              <p className="font-mono text-xs text-slate-500">
                                {v.ipa} · {v.partOfSpeech} · {getVocabGroupLabel(v)} · Tr.{v.page}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 align-top font-medium text-slate-800">
                          {v.meaning}
                        </td>
                        <td className="px-4 py-3.5 align-top text-xs leading-relaxed text-slate-600">
                          <p>{v.memoryTip}</p>
                          {v.examRefs && (
                            <p className="mt-1 font-mono text-[11px] text-blue-700">
                              Mã đề: {v.examRefs}
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-3.5 align-top text-right">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateMastery(
                                v.id,
                                st === 'mastered' ? 'learning' : 'mastered'
                              )
                            }
                            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                              st === 'mastered'
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700'
                            }`}
                          >
                            {st === 'mastered' ? 'Đã thuộc' : 'Đánh dấu thuộc'}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
