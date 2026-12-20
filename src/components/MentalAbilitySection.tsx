import React, { useMemo, useState } from 'react';
import {
  CheckSquare,
  Eye,
  Folder,
  Layers,
  Search,
  X,
} from 'lucide-react';
import { getTopicConceptSummary } from '../data/coreConceptGroups';
import {
  MENTAL_ABILITY_MODULES,
  QuizId,
  QuizProgressStats,
} from '../data/quizzes';
import { ExplorerBreadcrumb, ExplorerList, ExplorerRow } from './ExplorerList';
import { McqStudyViewer } from './McqStudyViewer';
import { NativeQuizViewer } from './NativeQuizViewer';
import { ProgressRing } from './ProgressRing';
import { TopicCoreRulesViewer } from './TopicCoreRulesViewer';

export type MentalChapterId = 'coding' | 'blood-relation' | null;
export type MentalSubView =
  | 'overview'
  | 'coding-study'
  | 'coding-core'
  | 'coding-quiz'
  | 'blood-study'
  | 'blood-core'
  | 'blood-quiz';

interface MentalAbilitySectionProps {
  selectedChapter: MentalChapterId;
  onSelectChapter: (chapter: MentalChapterId) => void;
  subView: MentalSubView;
  onChangeSubView: (view: MentalSubView) => void;
  statsByQuiz: Record<QuizId, QuizProgressStats>;
  onSyncStats: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

export const MentalAbilitySection: React.FC<MentalAbilitySectionProps> = ({
  selectedChapter,
  onSelectChapter,
  subView,
  onChangeSubView,
  statsByQuiz,
  onSyncStats,
  isDarkActive,
  onToggleTheme,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const codingMeta = MENTAL_ABILITY_MODULES[0];
  const bloodMeta = MENTAL_ABILITY_MODULES[1];

  const codingStats = statsByQuiz['mental-coding'];
  const bloodStats = statsByQuiz['mental-blood'];

  const totalQs = codingMeta.totalQuestions + bloodMeta.totalQuestions;

  const visibleModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENTAL_ABILITY_MODULES.filter((mod) => {
      if (!q) return true;
      const extraKeywords =
        mod.id === 'mental-coding'
          ? 'coding decoding কোডিং ডিকোডিং বর্ণক্রম বাংলা ইংরেজি সিরিয়াল khairul bcs bank'
          : 'blood relation রক্তের সম্পর্ক প্রজন্ম পরিবার বাবা মা ভাই বোন khairul bcs bank';
      return (
        mod.title.toLowerCase().includes(q) ||
        mod.subtitle.toLowerCase().includes(q) ||
        mod.kicker.toLowerCase().includes(q) ||
        mod.source.toLowerCase().includes(q) ||
        extraKeywords.includes(q)
      );
    });
  }, [searchQuery]);

  if (subView === 'coding-study') {
    return (
      <McqStudyViewer
        topic="mental-coding"
        title={codingMeta.title}
        subtitle={`${codingMeta.source} · ${codingMeta.totalQuestions} MCQs`}
        onBack={() => {
          onSyncStats();
          onChangeSubView('overview');
        }}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('coding-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'coding-quiz') {
    return (
      <NativeQuizViewer
        activeModule={codingMeta}
        topic="mental-coding"
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'blood-study') {
    return (
      <McqStudyViewer
        topic="mental-blood"
        title={bloodMeta.title}
        subtitle={`${bloodMeta.source} · ${bloodMeta.totalQuestions} MCQs`}
        onBack={() => {
          onSyncStats();
          onChangeSubView('overview');
        }}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('blood-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'coding-core') {
    return (
      <TopicCoreRulesViewer
        topic="mental-coding"
        title={codingMeta.title}
        subtitle={`${codingMeta.source} · ${codingMeta.totalQuestions} Qs → Core Patterns`}
        modeLabel="Core Patterns"
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('coding-quiz');
        }}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'blood-core') {
    return (
      <TopicCoreRulesViewer
        topic="mental-blood"
        title={bloodMeta.title}
        subtitle={`${bloodMeta.source} · ${bloodMeta.totalQuestions} Qs → Core Patterns`}
        modeLabel="Core Patterns"
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('blood-quiz');
        }}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'blood-quiz') {
    return (
      <NativeQuizViewer
        activeModule={bloodMeta}
        topic="mental-blood"
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  const activeChapterMeta =
    selectedChapter === 'coding'
      ? codingMeta
      : selectedChapter === 'blood-relation'
        ? bloodMeta
        : null;

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-4 sm:px-6 lg:py-6">
      {/* Header */}
      <div className="pb-4">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Mental Ability · 2 chapters · Coding &amp; Decoding ({codingMeta.totalQuestions} Qs) &amp; Blood Relation ({bloodMeta.totalQuestions} Qs) · {totalQs} Unique Qs
        </p>
        <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100 [text-wrap:balance]">
          Mental Ability
        </h1>
      </div>

      {activeChapterMeta ? (
        /* Level 2: Inside a selected chapter (3 items in list order) */
        (() => {
          const isCoding = activeChapterMeta.id === 'mental-coding';
          const stats = isCoding ? codingStats : bloodStats;
          const studyView: MentalSubView = isCoding ? 'coding-study' : 'blood-study';
          const coreView: MentalSubView = isCoding ? 'coding-core' : 'blood-core';
          const quizView: MentalSubView = isCoding ? 'coding-quiz' : 'blood-quiz';
          const patternCount = getTopicConceptSummary(
            isCoding ? 'mental-coding' : 'mental-blood'
          ).totalConcepts;

          return (
            <div>
              <ExplorerBreadcrumb
                segments={[
                  {
                    label: 'Mental Ability',
                    onClick: () => onSelectChapter(null),
                  },
                  { label: activeChapterMeta.title },
                ]}
                onBack={() => onSelectChapter(null)}
              />

              <div className="mb-3 flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 sm:px-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {activeChapterMeta.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {activeChapterMeta.source} ·{' '}
                    {stats.answered > 0
                      ? `${stats.answered}/${activeChapterMeta.totalQuestions} done · ${stats.accuracy}% accuracy`
                      : `${activeChapterMeta.totalQuestions} MCQs`}
                    {stats.hardCount > 0 ? ` · ${stats.hardCount} hard` : ''}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-xs font-semibold tabular-nums text-[#0077CC] dark:text-[#38BDF8]">
                    {stats.remaining} left
                  </span>
                  <ProgressRing percent={stats.completion} size={40} strokeWidth={3.5} />
                </div>
              </div>

              <ExplorerList>
                <ExplorerRow
                  index={1}
                  kind="file"
                  icon={<Eye className="h-4 w-4" />}
                  title={`MCQ Study (${activeChapterMeta.totalQuestions} Qs)`}
                  subtitle="উত্তর দেখুন, কঠিন মার্ক করুন ও ব্যাখ্যা পড়ুন"
                  rightLabel="Study"
                  onClick={() => onChangeSubView(studyView)}
                />
                <ExplorerRow
                  index={2}
                  kind="file"
                  icon={<Layers className="h-4 w-4" />}
                  title={`Core Patterns (${patternCount})`}
                  subtitle={`${activeChapterMeta.totalQuestions} প্রশ্ন → ${patternCount} মূল ধরন ও উদাহরণ`}
                  rightLabel={`${patternCount} patterns`}
                  onClick={() => onChangeSubView(coreView)}
                />
                <ExplorerRow
                  index={3}
                  kind="file"
                  icon={<CheckSquare className="h-4 w-4" />}
                  title={`MCQ Quiz (${activeChapterMeta.totalQuestions} Qs)`}
                  subtitle={
                    stats.hasActiveBatch
                      ? `Resume batch (${stats.activeBatchPos}/${stats.activeBatchTotal})`
                      : isCoding
                        ? 'ব্যাচ ভিত্তিক কুইজ ও কঠিন প্রশ্ন অনুশীলন'
                        : 'রক্তের সম্পর্কের কুইজ ও ভুল/কঠিন রিভিউ'
                  }
                  rightLabel={stats.hasActiveBatch ? 'Resume' : 'Start Quiz'}
                  highlight
                  onClick={() => {
                    onSyncStats();
                    onChangeSubView(quizView);
                  }}
                />
              </ExplorerList>
            </div>
          );
        })()
      ) : (
        /* Level 1: Root folder list (2 chapters in list order) */
        <div>
          <div className="relative mb-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Coding & Decoding, Blood Relation, রক্তের সম্পর্ক..."
              aria-label="Search Mental Ability chapters"
              className="min-h-[44px] w-full rounded-xl border border-slate-200/80 bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0099FF] focus:outline-none dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#38BDF8]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {visibleModules.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-8 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
              No Mental Ability chapters match &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <ExplorerList>
              {visibleModules.map((mod, idx) => {
                const isCoding = mod.id === 'mental-coding';
                const stats = isCoding ? codingStats : bloodStats;
                const patternCount = getTopicConceptSummary(
                  isCoding ? 'mental-coding' : 'mental-blood'
                ).totalConcepts;

                return (
                  <ExplorerRow
                    key={mod.id}
                    index={idx + 1}
                    kind="folder"
                    icon={<Folder className="h-4 w-4" />}
                    title={mod.title}
                    subtitle={`${mod.source} · ${mod.totalQuestions} Qs · ${patternCount} core patterns · 3 items inside`}
                    rightLabel={`${stats.remaining} left`}
                    progressPercent={stats.completion}
                    onClick={() => {
                      onSyncStats();
                      onSelectChapter(isCoding ? 'coding' : 'blood-relation');
                    }}
                  />
                );
              })}
            </ExplorerList>
          )}
        </div>
      )}
    </section>
  );
};
