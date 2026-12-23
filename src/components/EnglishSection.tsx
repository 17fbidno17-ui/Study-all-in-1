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
  ENGLISH_GRAMMAR_MODULES,
  QuizId,
  QuizModuleMeta,
  QuizProgressStats,
} from '../data/quizzes';
import { ExplorerBreadcrumb, ExplorerList, ExplorerRow } from './ExplorerList';
import { GerundLectureViewer } from './GerundLectureViewer';
import { McqStudyViewer } from './McqStudyViewer';
import { NativeQuizViewer } from './NativeQuizViewer';
import { NounLectureViewer } from './NounLectureViewer';
import { ProgressRing } from './ProgressRing';
import { QuizViewer } from './QuizViewer';
import { TopicCoreRulesViewer } from './TopicCoreRulesViewer';

export type EnglishPart = 'grammar' | 'literature' | null;
export type EnglishTopicId =
  | 'preposition'
  | 'sentence'
  | 'gerund-participle'
  | 'noun-determiner-article-number'
  | null;
export type EnglishSubView =
  | 'overview'
  | 'preposition'
  | 'sentence'
  | 'preposition-study'
  | 'sentence-study'
  | 'preposition-core'
  | 'sentence-core'
  | 'gerund-lecture'
  | 'gerund-study'
  | 'gerund-core'
  | 'gerund-quiz'
  | 'noun-lecture'
  | 'noun-study'
  | 'noun-core'
  | 'noun-quiz';

interface EnglishSectionProps {
  part: EnglishPart;
  onChangePart: (part: EnglishPart) => void;
  topic: EnglishTopicId;
  onChangeTopic: (topic: EnglishTopicId) => void;
  subView: EnglishSubView;
  onChangeSubView: (view: EnglishSubView) => void;
  statsByQuiz: Record<QuizId, QuizProgressStats>;
  onSyncStats: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}
import { AdjectiveCoreRules } from './AdjectiveCoreRules';

export const EnglishSection: React.FC<EnglishSectionProps> = ({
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
  const [adjective, setAdjective] = React.useState<'folder' | 'rules' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const totalQuestions = ENGLISH_GRAMMAR_MODULES.reduce(
    (sum, mod) => sum + mod.totalQuestions,
    0
  );
  const totalAnswered = ENGLISH_GRAMMAR_MODULES.reduce(
    (sum, mod) => sum + statsByQuiz[mod.id].answered,
    0
  );
  const grammarCompletion =
    totalQuestions > 0 ? Math.round((totalAnswered / totalQuestions) * 100) : 0;

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ENGLISH_GRAMMAR_MODULES;
    return ENGLISH_GRAMMAR_MODULES.filter((mod) => {
      const extra =
        mod.id === 'gerund-participle'
          ? 'gerund participle infinitive verbal noun master english magic'
          : mod.id === 'noun-determiner-article-number'
            ? 'noun determiner article number countable uncountable singular plural master english magic preceptors'
            : '';
      return (
        mod.title.toLowerCase().includes(q) ||
        mod.subtitle.toLowerCase().includes(q) ||
        mod.source.toLowerCase().includes(q) ||
        mod.kicker.toLowerCase().includes(q) ||
        extra.includes(q)
      );
    });
  }, [searchQuery]);

  if (subView === 'preposition-study') {
    const mod = ENGLISH_GRAMMAR_MODULES[0];
    return (
      <McqStudyViewer
        topic="preposition"
        title={mod.title}
        subtitle={`${mod.source} · ${mod.totalQuestions} MCQs`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('preposition');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'sentence-study') {
    const mod = ENGLISH_GRAMMAR_MODULES[1];
    return (
      <McqStudyViewer
        topic="sentence"
        title={mod.title}
        subtitle={`${mod.source} · ${mod.totalQuestions} MCQs`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('sentence');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'gerund-lecture') {
    return (
      <GerundLectureViewer
        onBack={() => onChangeSubView('overview')}
        onOpenStudy={() => onChangeSubView('gerund-study')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('gerund-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'gerund-study') {
    const mod = ENGLISH_GRAMMAR_MODULES[2];
    return (
      <McqStudyViewer
        topic="gerund-participle"
        title={mod.title}
        subtitle={`${mod.source} · ${mod.totalQuestions} MCQs`}
        onBack={() => {
          onSyncStats();
          onChangeSubView('overview');
        }}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('gerund-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'noun-lecture') {
    return (
      <NounLectureViewer
        onBack={() => onChangeSubView('overview')}
        onOpenStudy={() => onChangeSubView('noun-study')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('noun-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'noun-study') {
    const mod = ENGLISH_GRAMMAR_MODULES[3];
    return (
      <McqStudyViewer
        topic="noun-determiner-article-number"
        title={mod.title}
        subtitle={`${mod.source} · ${mod.totalQuestions} MCQs`}
        onBack={() => {
          onSyncStats();
          onChangeSubView('overview');
        }}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('noun-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'preposition-core') {
    const mod = ENGLISH_GRAMMAR_MODULES[0];
    return (
      <TopicCoreRulesViewer
        topic="preposition"
        title={mod.title}
        subtitle={`${mod.source} · ${mod.totalQuestions} Qs → Core Rules`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('preposition');
        }}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'sentence-core') {
    const mod = ENGLISH_GRAMMAR_MODULES[1];
    return (
      <TopicCoreRulesViewer
        topic="sentence"
        title={mod.title}
        subtitle={`${mod.source} · ${mod.totalQuestions} Qs → Core Rules`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('sentence');
        }}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'gerund-core') {
    const mod = ENGLISH_GRAMMAR_MODULES[2];
    return (
      <TopicCoreRulesViewer
        topic="gerund-participle"
        title={mod.title}
        subtitle={`${mod.source} · ${mod.totalQuestions} Qs → Core Rules`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('gerund-quiz');
        }}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'gerund-quiz') {
    const mod = ENGLISH_GRAMMAR_MODULES[2];
    return (
      <NativeQuizViewer
        activeModule={mod}
        topic="gerund-participle"
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'noun-core') {
    const mod = ENGLISH_GRAMMAR_MODULES[3];
    return (
      <TopicCoreRulesViewer
        topic="noun-determiner-article-number"
        title={mod.title}
        subtitle={`${mod.source} · ${mod.totalQuestions} Qs → Core Rules`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('noun-quiz');
        }}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'noun-quiz') {
    const mod = ENGLISH_GRAMMAR_MODULES[3];
    return (
      <NativeQuizViewer
        activeModule={mod}
        topic="noun-determiner-article-number"
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  const activeQuizModule =
    subView === 'preposition'
      ? ENGLISH_GRAMMAR_MODULES[0]
      : subView === 'sentence'
        ? ENGLISH_GRAMMAR_MODULES[1]
        : null;

  if (activeQuizModule) {
    return (
      <QuizViewer
        activeModule={activeQuizModule}
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  const selectedTopicMeta = topic
    ? ENGLISH_GRAMMAR_MODULES.find((m) => m.id === topic) ?? null
    : null;

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-4 sm:px-6 lg:py-6">
      {/* Header */}
      <div className="pb-4">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          English · 2 parts · {totalQuestions} Grammar MCQs
          {totalAnswered > 0 ? ` · ${totalAnswered}/${totalQuestions} done` : ''}
        </p>
        <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100 [text-wrap:balance]">
          English
        </h1>
      </div>

      {/* Level 1: Root folder list (ONLY 2 parts in list order) */}
      {part === null ? (
        <ExplorerList>
          <ExplorerRow
            index={1}
            kind="folder"
            icon={<Folder className="h-4 w-4" />}
            title="English Grammar"
            subtitle={`4 topics · ${totalQuestions} Qs · Preposition, Sentence, Gerund & Noun/Det/Article/Number`}
            rightLabel={`${totalQuestions} Qs`}
            progressPercent={grammarCompletion}
            onClick={() => {
              onSyncStats();
              onChangeTopic(null);
              onChangePart('grammar');
            }}
          />
          <ExplorerRow
            index={2}
            kind="folder"
            icon={<Folder className="h-4 w-4" />}
            title="English Literature"
            subtitle="Periods, authors & literary works · Ready for lectures & quizzes"
            rightLabel="0 items"
            onClick={() => {
              onChangeTopic(null);
              onChangePart('literature');
            }}
          />
        </ExplorerList>
      ) : part === 'literature' ? (
        <div>
          <ExplorerBreadcrumb
            segments={[
              { label: 'English', onClick: () => onChangePart(null) },
              { label: 'English Literature' },
            ]}
            onBack={() => onChangePart(null)}
          />
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-[#262a34] dark:bg-[#1b1e24]">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/12 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300">
                <BookText className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  English Literature
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  This folder is organized for English Literature lectures (periods, authors, literary works) and MCQ quizzes.
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  Upload or add literature materials anytime to populate items here.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : part === 'grammar' && adjective ? (
        <div>
          <ExplorerBreadcrumb
            segments={[
              { label: 'English Grammar', onClick: () => setAdjective(null) },
              ...(adjective === 'rules'
                ? [{ label: 'Adjective', onClick: () => setAdjective('folder') }, { label: 'Core Rules' }]
                : [{ label: 'Adjective' }]),
            ]}
            onBack={() => setAdjective(adjective === 'rules' ? 'folder' : null)}
          />
          {adjective === 'rules' ? (
            <AdjectiveCoreRules />
          ) : (
            <ExplorerList>
              <ExplorerRow
                index={1}
                kind="folder"
                icon={<Folder className="h-4 w-4" />}
                title="Core Rules"
                subtitle="Types, rules & examples"
                rightLabel="13 rules"
                onClick={() => setAdjective('rules')}
              />
            </ExplorerList>
          )}
        </div>
      ) : selectedTopicMeta ? (
        /* Level 3: Inside a specific Grammar Topic (only that topic's items in list order) */
        (() => {
          const st = statsByQuiz[selectedTopicMeta.id];
          const isGerund = selectedTopicMeta.id === 'gerund-participle';
          const isNoun = selectedTopicMeta.id === 'noun-determiner-article-number';
          const topicKey = selectedTopicMeta.id;
          const coreCount = getTopicConceptSummary(topicKey).totalConcepts;
          const studyView: EnglishSubView =
            selectedTopicMeta.id === 'preposition'
              ? 'preposition-study'
              : isGerund
                ? 'gerund-study'
                : isNoun
                  ? 'noun-study'
                  : 'sentence-study';
          const coreView: EnglishSubView =
            selectedTopicMeta.id === 'preposition'
              ? 'preposition-core'
              : isGerund
                ? 'gerund-core'
                : isNoun
                  ? 'noun-core'
                  : 'sentence-core';
          const quizView: EnglishSubView =
            selectedTopicMeta.id === 'preposition'
              ? 'preposition'
              : isGerund
                ? 'gerund-quiz'
                : isNoun
                  ? 'noun-quiz'
                  : 'sentence';
          const statusText = st.hasActiveBatch
            ? `Batch in progress (${st.activeBatchPos}/${st.activeBatchTotal})`
            : st.answered > 0
              ? `${st.answered}/${selectedTopicMeta.totalQuestions} done · ${st.accuracy}% accuracy`
              : `${selectedTopicMeta.totalQuestions} questions ready`;

          let rowNumber = 1;

          return (
            <div>
              <ExplorerBreadcrumb
                segments={[
                  {
                    label: 'English',
                    onClick: () => {
                      onChangeTopic(null);
                      onChangePart(null);
                    },
                  },
                  {
                    label: 'English Grammar',
                    onClick: () => onChangeTopic(null),
                  },
                  { label: selectedTopicMeta.title },
                ]}
                onBack={() => onChangeTopic(null)}
              />

              {/* Compact Topic Info Strip */}
              <div className="mb-3 flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 sm:px-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {selectedTopicMeta.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {selectedTopicMeta.source} · {statusText}
                    {st.hardCount > 0 ? ` · ${st.hardCount} hard` : ''}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-xs font-semibold tabular-nums text-[#0077CC] dark:text-[#38BDF8]">
                    {st.remaining} left
                  </span>
                  <ProgressRing percent={st.completion} size={40} strokeWidth={3.5} />
                </div>
              </div>

              <ExplorerList>
                {selectedTopicMeta.hasLecture && (
                  <ExplorerRow
                    index={rowNumber++}
                    kind="file"
                    icon={<BookText className="h-4 w-4" />}
                    title="Rules & Notes"
                    subtitle={
                      isNoun
                        ? 'Noun kinds, PAD trick, Determiners, Articles & Number plurals'
                        : '7 positions, comparison table & tricks'
                    }
                    rightLabel="Lecture"
                    onClick={() => onChangeSubView(isNoun ? 'noun-lecture' : 'gerund-lecture')}
                  />
                )}
                <ExplorerRow
                  index={rowNumber++}
                  kind="file"
                  icon={<Eye className="h-4 w-4" />}
                  title={`MCQ Study (${selectedTopicMeta.totalQuestions} Qs)`}
                  subtitle="Exam tags, most repeated & reveal answer"
                  rightLabel="Study"
                  onClick={() => onChangeSubView(studyView)}
                />
                <ExplorerRow
                  index={rowNumber++}
                  kind="file"
                  icon={<Layers className="h-4 w-4" />}
                  title={`Core Rules (${coreCount} rules)`}
                  subtitle={`${selectedTopicMeta.totalQuestions} Qs reduced to ${coreCount} formulas + examples`}
                  rightLabel={`${coreCount} rules`}
                  onClick={() => onChangeSubView(coreView)}
                />
                <ExplorerRow
                  index={rowNumber++}
                  kind="file"
                  icon={<CheckSquare className="h-4 w-4" />}
                  title={`Quiz · Practice (${selectedTopicMeta.totalQuestions} Qs)`}
                  subtitle={
                    st.hasActiveBatch
                      ? `Resume batch (${st.activeBatchPos}/${st.activeBatchTotal})`
                      : statusText
                  }
                  rightLabel={st.hasActiveBatch ? 'Resume' : 'Start Quiz'}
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
        /* Level 2: Inside English Grammar (3 topics in list order) */
        <div>
          <ExplorerBreadcrumb
            segments={[
              { label: 'English', onClick: () => onChangePart(null) },
              { label: 'English Grammar' },
            ]}
            onBack={() => onChangePart(null)}
          />

          <div className="relative mb-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Preposition, Sentence, Gerund, Noun, Determiner, Article & Number..."
              aria-label="Search English Grammar topics"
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

          {filteredModules.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-8 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
              No English Grammar topics match &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <ExplorerList>
            <ExplorerRow
              index={1}
              kind="folder"
              icon={<Folder className="h-4 w-4" />}
              title="Adjective"
              subtitle="Core Rules"
              rightLabel="13 rules"
              onClick={() => setAdjective('folder')}
            />
              {filteredModules.map((mod: QuizModuleMeta, idx: number) => {
                const st = statsByQuiz[mod.id];
                const coreCount = getTopicConceptSummary(mod.id).totalConcepts;
                const itemCount = mod.hasLecture ? 4 : 3;

                return (
                  <ExplorerRow
                    key={mod.id}
                    index={idx + 2}
                    kind="folder"
                    icon={<Folder className="h-4 w-4" />}
                    title={mod.title}
                    subtitle={`${mod.source} · ${mod.totalQuestions} Qs · ${coreCount} core rules · ${itemCount} items inside`}
                    rightLabel={`${st.remaining} left`}
                    progressPercent={st.completion}
                    onClick={() => {
                      onSyncStats();
                      onChangeTopic(
                        mod.id === 'preposition' ||
                          mod.id === 'sentence' ||
                          mod.id === 'gerund-participle' ||
                          mod.id === 'noun-determiner-article-number'
                          ? mod.id
                          : null
                      );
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
