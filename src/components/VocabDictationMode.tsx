import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Lightbulb,
  RotateCcw,
  Shuffle,
  Volume2,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import { UserProgress, VocabItem, VocabMastery } from '../types';
import { getVocabGroupLabel } from '../data/vocabulary';
import { isSpeechSupported, speakEnglish, stopSpeaking } from '../utils/speech';

interface VocabDictationModeProps {
  scopedWords: VocabItem[];
  progress: UserProgress;
  onUpdateMastery: (vocabId: string, status: VocabMastery) => void;
}

type CheckState = 'idle' | 'correct' | 'wrong' | 'revealed';

interface SessionEntry {
  word: VocabItem;
  typed: string;
  outcome: 'correct' | 'wrong' | 'revealed';
  timestamp: number;
}

function shuffleItems<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeDictation(str: string): string {
  return str.trim().replace(/\s+/g, ' ').toLowerCase();
}

function maskDictationWord(word: string): string {
  return word
    .split(' ')
    .map((part) => {
      if (part.length <= 2) return part;
      return part
        .split('')
        .map((ch, idx) =>
          idx === 0 || idx === part.length - 1 || ch === '-' || ch === "'" ? ch : '_'
        )
        .join(' ');
    })
    .join('   ');
}

function countStructure(word: string): { wordCount: number; letterCount: number } {
  const parts = word.trim().split(/\s+/).filter(Boolean);
  const letters = word.replace(/\s+/g, '').length;
  return { wordCount: parts.length, letterCount: letters };
}

interface DiffChar {
  expectedChar: string;
  typedChar: string | null;
  match: boolean;
}

function buildCharComparison(expected: string, typedRaw: string): {
  cells: DiffChar[];
  extraTyped: string;
} {
  const typedNorm = typedRaw.trim().replace(/\s+/g, ' ');
  const cells: DiffChar[] = [];
  for (let i = 0; i < expected.length; i++) {
    const expCh = expected[i];
    const typCh = i < typedNorm.length ? typedNorm[i] : null;
    const isMatch = typCh !== null && typCh.toLowerCase() === expCh.toLowerCase();
    cells.push({
      expectedChar: expCh,
      typedChar: typCh,
      match: isMatch,
    });
  }
  const extraTyped = typedNorm.length > expected.length ? typedNorm.slice(expected.length) : '';
  return { cells, extraTyped };
}

export const VocabDictationMode: React.FC<VocabDictationModeProps> = ({
  scopedWords,
  progress,
  onUpdateMastery,
}) => {
  const speechAvailable = isSpeechSupported();

  // Session settings
  const [autoPlay, setAutoPlay] = useState(true);
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);

  // Queue state
  const [queue, setQueue] = useState<VocabItem[]>(scopedWords);
  const [isReviewWrongMode, setIsReviewWrongMode] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionCompleted, setSessionCompleted] = useState(false);

  // Active word interaction state
  const [userInput, setUserInput] = useState('');
  const [checkState, setCheckState] = useState<CheckState>('idle');
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2>(0);
  const [speakingTarget, setSpeakingTarget] = useState<'none' | 'word' | 'slow' | 'example'>('none');

  // Session telemetry & history
  const [stats, setStats] = useState({ correct: 0, total: 0, streak: 0, bestStreak: 0 });
  const [history, setHistory] = useState<SessionEntry[]>([]);
  const [wrongIds, setWrongIds] = useState<string[]>([]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  // Compute base pool when unit filter or onlyUnmastered toggle changes
  const computeBasePool = useCallback(
    (unmasteredOnly: boolean) => {
      if (!unmasteredOnly) return scopedWords;
      const filtered = scopedWords.filter(
        (w) => (progressRef.current.vocabStatus[w.id] ?? 'unseen') !== 'mastered'
      );
      return filtered.length > 0 ? filtered : scopedWords;
    },
    [scopedWords]
  );

  const allMasteredInScope = useMemo(() => {
    return (
      scopedWords.length > 0 &&
      scopedWords.every((w) => progress.vocabStatus[w.id] === 'mastered')
    );
  }, [scopedWords, progress.vocabStatus]);

  // Reset queue whenever scopedWords (selected unit) changes
  useEffect(() => {
    stopSpeaking();
    const pool = computeBasePool(onlyUnmastered);
    setQueue(pool);
    setIsReviewWrongMode(false);
    setCurrentIndex(0);
    setSessionCompleted(false);
    setUserInput('');
    setCheckState('idle');
    setHintLevel(0);
    setSpeakingTarget('none');
    setStats({ correct: 0, total: 0, streak: 0, bestStreak: 0 });
    setHistory([]);
    setWrongIds([]);
  }, [scopedWords, onlyUnmastered, computeBasePool]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const currentWord: VocabItem | undefined = queue[currentIndex];

  const playAudio = useCallback(
    (text: string, target: 'word' | 'slow' | 'example', rate: number) => {
      if (!speechAvailable) return;
      setSpeakingTarget(target);
      speakEnglish(text, {
        rate,
        onStart: () => setSpeakingTarget(target),
        onEnd: () => setSpeakingTarget('none'),
        onError: () => setSpeakingTarget('none'),
      });
    },
    [speechAvailable]
  );

  // Auto-play audio and focus input when moving to a new word
  useEffect(() => {
    if (!currentWord || sessionCompleted) return;
    if (checkState === 'idle') {
      inputRef.current?.focus();
      if (autoPlay && speechAvailable) {
        const timer = window.setTimeout(() => {
          playAudio(currentWord.word, 'word', 0.92);
        }, 120);
        return () => window.clearTimeout(timer);
      }
    }
  }, [currentWord?.id, currentIndex, sessionCompleted, autoPlay, speechAvailable, checkState, playAudio]);

  const handleNextWord = useCallback(() => {
    stopSpeaking();
    setSpeakingTarget('none');
    if (currentIndex + 1 >= queue.length) {
      setSessionCompleted(true);
      return;
    }
    setCurrentIndex((i) => i + 1);
    setUserInput('');
    setCheckState('idle');
    setHintLevel(0);
  }, [currentIndex, queue.length]);

  // Global keyboard shortcuts: Alt+R replays word; Enter advances when already checked
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!currentWord || sessionCompleted) return;
      if (e.altKey && (e.key === 'r' || e.key === 'R')) {
        e.preventDefault();
        playAudio(currentWord.word, 'word', 0.92);
        return;
      }
      if (e.key === 'Enter' && checkState !== 'idle') {
        // Avoid double-triggering if focused on a button
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag !== 'BUTTON') {
          e.preventDefault();
          handleNextWord();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentWord, sessionCompleted, checkState, playAudio, handleNextWord]);

  const recordAttempt = (word: VocabItem, typed: string, outcome: 'correct' | 'wrong' | 'revealed') => {
    const isCorrect = outcome === 'correct';
    setStats((prev) => {
      const nextStreak = isCorrect ? prev.streak + 1 : 0;
      return {
        correct: prev.correct + (isCorrect ? 1 : 0),
        total: prev.total + 1,
        streak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
      };
    });

    setHistory((prev) => [
      { word, typed, outcome, timestamp: Date.now() },
      ...prev.slice(0, 49),
    ]);

    if (isCorrect) {
      setWrongIds((prev) => prev.filter((id) => id !== word.id));
      onUpdateMastery(word.id, 'mastered');
    } else {
      setWrongIds((prev) => (prev.includes(word.id) ? prev : [...prev, word.id]));
      onUpdateMastery(word.id, 'learning');
    }
  };

  const handleCheck = () => {
    if (!currentWord || checkState !== 'idle' || !userInput.trim()) return;
    const isRight = normalizeDictation(userInput) === normalizeDictation(currentWord.word);
    const outcome: CheckState = isRight ? 'correct' : 'wrong';
    setCheckState(outcome);
    recordAttempt(currentWord, userInput.trim(), outcome);
  };

  const handleReveal = () => {
    if (!currentWord || checkState !== 'idle') return;
    setCheckState('revealed');
    recordAttempt(currentWord, userInput.trim(), 'revealed');
  };

  const handleRetryCurrentWord = () => {
    if (!currentWord) return;
    setUserInput('');
    setCheckState('idle');
    setHintLevel(0);
    window.setTimeout(() => {
      inputRef.current?.focus();
      if (speechAvailable) {
        playAudio(currentWord.word, 'word', 0.85);
      }
    }, 60);
  };

  const handleShuffleQueue = () => {
    stopSpeaking();
    setSpeakingTarget('none');
    const source = isReviewWrongMode
      ? scopedWords.filter((w) => wrongIds.includes(w.id))
      : computeBasePool(onlyUnmastered);
    setQueue(shuffleItems(source.length > 0 ? source : scopedWords));
    setCurrentIndex(0);
    setSessionCompleted(false);
    setUserInput('');
    setCheckState('idle');
    setHintLevel(0);
  };

  const handleResetSession = () => {
    stopSpeaking();
    setSpeakingTarget('none');
    const pool = computeBasePool(onlyUnmastered);
    setQueue(pool);
    setIsReviewWrongMode(false);
    setCurrentIndex(0);
    setSessionCompleted(false);
    setUserInput('');
    setCheckState('idle');
    setHintLevel(0);
    setStats({ correct: 0, total: 0, streak: 0, bestStreak: 0 });
    setHistory([]);
    setWrongIds([]);
  };

  const handleStartWrongReview = () => {
    const missed = scopedWords.filter((w) => wrongIds.includes(w.id));
    if (missed.length === 0) return;
    stopSpeaking();
    setSpeakingTarget('none');
    setQueue(missed);
    setIsReviewWrongMode(true);
    setCurrentIndex(0);
    setSessionCompleted(false);
    setUserInput('');
    setCheckState('idle');
    setHintLevel(0);
  };

  const handleExitWrongReview = () => {
    stopSpeaking();
    setSpeakingTarget('none');
    setQueue(computeBasePool(onlyUnmastered));
    setIsReviewWrongMode(false);
    setCurrentIndex(0);
    setSessionCompleted(false);
    setUserInput('');
    setCheckState('idle');
    setHintLevel(0);
  };

  const accuracyPct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

  if (scopedWords.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
        Không có từ vựng nào trong nhóm đã chọn.
      </div>
    );
  }

  const structure = currentWord ? countStructure(currentWord.word) : null;
  const comparison =
    currentWord && checkState === 'wrong'
      ? buildCharComparison(currentWord.word, userInput)
      : null;

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
      {/* LEFT INTERACTIVE DICTATION STAGE */}
      <div className="space-y-5 lg:col-span-8">
        {sessionCompleted ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-6">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">
                {isReviewWrongMode
                  ? 'Hoàn thành vòng ôn lại từ viết sai!'
                  : 'Hoàn thành phiên Nghe & Viết lại từ vựng!'}
              </h2>
              <p className="text-sm text-slate-600">
                Bạn đã hoàn thành {queue.length} mục từ vựng trong lượt luyện tập này.
              </p>
            </div>

            <div className="mx-auto grid max-w-lg grid-cols-3 gap-4 text-center">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Chính xác</p>
                <p className="mt-1 font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                  {accuracyPct}%
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Số lần đúng</p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                  {stats.correct}/{stats.total}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Chuỗi cao nhất</p>
                <p className="mt-1 font-mono text-2xl font-bold text-blue-700 tabular-nums">
                  {stats.bestStreak}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {wrongIds.length > 0 && (
                <button
                  type="button"
                  onClick={handleStartWrongReview}
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Ôn lại {wrongIds.length} từ viết sai</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleResetSession}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Shuffle className="h-4 w-4" />
                <span>Luyện lại từ đầu</span>
              </button>
            </div>
          </div>
        ) : (
          currentWord && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
              {/* Quiet Metadata Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-slate-700 tabular-nums">
                  {isReviewWrongMode ? 'Ôn từ viết sai · ' : ''}
                  Từ {currentIndex + 1} / {queue.length} · {getVocabGroupLabel(currentWord)} · Trang{' '}
                  {currentWord.page}
                </span>
                <span className="font-mono tabular-nums">
                  Đúng: <strong className="text-emerald-700">{stats.correct}</strong>/{stats.total}{' '}
                  · Chuỗi: <strong className="text-blue-700">{stats.streak}</strong>
                </span>
              </div>

              {/* Speech unsupported warning */}
              {!speechAvailable && (
                <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <p>
                    Trình duyệt hiện tại không hỗ trợ phát giọng đọc tiếng Anh (Web Speech API). Bạn
                    vẫn có thể dùng nút Gợi ý bên dưới để luyện viết chính tả.
                  </p>
                </div>
              )}

              {/* Audio Dictation Focal Box */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Nghe phát âm và viết lại chính xác từ vựng
                    </h2>
                    {structure && (
                      <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">
                        Cấu trúc từ: {structure.wordCount} từ · {structure.letterCount} ký tự · Phím
                        tắt nghe lại: Alt + R
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={!speechAvailable}
                    onClick={() => playAudio(currentWord.word, 'word', 0.92)}
                    className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-300 whitespace-nowrap shrink-0"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>{speakingTarget === 'word' ? 'Đang phát...' : 'Nghe từ vựng'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={!speechAvailable}
                    onClick={() => playAudio(currentWord.word, 'slow', 0.65)}
                    className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <Volume2 className="h-4 w-4 text-slate-500" />
                    <span>{speakingTarget === 'slow' ? 'Đang đọc chậm...' : 'Nghe chậm (0.65x)'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={!speechAvailable}
                    onClick={() => playAudio(currentWord.exampleEn, 'example', 0.9)}
                    className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <Volume2 className="h-4 w-4 text-slate-500" />
                    <span>
                      {speakingTarget === 'example' ? 'Đang đọc câu...' : 'Nghe trong câu ví dụ'}
                    </span>
                  </button>
                </div>

                {/* Progressive Hints */}
                {checkState === 'idle' && (
                  <div className="space-y-3 border-t border-slate-200/80 pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={hintLevel >= 1}
                        onClick={() => setHintLevel(1)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 whitespace-nowrap shrink-0"
                      >
                        <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
                        <span>Gợi ý 1: Hiện nghĩa</span>
                      </button>

                      <button
                        type="button"
                        disabled={hintLevel >= 2}
                        onClick={() => setHintLevel(2)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400 whitespace-nowrap shrink-0"
                      >
                        <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
                        <span>Gợi ý 2: Hiện khung chữ & IPA</span>
                      </button>
                    </div>

                    {hintLevel >= 1 && (
                      <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3 text-sm text-amber-950 space-y-1.5">
                        <p>
                          <span className="font-semibold">Nghĩa tiếng Việt:</span>{' '}
                          {currentWord.meaning}{' '}
                          <span className="font-mono text-xs text-amber-800">
                            ({currentWord.partOfSpeech})
                          </span>
                        </p>
                        {hintLevel >= 2 && (
                          <p className="font-mono text-sm font-semibold tracking-wider text-blue-800">
                            {maskDictationWord(currentWord.word)}{' '}
                            <span className="font-normal tracking-normal text-slate-600">
                              · {currentWord.ipa}
                            </span>
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Input & Submit Controls */}
              <div className="space-y-3">
                <label htmlFor="dictation-word-input" className="block text-xs font-semibold text-slate-600">
                  Nhập chính xác từ hoặc cụm từ tiếng Anh bạn vừa nghe
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="dictation-word-input"
                    ref={inputRef}
                    type="text"
                    value={userInput}
                    disabled={checkState !== 'idle'}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && checkState === 'idle') {
                        e.preventDefault();
                        handleCheck();
                      }
                    }}
                    placeholder="Gõ từ tiếng Anh bạn nghe được..."
                    className="h-12 flex-1 rounded-xl border border-slate-300 bg-white px-4 font-mono text-base text-slate-900 placeholder:font-sans focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:bg-slate-50 disabled:text-slate-700"
                  />

                  {checkState === 'idle' ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCheck}
                        disabled={!userInput.trim()}
                        className="h-12 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-300 whitespace-nowrap shrink-0"
                      >
                        Kiểm tra
                      </button>
                      <button
                        type="button"
                        onClick={handleReveal}
                        className="inline-flex h-12 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                      >
                        <Eye className="h-4 w-4" />
                        <span>Xem đáp án</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleNextWord}
                      className="h-12 rounded-xl bg-slate-900 px-6 text-sm font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                    >
                      Từ tiếp theo →
                    </button>
                  )}
                </div>
              </div>

              {/* Instant Result & Character-by-Character Comparison */}
              {checkState !== 'idle' && (
                <div
                  className={`rounded-xl border p-5 space-y-4 ${
                    checkState === 'correct'
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                      : checkState === 'wrong'
                      ? 'border-red-200 bg-red-50/70 text-red-950'
                      : 'border-slate-200 bg-slate-50 text-slate-900'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      {checkState === 'correct' ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      ) : checkState === 'wrong' ? (
                        <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                      ) : (
                        <Eye className="mt-0.5 h-5 w-5 shrink-0 text-slate-600" />
                      )}
                      <div className="space-y-1">
                        <p className="text-sm font-bold">
                          {checkState === 'correct'
                            ? 'Chính xác! Bạn đã nghe và viết đúng hoàn toàn.'
                            : checkState === 'wrong'
                            ? 'Chưa chính xác — Hãy đối chiếu từng chữ cái bên dưới.'
                            : 'Đã hiển thị đáp án chuẩn.'}
                        </p>
                        <p className="text-base font-extrabold text-slate-900">
                          {currentWord.word}{' '}
                          <span className="font-mono text-sm font-normal text-blue-700">
                            {currentWord.ipa}
                          </span>{' '}
                          <span className="text-xs font-medium text-slate-500">
                            ({currentWord.partOfSpeech})
                          </span>
                        </p>
                        <p className="text-sm font-semibold text-slate-800">
                          Nghĩa: {currentWord.meaning}
                        </p>
                      </div>
                    </div>

                    {checkState !== 'correct' && (
                      <button
                        type="button"
                        onClick={handleRetryCurrentWord}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Nghe & gõ lại từ này</span>
                      </button>
                    )}
                  </div>

                  {/* Character-by-character diff when typed answer was wrong */}
                  {comparison && (
                    <div className="rounded-lg border border-red-200/80 bg-white p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">
                          Đối chiếu từng ký tự (Hàng trên: bạn gõ · Hàng dưới: đáp án đúng)
                        </span>
                        <span>
                          <strong className="text-emerald-700">Xanh: Đúng</strong> ·{' '}
                          <strong className="text-red-700">Đỏ: Sai/Thiếu</strong>
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 font-mono text-sm">
                        {comparison.cells.map((cell, idx) => (
                          <div
                            key={idx}
                            className={`flex min-w-[24px] flex-col items-center rounded-md border px-1.5 py-1 ${
                              cell.match
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                                : 'border-red-300 bg-red-50 text-red-800'
                            }`}
                          >
                            <span className="text-xs opacity-80">
                              {cell.typedChar === null
                                ? '·'
                                : cell.typedChar === ' '
                                ? '␣'
                                : cell.typedChar}
                            </span>
                            <span className="font-bold">
                              {cell.expectedChar === ' ' ? '␣' : cell.expectedChar}
                            </span>
                          </div>
                        ))}
                        {comparison.extraTyped && (
                          <div className="flex flex-col items-center justify-center rounded-md border border-red-300 bg-red-100 px-2 py-1 text-xs font-bold text-red-800">
                            <span>Thừa</span>
                            <span>{comparison.extraTyped}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Memory tip & example sentence */}
                  <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm space-y-2">
                    <p className="text-xs text-slate-700">
                      <strong className="text-slate-900">Mẹo ghi nhớ:</strong>{' '}
                      {currentWord.memoryTip}
                    </p>
                    <div className="flex items-start justify-between gap-3 border-t border-slate-100 pt-2">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {currentWord.exampleEn}
                        </p>
                        <p className="text-xs text-slate-600">{currentWord.exampleVi}</p>
                      </div>
                      <button
                        type="button"
                        disabled={!speechAvailable}
                        onClick={() => playAudio(currentWord.exampleEn, 'example', 0.9)}
                        aria-label="Nghe lại câu ví dụ"
                        className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-blue-600 shrink-0"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        )}
      </div>

      {/* RIGHT CONTROL & SESSION DECK */}
      <div className="space-y-5 lg:col-span-4">
        {/* Session Controls Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Tùy chọn nghe viết</h3>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {queue.length} mục
            </span>
          </div>

          <div className="space-y-2.5 text-xs">
            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <span className="font-medium text-slate-700">Tự động phát âm khi sang từ mới</span>
              <input
                type="checkbox"
                checked={autoPlay}
                onChange={(e) => setAutoPlay(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <span className="font-medium text-slate-700">Chỉ luyện từ chưa thuộc</span>
              <input
                type="checkbox"
                checked={onlyUnmastered}
                onChange={(e) => setOnlyUnmastered(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
              />
            </label>

            {onlyUnmastered && allMasteredInScope && (
              <p className="text-xs text-emerald-700">
                Bạn đã thuộc toàn bộ từ trong nhóm này — đang luyện ôn lại cả nhóm.
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={handleShuffleQueue}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Trộn thứ tự</span>
            </button>
            <button
              type="button"
              onClick={handleResetSession}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Làm lại phiên</span>
            </button>
          </div>

          {wrongIds.length > 0 && !isReviewWrongMode && (
            <button
              type="button"
              onClick={handleStartWrongReview}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 text-xs font-semibold text-amber-950 hover:bg-amber-100 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5 text-amber-700" />
              <span>Ôn lại {wrongIds.length} từ viết sai</span>
            </button>
          )}

          {isReviewWrongMode && (
            <button
              type="button"
              onClick={handleExitWrongReview}
              className="flex h-10 w-full items-center justify-center rounded-xl border border-slate-300 bg-slate-100 px-4 text-xs font-semibold text-slate-800 hover:bg-slate-200 whitespace-nowrap"
            >
              Quay lại toàn bộ nhóm từ
            </button>
          )}
        </div>

        {/* Session History Panel */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">Lịch sử phiên nghe viết</h3>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {stats.total > 0 ? `${accuracyPct}% đúng` : 'Chưa có'}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Nhấn biểu tượng loa để nghe lại bất kỳ từ nào vừa làm
          </p>

          {history.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-center text-xs text-slate-500">
              Các từ bạn đã kiểm tra trong phiên này sẽ hiển thị tại đây.
            </div>
          ) : (
            <div className="mt-4 max-h-[320px] space-y-1.5 overflow-y-auto pr-1">
              {history.map((entry, idx) => (
                <div
                  key={`${entry.word.id}-${entry.timestamp}-${idx}`}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={!speechAvailable}
                        onClick={() => playAudio(entry.word.word, 'word', 0.92)}
                        aria-label={`Nghe lại ${entry.word.word}`}
                        className="rounded p-0.5 text-slate-400 hover:bg-white hover:text-blue-600 shrink-0"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                      <span className="truncate font-semibold text-slate-900">
                        {entry.word.word}
                      </span>
                    </div>
                    {entry.outcome === 'wrong' && entry.typed && (
                      <p className="mt-0.5 truncate pl-5 font-mono text-[11px] text-red-700">
                        Đã gõ: {entry.typed}
                      </p>
                    )}
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 font-semibold ${
                      entry.outcome === 'correct'
                        ? 'text-emerald-700'
                        : entry.outcome === 'wrong'
                        ? 'text-red-700'
                        : 'text-slate-500'
                    }`}
                  >
                    {entry.outcome === 'correct' ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Đúng</span>
                      </>
                    ) : entry.outcome === 'wrong' ? (
                      <>
                        <XCircle className="h-3.5 w-3.5" />
                        <span>Sai</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>Đã xem</span>
                      </>
                    )}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
