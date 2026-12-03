import React from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Layers,
  AlertCircle,
  CheckCircle2,
  FileSpreadsheet,
  Volume2,
} from 'lucide-react';
import { AppTab, UnitId, UserProgress, VocabGroup } from '../types';
import { UNITS } from '../data/units';
import { VOCABULARY } from '../data/vocabulary';
import { ALL_EXAMS } from '../data/quickDrills';
import { StandaloneExamKey } from './StandaloneExam1View';

interface OverviewViewProps {
  progress: UserProgress;
  onNavigate: (tab: AppTab) => void;
  onOpenUnitVocab: (unit: VocabGroup) => void;
  onOpenVocabDictation: () => void;
  onOpenUnitGrammar: (unit: UnitId) => void;
  onStartExamById: (examId: string) => void;
  onOpenStandaloneExam: (key: StandaloneExamKey) => void;
  onOpenMistakes: () => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  progress,
  onNavigate,
  onOpenUnitVocab,
  onOpenVocabDictation,
  onOpenUnitGrammar,
  onStartExamById,
  onOpenStandaloneExam,
  onOpenMistakes,
}) => {
  const totalVocab = VOCABULARY.length;
  const masteredVocab = VOCABULARY.filter(
    (v) => progress.vocabStatus[v.id] === 'mastered'
  ).length;
  const learningVocab = VOCABULARY.filter(
    (v) => progress.vocabStatus[v.id] === 'learning'
  ).length;

  const uniqueExamsCompleted = new Set(progress.examAttempts.map((a) => a.examId)).size;
  const avgScore =
    progress.examAttempts.length > 0
      ? (
          progress.examAttempts.reduce((sum, a) => sum + a.scoreTen, 0) /
          progress.examAttempts.length
        ).toFixed(1)
      : '—';

  const accuracyPct =
    progress.totalQuizzesAnswered > 0
      ? Math.round((progress.totalQuizzesCorrect / progress.totalQuizzesAnswered) * 100)
      : 0;

  const mistakeCount = Object.keys(progress.mistakes).length;

  return (
    <div className="space-y-12">
      {/* HERO SECTION: Two-column balanced layout */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 lg:col-span-7">
          <div className="space-y-5">
            <p className="text-xs font-semibold text-blue-700">
              Tiếng Anh 8 Global Success · Học kì 1 (Unit 1 – Unit 6)
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl leading-tight">
              Ôn thi Cuối kì 1 trực quan, nhớ từ vựng sâu và nắm trọn điểm ngữ pháp
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600">
              Tổng hợp sát chương trình từ 14 bộ đề thi và đề cương 2023–2025. Kết hợp thẻ ghi nhớ
              có phát âm chuẩn, sơ đồ ngữ pháp tránh bẫy và bài thi thử chấm điểm thang 10 kèm giải
              thích tiếng Việt chi tiết từng câu.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartExamById(ALL_EXAMS[0].id)}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0"
            >
              <span>Làm Đề thi số 1 ngay</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onOpenVocabDictation}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <Volume2 className="h-4 w-4 text-blue-600" />
              <span>Nghe & Viết lại từ vựng</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('vocab')}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <span>Học {totalVocab} mục từ vựng (Tr.1–15)</span>
            </button>
          </div>
        </div>

        {/* Right panel: Real Student Progress Dashboard */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">Tiến độ ôn tập của bạn</h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                Chuỗi {progress.streakDays} ngày
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Từ vựng đã thuộc</p>
                <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                  {masteredVocab}
                  <span className="text-sm font-normal text-slate-400">/{totalVocab}</span>
                </p>
                <p className="mt-1 text-xs text-slate-500 tabular-nums">
                  Đang học: {learningVocab} từ
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Đề thi đã hoàn thành</p>
                <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                  {uniqueExamsCompleted}
                  <span className="text-sm font-normal text-slate-400">/{ALL_EXAMS.length}</span>
                </p>
                <p className="mt-1 text-xs text-slate-500 tabular-nums">
                  Điểm TB: {avgScore}/10
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-600">Tỷ lệ trả lời đúng toàn bộ</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {accuracyPct}% ({progress.totalQuizzesCorrect}/{progress.totalQuizzesAnswered} câu)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${Math.min(100, accuracyPct)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Mistake Notebook Status Row */}
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <div className="flex items-center gap-3">
              {mistakeCount > 0 ? (
                <AlertCircle className="h-5 w-5 shrink-0 text-amber-600" />
              ) : (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              )}
              <div>
                <p className="text-sm font-semibold text-slate-900">Sổ tay câu hay sai</p>
                <p className="text-xs text-slate-500 tabular-nums">
                  {mistakeCount > 0
                    ? `Đang lưu ${mistakeCount} câu cần ôn lại`
                    : 'Chưa có câu sai nào được ghi nhận'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenMistakes}
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              {mistakeCount > 0 ? 'Ôn lỗi sai' : 'Luyện nhanh'}
            </button>
          </div>
        </div>
      </section>

      {/* 3 CORE STUDY PATHS */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <button
          type="button"
          onClick={() => onNavigate('vocab')}
          className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-blue-300"
        >
          <div>
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700">
              1. Phòng nhớ Từ vựng 5 chế độ
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Flashcard có phát âm tiếng Anh, game ghép cặp, nghe chọn nghĩa, nghe & viết lại từ
              vựng và gõ chính tả cho trọn bộ {totalVocab} mục từ vựng Học kì 1.
            </p>
          </div>
          <p className="mt-5 text-xs font-semibold text-blue-600">
            Mở kho từ vựng →
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('grammar')}
          className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-blue-300"
        >
          <div>
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700">
              2. Sơ đồ Ngữ pháp & Bẫy đề thi
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              7 chuyên đề cô đọng từ Unit 1–6 và quy tắc Phát âm -ed / Trọng âm, kèm bảng lỗi sai
              kinh điển và bài test nhanh 4 câu mỗi mục.
            </p>
          </div>
          <p className="mt-5 text-xs font-semibold text-blue-600">
            Xem sơ đồ ngữ pháp →
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('exams')}
          className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-blue-300"
        >
          <div>
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700">
              3. Bộ 6 Đề thi Cuối kì 1 chuẩn
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              144 câu hỏi số hóa trực tiếp từ đề thi 2023–2025, có cả bài Nghe hiểu, Đọc hiểu, Viết
              lại câu và kho 14 đề PDF gốc tải về.
            </p>
          </div>
          <p className="mt-5 text-xs font-semibold text-blue-600">
            Vào phòng thi thử →
          </p>
        </button>
      </section>

      {/* STANDALONE NEWLY CREATED ITEMS (SEPARATED FROM EXISTING EXAMS) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div className="space-y-0.5">
              <p className="font-mono text-xs font-semibold text-blue-700">
                Đề cương tạo mới · Tách riêng hoàn toàn khỏi Bộ đề thi
              </p>
              <h2 className="text-base font-bold text-slate-900">
                Đề cương Ôn tập Học kì 1 Tiếng Anh 8 Global Success (97 câu)
              </h2>
              <p className="text-xs leading-relaxed text-slate-600">
                Tóm tắt lý thuyết 6 Unit, 6 cặp Ngữ âm, 8 điểm Ngữ pháp cùng 97 câu bài tập tương
                tác (Từ vựng, Ngữ âm, Exercise 1–8).
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('outline')}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <span>Mở Đề cương HK1</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-blue-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề luyện chuyên sâu · 35 phút
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề luyện Ngữ pháp & Viết lại câu (30 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  Units 1–6: Trắc nghiệm (8 × 0,25đ), Chia động từ & Sửa lỗi (10 × 0,2đ), Viết lại
                  câu nghĩa không đổi (12 × 0,5đ = 6/10 điểm) kèm đáp án giáo viên tách riêng.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_22')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                <span>Luyện 30 câu ngay</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề thi HK1 — Đề số 1 (40 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  8 phần (Ex 1–8): Nghe 5 hội thoại & Radio 33, Phát âm, Đọc English Villages &
                  Người Tày, Viết lại câu, Word Form.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_1')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề số 1</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề thi HK1 — Đề số 2 (40 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  9 phần (Ex 1–9): Nghe 5 hội thoại & True/False, Phát âm, Đọc Giáng sinh & Bangkok,
                  Tìm lỗi sai, Viết lại câu & Dựng câu.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_2')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề số 2</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề thi HK1 — Đề số 3 (40 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  7 phần (Ex 1–7): Nghe chọn tranh & Park Farm, Trắc nghiệm, Đọc Người Bahnar &
                  Coober Pedy, Tìm lỗi sai & Dựng câu.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_3')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề số 3</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề thi HK1 — Đề số 4 (40 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  8 phần (Ex 1–8): Nghe chọn tranh & Sports Bag, Phát âm, Trọng âm, Đọc Phong tục &
                  Chợ truyền thống Việt Nam, Viết lại câu.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_4')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề số 4</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề thi HK1 — Đề số 5 (40 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  9 phần (Ex 1–9): Nghe Richard & Guitar Lessons, Phát âm, Trọng âm, Đọc Phong tục &
                  Làng nổi Cửa Vạn, Tìm lỗi sai & Viết lại câu.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_5')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề số 5</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề thi HK1 — Đề số 6 (40 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  4 phần (Part 1–4): Language & Word Form, Đọc Giải trí gia đình & Làng quê miền
                  Nam (T/F), Viết lại câu & Nghe Ô nhiễm nước.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_6')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề số 6</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề thi HK1 — Đề số 7 (40 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  4 phần (Part I–IV): Nghe 5 hội thoại ngắn, Ngữ âm & Word Form, Đọc Global Warming
                  & The Skeleton Coast (R/W), Sắp xếp & Viết lại câu.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_7')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề số 7</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề thi HK1 — Đề số 8 (40 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  4 phần (Part I–IV): Language & Word Form, Đọc iPod nano & Natural Disasters, Viết
                  lại câu với từ gợi ý & Nghe điền từ Future Dreams.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_8')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề số 8</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề 2024–2025 — Đề 1 (32 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  9 mục (Section I–IX): Trọng âm, Phát âm, Word Form, Đọc người Khmer & Lễ mừng thọ
                  Làng Bình An, Viết lại câu, Đặt câu hỏi & Sắp xếp từ.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_9')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề 2024–2025 (Đề 1)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề 2024–2025 — Đề 2 (32 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  8 mục (Section I–VIII): Đọc điền từ Nông dân, Phát âm -ed & Trọng âm, Đọc hiểu
                  Watching TV, Chia động từ, Sắp xếp từ & Viết lại câu.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_10')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề 2024–2025 (Đề 2)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề tham khảo số 1 (41 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  4 phần (Part I–IV): Nghe Lễ hội Cồng chiêng, Đọc Times Square & Chợ phiên vùng
                  cao, Viết câu ≤ 3 từ, Đoạn văn mẫu & 10 câu Chia từ.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_11')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề tham khảo số 1</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề cương CK1 · 2048 (50 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  10 bài tập tổng hợp Cuối kì 1: Phát âm, Trọng âm, Đồng/Trái nghĩa, Mạo từ
                  a/an/the, Tương lai đơn & Điều kiện loại 1, Tìm lỗi sai.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_12')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề cương CK1 (50 câu)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề GK1 · Tham khảo 1 (34 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  4 phần Giữa kì 1: Nghe Làng miền núi, Đọc Facebook & Ghép tranh, Viết câu ≤ 3
                  từ, Đoạn văn áp lực học tập & 10 câu Chia từ.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_13')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề GK1 Tham khảo 1</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề cương GK1 · 2048 (50 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  10 bài tập trọng tâm Giữa kì 1: Phát âm, Trọng âm, Đồng/Trái nghĩa, Động từ sở
                  thích (V-ing/to V), Liên từ câu ghép & Tìm lỗi sai.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_14')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề cương GK1 (50 câu)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề 2023–2024 — Đề 1 (30 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  5 mục Cuối kì 1: Ngữ âm & Ngữ pháp, Đọc điền từ Ngày Tết, Đọc hiểu truyện
                  Cinderella, Sắp xếp từ & Viết lại câu đồng nghĩa.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_15')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề 2023–2024 (Đề 1)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề 2023–2024 — Đề 2 (40 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  11 mục trắc nghiệm: Ngữ pháp, Tìm lỗi sai, Đồng/Trái nghĩa, Dựng câu, Đọc hiểu
                  Ẩm thực Tết, Đọc điền từ Ngày lễ Mỹ & Giao tiếp.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_16')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề 2023–2024 (Đề 2)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề thi tạo mới · Tách riêng
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Đề 2023–2024 — Đề 3 (40 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  10 mục trắc nghiệm: Giao tiếp, Ngữ âm, Từ vựng – Ngữ pháp, Đọc điền từ Phong
                  tục ăn uống, Dựng câu, Lỗi sai & Đọc hiểu Coober Pedy.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_17')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <span>Làm Đề 2023–2024 (Đề 3)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-blue-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề mới bổ sung · Có audio Nghe
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Bộ 5 đề GS — Đề 2 (34 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  Nghe điền bảng John & Emma, Đọc Cinderella & Điền từ Tết, Viết câu & Email ưu
                  điểm sống ở thành phố, Ngữ âm & Chia động từ.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_18')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                <span>Làm Bộ 5 đề (Đề 2)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-blue-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề mới bổ sung · Có audio Nghe
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Bộ 5 đề GS — Đề 3 (30 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  Nghe ghi chú cậu bé Waya, Đọc Ngày Tết & Tết Trung Thu, Viết lại câu, Đoạn văn
                  mẫu Mạng xã hội, Trọng âm – Phát âm & Trắc nghiệm.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_19')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                <span>Làm Bộ 5 đề (Đề 3)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-blue-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề mới bổ sung · Có audio Nghe
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Bộ 5 đề GS — Đề 4 (34 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  Nghe hội thoại Alice & Quang, Đọc Lễ hội Hoa Ban & Cinderella, Sắp xếp – Viết
                  câu, 10 câu Trắc nghiệm & Ngữ âm.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_20')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                <span>Làm Bộ 5 đề (Đề 4)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-blue-200 bg-white p-5">
            <div className="space-y-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-blue-700">
                  Đề mới bổ sung · Có audio Nghe
                </p>
                <h3 className="text-sm font-bold text-slate-900">
                  Bộ 5 đề GS — Đề 5 (36 câu)
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  Nghe hội thoại Mai & Thầy giáo, Đọc Du mục Mông Cổ & Năm mới Châu Á, Viết câu
                  ≤ 3 từ, Email mẫu quản lý stress & 10 câu Chia từ.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onOpenStandaloneExam('de_21')}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                <span>Làm Bộ 5 đề (Đề 5)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6 UNITS ROADMAP */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Lộ trình 6 Unit trọng tâm Học kì 1
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Chọn trực tiếp Unit bạn muốn củng cố từ vựng hoặc ôn lại công thức ngữ pháp.
            </p>
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            Chương trình GDPT 2018 · Bộ sách Global Success Lớp 8
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {UNITS.map((unit) => {
            const unitWords = VOCABULARY.filter((v) => v.unit === unit.id);
            const unitMastered = unitWords.filter(
              (v) => progress.vocabStatus[v.id] === 'mastered'
            ).length;
            const pct = Math.round((unitMastered / unitWords.length) * 100);

            return (
              <div
                key={unit.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono font-semibold text-blue-700">{unit.code}</span>
                    <span className="tabular-nums">
                      Thuộc {unitMastered}/{unitWords.length} từ
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-slate-900">{unit.title}</h3>
                  <p className="text-sm font-medium text-slate-500">{unit.vietnameseTitle}</p>

                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600">
                    <p>
                      <span className="font-semibold text-slate-800">Ngữ pháp: </span>
                      {unit.grammarFocus}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">Phát âm: </span>
                      {unit.pronunciationFocus}
                    </p>
                  </div>

                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenUnitVocab(unit.id)}
                    className="flex-1 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
                  >
                    Học từ vựng
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenUnitGrammar(unit.id)}
                    className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                  >
                    Xem ngữ pháp
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Companion Vocab Packs: Mở rộng (Trang 8) & Từ trong lời giải (Trang 9–15) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            {
              group: 'extended' as VocabGroup,
              code: 'Mở rộng · Trang 8',
              title: 'Bài đọc, bài nghe và viết lại câu',
              description:
                '40 từ khóa quan trọng xuất hiện xuyên suốt trong đoạn đọc hiểu, bài nghe và câu viết lại đề thi Học kì 1.',
            },
            {
              group: 'solutions' as VocabGroup,
              code: 'Từ trong lời giải · Trang 9–15',
              title: 'Bảng từ vựng giải thích chi tiết các mã đề',
              description:
                '229 mục từ kèm phiên âm Anh–Mỹ, từ loại, nghĩa tiếng Việt và mã đề trích xuất trực tiếp từ 23 nguồn đề thi.',
            },
          ].map((pack) => {
            const packWords = VOCABULARY.filter((v) => v.group === pack.group);
            const packMastered = packWords.filter(
              (v) => progress.vocabStatus[v.id] === 'mastered'
            ).length;
            const packPct =
              packWords.length > 0 ? Math.round((packMastered / packWords.length) * 100) : 0;

            return (
              <div
                key={pack.group}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono font-semibold text-blue-700">{pack.code}</span>
                    <span className="tabular-nums">
                      Thuộc {packMastered}/{packWords.length} mục
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900">{pack.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {pack.description}
                  </p>
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${packPct}%` }}
                    />
                  </div>
                </div>
                <div className="mt-5 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenUnitVocab(pack.group)}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
                  >
                    Mở bộ từ vựng này →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
