import React, { useState } from 'react';
import { AppTab, ExamAttempt, Question, UnitId, UserProgress, VocabGroup, VocabMastery } from './types';
import {
  loadProgress,
  recordExamAttempt,
  recordSingleAnswer,
  resolveMistake,
  updateVocabMastery,
} from './utils/storage';
import { stopSpeaking } from './utils/speech';
import { ALL_EXAMS } from './data/quickDrills';
import { OverviewView } from './components/OverviewView';
import { VocabMode, VocabView } from './components/VocabView';
import { GrammarView } from './components/GrammarView';
import { ExamCenterView } from './components/ExamCenterView';
import { PracticeView } from './components/PracticeView';
import { StudyOutlineView } from './components/StudyOutlineView';
import { StandaloneExam1View, StandaloneExamKey } from './components/StandaloneExam1View';

const NAV_ITEMS: Array<{ id: AppTab; label: string }> = [
  { id: 'overview', label: 'Tổng quan' },
  { id: 'vocab', label: 'Từ vựng' },
  { id: 'grammar', label: 'Ngữ pháp' },
  { id: 'outline', label: 'Đề cương HK1' },
  { id: 'exam_new_1', label: 'Đề thi mới' },
  { id: 'exams', label: 'Bộ đề thi' },
  { id: 'practice', label: 'Luyện nhanh' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('overview');
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  // Cross-tab deep navigation context
  const [vocabInitialUnit, setVocabInitialUnit] = useState<VocabGroup | 'all'>('all');
  const [vocabInitialMode, setVocabInitialMode] = useState<VocabMode>('flashcard');
  const [grammarInitialUnit, setGrammarInitialUnit] = useState<UnitId | null>(null);
  const [examToLaunchId, setExamToLaunchId] = useState<string | null>(null);
  const [standaloneExamKey, setStandaloneExamKey] = useState<StandaloneExamKey>('de_22');
  const [practiceSection, setPracticeSection] = useState<'drill' | 'mistakes'>('drill');

  const handleNavigate = (tab: AppTab) => {
    stopSpeaking();
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateVocab = (vocabId: string, status: VocabMastery) => {
    setProgress((prev) => updateVocabMastery(prev, vocabId, status));
  };

  const handleCompleteExam = (
    attempt: ExamAttempt,
    wrongItems: Array<{ question: Question; wrongAnswer: string; examTitle: string }>
  ) => {
    setProgress((prev) => recordExamAttempt(prev, attempt, wrongItems));
  };

  const handleRecordSingleAnswer = (
    question: Question,
    isCorrect: boolean,
    userAnswer: string,
    sourceTitle: string
  ) => {
    setProgress((prev) =>
      recordSingleAnswer(prev, question, isCorrect, userAnswer, sourceTitle)
    );
  };

  const handleResolveMistake = (questionId: string) => {
    setProgress((prev) => resolveMistake(prev, questionId));
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single text wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('overview')}
            className="text-lg font-extrabold tracking-tight text-slate-900 transition-colors hover:text-blue-700 whitespace-nowrap shrink-0"
          >
            Eng8 Master
          </button>

          {/* Zone 2: Single-line text links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-5 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'font-semibold text-blue-700'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-blue-600" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <button
            type="button"
            onClick={() => {
              setExamToLaunchId(ALL_EXAMS[0].id);
              handleNavigate('exams');
            }}
            className="h-9 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap shrink-0"
          >
            Thi thử ngay
          </button>
        </div>

        {/* Mobile & Tablet Compact Nav Row */}
        <nav
          aria-label="Điều hướng di động"
          className="flex items-center justify-between gap-1 overflow-x-auto border-t border-slate-100 bg-white px-4 py-1.5 lg:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {activeTab === 'overview' && (
          <OverviewView
            progress={progress}
            onNavigate={handleNavigate}
            onOpenUnitVocab={(unit) => {
              setVocabInitialUnit(unit);
              setVocabInitialMode('flashcard');
              handleNavigate('vocab');
            }}
            onOpenVocabDictation={() => {
              setVocabInitialUnit('all');
              setVocabInitialMode('dictation');
              handleNavigate('vocab');
            }}
            onOpenUnitGrammar={(unit) => {
              setGrammarInitialUnit(unit);
              handleNavigate('grammar');
            }}
            onStartExamById={(examId) => {
              setExamToLaunchId(examId);
              handleNavigate('exams');
            }}
            onOpenStandaloneExam={(key) => {
              setStandaloneExamKey(key);
              handleNavigate('exam_new_1');
            }}
            onOpenMistakes={() => {
              setPracticeSection(
                Object.keys(progress.mistakes).length > 0 ? 'mistakes' : 'drill'
              );
              handleNavigate('practice');
            }}
          />
        )}

        {activeTab === 'vocab' && (
          <VocabView
            key={`vocab_${vocabInitialUnit}_${vocabInitialMode}`}
            initialUnit={vocabInitialUnit}
            initialMode={vocabInitialMode}
            progress={progress}
            onUpdateMastery={handleUpdateVocab}
          />
        )}

        {activeTab === 'grammar' && (
          <GrammarView initialUnit={grammarInitialUnit} />
        )}

        {activeTab === 'outline' && <StudyOutlineView />}

        {activeTab === 'exam_new_1' && (
          <StandaloneExam1View initialExamKey={standaloneExamKey} />
        )}

        {activeTab === 'exams' && (
          <ExamCenterView
            initialExamId={examToLaunchId}
            progress={progress}
            onCompleteExam={handleCompleteExam}
            onClearInitialExam={() => setExamToLaunchId(null)}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeView
            initialSection={practiceSection}
            progress={progress}
            onRecordAnswer={handleRecordSingleAnswer}
            onResolveMistake={handleResolveMistake}
          />
        )}
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
          <p>Eng8 Master · Ôn thi Tiếng Anh lớp 8 Học kì 1 (Global Success)</p>
          <p>Tiến độ học tập được tự động lưu ngay trên trình duyệt của bạn.</p>
        </div>
      </footer>
    </div>
  );
}
