import React, { useMemo, useState } from 'react';
import {
  BookText,
  CheckSquare,
  Eye,
  Folder,
  Layers,
  Search,
  X,
} from 'lucide-react';
import { getTopicConceptSummary } from '../data/coreConceptGroups';
import {
  BANK_MATH_MODULES,
  MATH_MODULES,
  QuizId,
  QuizProgressStats,
} from '../data/quizzes';
import { ExplorerBreadcrumb, ExplorerList, ExplorerRow } from './ExplorerList';
import { MathLectureViewer } from './MathLectureViewer';
import { McqStudyViewer } from './McqStudyViewer';
import { NativeQuizViewer } from './NativeQuizViewer';
import { ProgressRing } from './ProgressRing';
import { TopicCoreRulesViewer } from './TopicCoreRulesViewer';

export type MathPart = 'math' | 'bank-math' | null;
export type MathTopicId =
  | 'math-exponent'
  | 'bank-math-exponent'
  | 'math-logarithm'
  | null;
export type MathSubView =
  | 'overview'
  | 'math-lecture'
  | 'math-study'
  | 'math-core'
  | 'math-quiz'
  | 'bank-lecture'
  | 'bank-study'
  | 'bank-core'
  | 'bank-quiz'
  | 'log-lecture'
  | 'log-study'
  | 'log-core'
  | 'log-quiz';

interface MathSectionProps {
  part: MathPart;
  onChangePart: (part: MathPart) => void;
  topic: MathTopicId;
  onChangeTopic: (topic: MathTopicId) => void;
  subView: MathSubView;
  onChangeSubView: (view: MathSubView) => void;
  statsByQuiz: Record<QuizId, QuizProgressStats>;
  onSyncStats: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

export const MathSection: React.FC<MathSectionProps> = ({
  part,
  onChangePart,
  topic,
  onChangeTopic,
  subView,
  onChangeSubView,
  statsByQuiz,
  onSyncStats,
  isDarkActive,
  onToggleTheme,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const mathMeta = MATH_MODULES[0];
  const mathStats = statsByQuiz['math-exponent'];

  const logMeta = MATH_MODULES[1];
  const logStats = statsByQuiz['math-logarithm'];

  const bankMeta = BANK_MATH_MODULES[0];
  const bankStats = statsByQuiz['bank-math-exponent'];

  const isMathPart = part === 'math';
  const isLogTopic = topic === 'math-logarithm';
  const activeMeta =
    topic === 'bank-math-exponent' || part === 'bank-math'
      ? bankMeta
      : isLogTopic
        ? logMeta
        : mathMeta;
  const activeStats =
    topic === 'bank-math-exponent' || part === 'bank-math'
      ? bankStats
      : isLogTopic
        ? logStats
        : mathStats;
  const partTitle = isMathPart ? 'Math (সাধারণ গণিত)' : 'Bank Math';

  const generalTotalQ = mathMeta.totalQuestions + logMeta.totalQuestions;
  const generalAnswered = mathStats.answered + logStats.answered;
  const generalCompletion =
    generalTotalQ > 0 ? Math.round((generalAnswered / generalTotalQ) * 100) : 0;

  const filteredPartModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = isMathPart ? MATH_MODULES : BANK_MATH_MODULES;
    if (!q || part === null) return list;
    return list.filter((m) => {
      const keywords =
        m.id === 'math-exponent'
          ? 'exponent সূচক পাওয়ার ভিত্তি বর্গমূল khairul bcs'
          : m.id === 'math-logarithm'
            ? 'logarithm log লগারিদম ভিত্তি khairul preceptors digest'
            : 'exponent bank math working tools bcs ibps bibm iba fbs eminent';
      return (
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q) ||
        m.source.toLowerCase().includes(q) ||
        keywords.includes(q)
      );
    });
  }, [isMathPart, part, searchQuery]);

  if (subView === 'math-lecture') {
    return (
      <MathLectureViewer
        variant="math"
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('math-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'math-study') {
    return (
      <McqStudyViewer
        topic="math-exponent"
        title={mathMeta.title}
        subtitle={`${mathMeta.source} · ${mathMeta.totalQuestions} MCQs`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('math-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'math-quiz') {
    return (
      <NativeQuizViewer
        activeModule={mathMeta}
        topic="math-exponent"
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'bank-lecture') {
    return (
      <MathLectureViewer
        variant="bank-math"
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('bank-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'bank-study') {
    return (
      <McqStudyViewer
        topic="bank-math-exponent"
        title={bankMeta.title}
        subtitle={`${bankMeta.source} · ${bankMeta.totalQuestions} MCQs`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('bank-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'math-core') {
    return (
      <TopicCoreRulesViewer
        topic="math-exponent"
        title={mathMeta.title}
        subtitle={`${mathMeta.source} · ${mathMeta.totalQuestions} Qs → Core Formulas`}
        modeLabel="Core Formulas"
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('math-quiz');
        }}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'bank-core') {
    return (
      <TopicCoreRulesViewer
        topic="bank-math-exponent"
        title={bankMeta.title}
        subtitle={`${bankMeta.source} · ${bankMeta.totalQuestions} Qs → Core Formulas`}
        modeLabel="Core Formulas"
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('bank-quiz');
        }}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'bank-quiz') {
    return (
      <NativeQuizViewer
        activeModule={bankMeta}
        topic="bank-math-exponent"
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'log-lecture') {
    return (
      <MathLectureViewer
        variant="logarithm"
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('log-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'log-study') {
    return (
      <McqStudyViewer
        topic="math-logarithm"
        title={logMeta.title}
        subtitle={`${logMeta.source} · ${logMeta.totalQuestions} MCQs`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('log-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'log-core') {
    return (
      <TopicCoreRulesViewer
        topic="math-logarithm"
        title={logMeta.title}
        subtitle={`${logMeta.source} · ${logMeta.totalQuestions} Qs → Core Formulas`}
        modeLabel="Core Formulas"
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('log-quiz');
        }}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'log-quiz') {
    return (
      <NativeQuizViewer
        activeModule={logMeta}
        topic="math-logarithm"
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  const totalMathAll = generalTotalQ + bankMeta.totalQuestions;
  const mathCoreCount = getTopicConceptSummary('math-exponent').totalConcepts;
  const bankCoreCount = getTopicConceptSummary('bank-math-exponent').totalConcepts;
  const logCoreCount = getTopicConceptSummary('math-logarithm').totalConcepts;
  const activeCoreCount =
    activeMeta.id === 'math-exponent'
      ? mathCoreCount
      : activeMeta.id === 'math-logarithm'
        ? logCoreCount
        : bankCoreCount;

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-4 sm:px-6 lg:py-6">
      {/* Header */}
      <div className="pb-4">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Math · 2 parts · Math ({generalTotalQ} Qs) &amp; Bank Math ({bankMeta.totalQuestions} Qs) · {totalMathAll} Unique Qs
        </p>
        <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100 [text-wrap:balance]">
          Math
        </h1>
      </div>

      {/* Level 1: Root folder list (2 parts in list order) */}
      {part === null ? (
        <ExplorerList>
          <ExplorerRow
            index={1}
            kind="folder"
            icon={<Folder className="h-4 w-4" />}
            title="Math (সাধারণ গণিত)"
            subtitle={`2 topics · ${mathMeta.title} & ${logMeta.title} · ${generalTotalQ} Qs`}
            rightLabel={`${generalTotalQ} Qs`}
            progressPercent={generalCompletion}
            onClick={() => {
              onSyncStats();
              onChangeTopic(null);
              onChangePart('math');
            }}
          />
          <ExplorerRow
            index={2}
            kind="folder"
            icon={<Folder className="h-4 w-4" />}
            title="Bank Math"
            subtitle={`1 topic · ${bankMeta.title} · ${bankMeta.totalQuestions} Qs · Eminent 7 in 1, IBA & BIBM`}
            rightLabel={`${bankMeta.totalQuestions} Qs`}
            progressPercent={bankStats.completion}
            onClick={() => {
              onSyncStats();
              onChangeTopic(null);
              onChangePart('bank-math');
            }}
          />
        </ExplorerList>
      ) : topic !== null ? (
        /* Level 3: Inside selected Math/Bank Math topic (4 items in list order) */
        <div>
          <ExplorerBreadcrumb
            segments={[
              {
                label: 'Math',
                onClick: () => {
                  onChangeTopic(null);
                  onChangePart(null);
                },
              },
              {
                label: partTitle,
                onClick: () => onChangeTopic(null),
              },
              { label: activeMeta.title },
            ]}
            onBack={() => onChangeTopic(null)}
          />

          <div className="mb-3 flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 sm:px-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
            <div className="min-w-0">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {activeMeta.title}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {activeMeta.source} ·{' '}
                {activeStats.answered > 0
                  ? `${activeStats.answered}/${activeMeta.totalQuestions} done · ${activeStats.accuracy}% accuracy`
                  : `${activeMeta.totalQuestions} unique MCQs + full lecture notes`}
                {activeStats.hardCount > 0 ? ` · ${activeStats.hardCount} hard` : ''}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-xs font-semibold tabular-nums text-[#0077CC] dark:text-[#38BDF8]">
                {activeStats.remaining} left
              </span>
              <ProgressRing percent={activeStats.completion} size={40} strokeWidth={3.5} />
            </div>
          </div>

          <ExplorerList>
            <ExplorerRow
              index={1}
              kind="file"
              icon={<BookText className="h-4 w-4" />}
              title={
                isMathPart ? 'Lecture · লেকচার' : 'Lecture · Working Tools'
              }
              subtitle={
                activeMeta.id === 'math-exponent'
                  ? '১৫টি সূত্র, পাওয়ার চার্ট ও সমাধান কৌশল'
                  : activeMeta.id === 'math-logarithm'
                    ? '৯টি মূল সূত্র, প্রয়োজনীয় শর্তাবলি ও সমাধান কৌশল'
                    : 'Index laws, K-method, IBA & BIBM patterns'
              }
              rightLabel="Lecture"
              onClick={() =>
                onChangeSubView(
                  activeMeta.id === 'math-exponent'
                    ? 'math-lecture'
                    : activeMeta.id === 'math-logarithm'
                      ? 'log-lecture'
                      : 'bank-lecture'
                )
              }
            />
            <ExplorerRow
              index={2}
              kind="file"
              icon={<Eye className="h-4 w-4" />}
              title={`MCQ Practice (${activeMeta.totalQuestions} Qs)`}
              subtitle={
                isMathPart
                  ? 'উত্তর দেখুন ও ধাপে ধাপে সমাধান পড়ুন'
                  : 'Reveal answers & step-by-step solutions'
              }
              rightLabel="Study"
              onClick={() =>
                onChangeSubView(
                  activeMeta.id === 'math-exponent'
                    ? 'math-study'
                    : activeMeta.id === 'math-logarithm'
                      ? 'log-study'
                      : 'bank-study'
                )
              }
            />
            <ExplorerRow
              index={3}
              kind="file"
              icon={<Layers className="h-4 w-4" />}
              title={`Core Formulas (${activeCoreCount})`}
              subtitle={`${activeMeta.totalQuestions} Qs → ${activeCoreCount} formulas + examples`}
              rightLabel={`${activeCoreCount} formulas`}
              onClick={() =>
                onChangeSubView(
                  activeMeta.id === 'math-exponent'
                    ? 'math-core'
                    : activeMeta.id === 'math-logarithm'
                      ? 'log-core'
                      : 'bank-core'
                )
              }
            />
            <ExplorerRow
              index={4}
              kind="file"
              icon={<CheckSquare className="h-4 w-4" />}
              title={
                isMathPart
                  ? `Quiz · অনুশীলন (${activeMeta.totalQuestions} Qs)`
                  : `Quiz · Test Mode (${activeMeta.totalQuestions} Qs)`
              }
              subtitle={
                activeStats.hasActiveBatch
                  ? `Resume batch (${activeStats.activeBatchPos}/${activeStats.activeBatchTotal})`
                  : activeMeta.id === 'math-exponent'
                    ? "Khairul's Basic Math & BCS MCQs"
                    : activeMeta.id === 'math-logarithm'
                      ? "Khairul's Basic Math & Preceptors' Digest MCQs"
                      : 'Eminent Bank, Arts, FBS, BIBM & IBA MCQs'
              }
              rightLabel={activeStats.hasActiveBatch ? 'Resume' : 'Start Quiz'}
              highlight
              onClick={() => {
                onSyncStats();
                onChangeSubView(
                  activeMeta.id === 'math-exponent'
                    ? 'math-quiz'
                    : activeMeta.id === 'math-logarithm'
                      ? 'log-quiz'
                      : 'bank-quiz'
                );
              }}
            />
          </ExplorerList>
        </div>
      ) : (
        /* Level 2: Inside Math or Bank Math (topic folder list) */
        <div>
          <ExplorerBreadcrumb
            segments={[
              { label: 'Math', onClick: () => onChangePart(null) },
              { label: partTitle },
            ]}
            onBack={() => onChangePart(null)}
          />

          <div className="relative mb-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isMathPart
                  ? 'Search সূচক (Exponent), লগারিদম (Logarithm), সূত্র, খাইরুলস...'
                  : 'Search Exponent, Bank Math, Eminent 7 in 1, BIBM, IBA...'
              }
              aria-label="Search Math topics"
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

          {filteredPartModules.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-8 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
              No {partTitle} topics match &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <ExplorerList>
              {filteredPartModules.map((mod, idx) => {
                const modStats = statsByQuiz[mod.id];
                const coreCount = getTopicConceptSummary(mod.id).totalConcepts;
                return (
                  <ExplorerRow
                    key={mod.id}
                    index={idx + 1}
                    kind="folder"
                    icon={<Folder className="h-4 w-4" />}
                    title={mod.title}
                    subtitle={`${mod.source} · ${mod.totalQuestions} Qs · ${coreCount} core formulas · 4 items inside`}
                    rightLabel={`${modStats.remaining} left`}
                    progressPercent={modStats.completion}
                    onClick={() => {
                      onSyncStats();
                      onChangeTopic(mod.id as MathTopicId);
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
