import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  HelpCircle,
  BookOpen,
} from 'lucide-react';
import { Question } from '../types';
import { checkQuestionAnswer } from '../utils/storage';
import { RichText } from './RichText';
import { AudioPlayerBar } from './AudioPlayerBar';

interface QuestionInteractiveCardProps {
  question: Question;
  indexLabel?: string;
  userAnswer: string;
  onAnswerChange: (answer: string) => void;
  showFeedback: boolean;
  onCheckSingle?: () => void;
  disabled?: boolean;
}

function deterministicShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) % 2147483647;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 48271) % 2147483647;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const QuestionInteractiveCard: React.FC<QuestionInteractiveCardProps> = ({
  question,
  indexLabel,
  userAnswer,
  onAnswerChange,
  showFeedback,
  onCheckSingle,
  disabled = false,
}) => {
  const [showHint, setShowHint] = useState(false);

  // Matching local interactive state
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);

  const shuffledSegments = useMemo(() => {
    if (!question.segments) return [];
    return deterministicShuffle(
      question.segments.map((text, idx) => ({ id: `${question.id}_seg_${idx}`, text })),
      question.id
    );
  }, [question.id, question.segments]);

  const shuffledRightPairs = useMemo(() => {
    if (!question.pairs) return [];
    return deterministicShuffle(
      question.pairs.map((p) => p.right),
      `${question.id}_right`
    );
  }, [question.id, question.pairs]);

  // Parse selected indices for REARRANGE from userAnswer or track cleanly
  const [pickedSegmentIds, setPickedSegmentIds] = useState<string[]>([]);

  // Reset local interactive state when question changes
  React.useEffect(() => {
    setShowHint(false);
    setSelectedLeft(null);
    setMatchedPairs({});
    setWrongFlash(null);
    if (question.type === 'REARRANGE' && !userAnswer) {
      setPickedSegmentIds([]);
    }
  }, [question.id]);

  const isCorrect = showFeedback ? checkQuestionAnswer(question, userAnswer) : false;

  const handleToggleSegment = (segId: string) => {
    if (disabled || showFeedback) return;
    const exists = pickedSegmentIds.includes(segId);
    const nextIds = exists
      ? pickedSegmentIds.filter((id) => id !== segId)
      : [...pickedSegmentIds, segId];
    setPickedSegmentIds(nextIds);

    const builtSentence = nextIds
      .map((id) => shuffledSegments.find((s) => s.id === id)?.text ?? '')
      .filter(Boolean)
      .join(' ');
    onAnswerChange(builtSentence);
  };

  const handleResetRearrange = () => {
    if (disabled || showFeedback) return;
    setPickedSegmentIds([]);
    onAnswerChange('');
  };

  const handlePickRightMatch = (rightText: string) => {
    if (disabled || showFeedback || !selectedLeft || !question.pairs) return;
    const targetPair = question.pairs.find((p) => p.left === selectedLeft);
    if (!targetPair) return;

    if (targetPair.right === rightText) {
      const nextMatched = { ...matchedPairs, [selectedLeft]: rightText };
      setMatchedPairs(nextMatched);
      setSelectedLeft(null);
      if (Object.keys(nextMatched).length === question.pairs.length) {
        onAnswerChange('all_matched');
      }
    } else {
      setWrongFlash(`${selectedLeft}__${rightText}`);
      window.setTimeout(() => setWrongFlash(null), 500);
    }
  };

  return (
    <div className="space-y-5">
      {/* Quiet metadata line */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex flex-wrap items-center gap-2">
          {indexLabel && (
            <>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">{indexLabel}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span>Unit {question.unit}</span>
          <span aria-hidden="true">·</span>
          <span>{question.category}</span>
          {typeof question.points === 'number' && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold text-slate-700 tabular-nums">
                {String(question.points).replace('.', ',')} điểm
              </span>
            </>
          )}
        </div>

        {question.hint && !showFeedback && (
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 whitespace-nowrap shrink-0"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}</span>
          </button>
        )}
      </div>

      {/* Instruction */}
      {question.instruction && (
        <p className="text-sm font-medium text-slate-600">{question.instruction}</p>
      )}

      {/* Optional Reading Passage */}
      {question.passageText && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-slate-600">
            <BookOpen className="h-4 w-4 text-blue-600" />
            <span>{question.passageTitle ?? 'Bài đọc hiểu'}</span>
          </div>
          <div className="max-h-60 space-y-3 overflow-y-auto pr-2 text-sm leading-7 text-slate-800">
            {question.passageText.split('\n\n').map((para, i) => (
              <p key={i}>
                <RichText text={para} />
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Optional Audio Player */}
      {question.audioScript && (
        <AudioPlayerBar
          script={question.audioScript}
          label="Bài nghe tiếng Anh (Nhấn để nghe)"
          allowTranscript={showFeedback}
        />
      )}

      {/* Question Prompt */}
      <h3 className="text-lg font-semibold leading-relaxed text-slate-900">
        <RichText text={question.questionText} />
      </h3>

      {/* Hint box */}
      {showHint && question.hint && !showFeedback && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-900">
          <span className="font-semibold">Gợi ý: </span>
          {question.hint}
        </div>
      )}

      {/* TYPE 1 & 3: MCQ / LISTEN_CHOICE */}
      {(question.type === 'MCQ' || question.type === 'LISTEN_CHOICE') && question.options && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {question.options.map((opt, idx) => {
            const isSelected = userAnswer === opt;
            const isRightOption = opt === question.correctAnswer;

            let cardStyle =
              'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
            if (showFeedback) {
              if (isRightOption) {
                cardStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950';
              } else if (isSelected && !isRightOption) {
                cardStyle = 'border-red-400 bg-red-50 text-red-950';
              } else {
                cardStyle = 'border-slate-200 bg-white text-slate-400';
              }
            } else if (isSelected) {
              cardStyle = 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={disabled || showFeedback}
                onClick={() => onAnswerChange(opt)}
                className={`flex min-h-[52px] items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${cardStyle}`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold ${
                    showFeedback && isRightOption
                      ? 'bg-emerald-600 text-white'
                      : showFeedback && isSelected && !isRightOption
                      ? 'bg-red-600 text-white'
                      : isSelected
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {OPTION_LETTERS[idx] ?? idx + 1}
                </span>
                <span className="leading-snug">
                  <RichText text={opt} />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* TYPE 2: FILL_BLANK */}
      {question.type === 'FILL_BLANK' && (
        <div className="space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={userAnswer}
              disabled={disabled || showFeedback}
              onChange={(e) => onAnswerChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && onCheckSingle && userAnswer.trim() && !showFeedback) {
                  onCheckSingle();
                }
              }}
              placeholder="Nhập đáp án tiếng Anh của bạn..."
              className="h-12 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 disabled:bg-slate-50"
            />
            {onCheckSingle && !showFeedback && (
              <button
                type="button"
                onClick={onCheckSingle}
                disabled={!userAnswer.trim()}
                className="h-12 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 whitespace-nowrap shrink-0"
              >
                Kiểm tra
              </button>
            )}
          </div>
        </div>
      )}

      {/* TYPE 4: REARRANGE */}
      {question.type === 'REARRANGE' && (
        <div className="space-y-4">
          <div className="min-h-[68px] rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
              <span>Câu của bạn (nhấn vào từ đã chọn để gỡ bỏ)</span>
              {!showFeedback && pickedSegmentIds.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetRearrange}
                  className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-slate-900"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Xếp lại</span>
                </button>
              )}
            </div>

            {pickedSegmentIds.length === 0 && !userAnswer ? (
              <p className="py-1.5 text-sm text-slate-400">
                Chọn lần lượt các mảnh từ bên dưới để ghép thành câu hoàn chỉnh...
              </p>
            ) : pickedSegmentIds.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {pickedSegmentIds.map((segId) => {
                  const seg = shuffledSegments.find((s) => s.id === segId);
                  if (!seg) return null;
                  return (
                    <button
                      key={segId}
                      type="button"
                      disabled={disabled || showFeedback}
                      onClick={() => handleToggleSegment(segId)}
                      className="rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-sm font-medium text-blue-900 transition-colors hover:bg-blue-50"
                    >
                      {seg.text}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm font-medium text-slate-900">{userAnswer}</p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {shuffledSegments.map((seg) => {
              const used = pickedSegmentIds.includes(seg.id);
              return (
                <button
                  key={seg.id}
                  type="button"
                  disabled={disabled || showFeedback || used}
                  onClick={() => handleToggleSegment(seg.id)}
                  className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-all ${
                    used
                      ? 'border-dashed border-slate-200 bg-slate-100 text-slate-300'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-blue-500 hover:text-blue-700'
                  }`}
                >
                  {seg.text}
                </button>
              );
            })}
          </div>

          {onCheckSingle && !showFeedback && (
            <button
              type="button"
              onClick={onCheckSingle}
              disabled={!userAnswer.trim()}
              className="h-10 rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 whitespace-nowrap shrink-0"
            >
              Kiểm tra câu đã xếp
            </button>
          )}
        </div>
      )}

      {/* TYPE 5: MATCHING */}
      {question.type === 'MATCHING' && question.pairs && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-slate-500">Tiếng Anh (Chọn 1 từ)</p>
            {question.pairs.map((pair) => {
              const isMatched = Boolean(matchedPairs[pair.left]);
              const isSelected = selectedLeft === pair.left;
              return (
                <button
                  key={pair.left}
                  type="button"
                  disabled={disabled || isMatched || showFeedback}
                  onClick={() => setSelectedLeft(pair.left)}
                  className={`flex min-h-[48px] w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition-all ${
                    isMatched
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : isSelected
                      ? 'border-blue-600 bg-blue-50 text-blue-900 ring-1 ring-blue-600'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-blue-300'
                  }`}
                >
                  <span>{pair.left}</span>
                  {isMatched && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-slate-500">Nghĩa Tiếng Việt (Nhấn để ghép)</p>
            {shuffledRightPairs.map((rightText) => {
              const isMatched = Object.values(matchedPairs).includes(rightText);
              const isWrong = wrongFlash?.endsWith(`__${rightText}`);
              return (
                <button
                  key={rightText}
                  type="button"
                  disabled={disabled || isMatched || !selectedLeft || showFeedback}
                  onClick={() => handlePickRightMatch(rightText)}
                  className={`flex min-h-[48px] w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm transition-all ${
                    isMatched
                      ? 'border-emerald-300 bg-emerald-50 font-medium text-emerald-800'
                      : isWrong
                      ? 'border-red-500 bg-red-50 text-red-800'
                      : selectedLeft
                      ? 'border-slate-300 bg-white text-slate-800 hover:border-blue-500 hover:bg-blue-50/50'
                      : 'border-slate-200 bg-slate-50 text-slate-500'
                  }`}
                >
                  <span>{rightText}</span>
                  {isMatched && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* FEEDBACK & EXPLANATION PANEL */}
      {showFeedback && (
        <div
          className={`rounded-xl border p-4 ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
              : 'border-red-200 bg-red-50/70 text-red-950'
          }`}
        >
          <div className="flex items-start gap-3">
            {isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            )}
            <div className="space-y-1.5 text-sm">
              <p className="font-semibold">
                {isCorrect ? 'Chính xác' : 'Cần ôn lại'}
                {!isCorrect && question.type !== 'MATCHING' && (
                  <span className="font-normal text-slate-700">
                    {' '}
                    — Đáp án đúng:{' '}
                    <strong className="font-semibold text-slate-950">
                      <RichText text={question.correctAnswer} />
                    </strong>
                  </span>
                )}
              </p>
              <p className="leading-relaxed text-slate-700">{question.explanation}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
