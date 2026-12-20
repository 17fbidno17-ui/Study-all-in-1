import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  ChevronRight,
  Eye,
  EyeOff,
  Search,
  X,
} from 'lucide-react';
import {
  P2A_DONE_STORAGE_KEY,
  P2A_EXAM_DISTRIBUTION,
  P2A_HARD_STORAGE_KEY,
  P2A_SUBJECTS,
  P2A_TOTAL_CONCEPTS,
  P2A_TOTAL_QUESTIONS,
  P2A_TOTAL_THREE_STAR,
  getP2AItemKey,
  readP2ABooleanMap,
  writeP2ABooleanMap,
  type P2AConcept,
  type P2AAskedOnce,
  type P2ASubject,
} from '../data/p2aSuggestions';
import { P2ASubjectViewer } from './P2ASubjectViewer';

type OverviewTab = 'subjects' | 'hard' | 'blueprint';

interface P2ASuggestionSectionProps {
  selectedSubjectId: string | null;
  onSelectSubject: (subjectId: string | null) => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

interface GlobalMatch {
  key: string;
  subject: P2ASubject;
  kind: 'concept' | 'once';
  title: string;
  topicArea: string;
  stars?: 3 | 2;
  answer?: string;
  bcs?: string;
  askedCount?: number;
  concept?: P2AConcept;
  once?: P2AAskedOnce;
}

export const P2ASuggestionSection: React.FC<P2ASuggestionSectionProps> = ({
  selectedSubjectId,
  onSelectSubject,
  isDarkActive,
  onToggleTheme,
}) => {
  const [overviewTab, setOverviewTab] = useState<OverviewTab>('subjects');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAnswers, setShowAnswers] = useState(true);
  const [hardMap, setHardMap] = useState<Record<string, boolean>>(() =>
    readP2ABooleanMap(P2A_HARD_STORAGE_KEY)
  );
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>(() =>
    readP2ABooleanMap(P2A_DONE_STORAGE_KEY)
  );

  const toggleHard = (key: string) => {
    setHardMap((prev) => {
      const next = { ...prev };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = true;
      }
      writeP2ABooleanMap(P2A_HARD_STORAGE_KEY, next);
      return next;
    });
  };

  const toggleDone = (key: string) => {
    setDoneMap((prev) => {
      const next = { ...prev };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = true;
      }
      writeP2ABooleanMap(P2A_DONE_STORAGE_KEY, next);
      return next;
    });
  };

  const totalHardCount = useMemo(
    () => Object.keys(hardMap).filter((k) => hardMap[k]).length,
    [hardMap]
  );

  const totalDoneCount = useMemo(
    () => Object.keys(doneMap).filter((k) => doneMap[k]).length,
    [doneMap]
  );

  const hardItemsList = useMemo<GlobalMatch[]>(() => {
    const list: GlobalMatch[] = [];
    for (const subject of P2A_SUBJECTS) {
      for (const concept of subject.concepts) {
        const key = getP2AItemKey(subject.id, concept.id);
        if (hardMap[key]) {
          list.push({
            key,
            subject,
            kind: 'concept',
            title: concept.concept,
            topicArea: concept.topicArea,
            stars: concept.stars,
            askedCount: concept.askedItems.length,
            concept,
          });
        }
      }
      for (const once of subject.askedOnce) {
        const key = getP2AItemKey(subject.id, once.id);
        if (hardMap[key]) {
          list.push({
            key,
            subject,
            kind: 'once',
            title: once.question,
            topicArea: once.topicArea,
            answer: once.answer,
            bcs: once.bcs,
            once,
          });
        }
      }
    }
    return list;
  }, [hardMap]);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const globalSearchMatches = useMemo<GlobalMatch[]>(() => {
    if (!trimmedQuery) return [];
    const matches: GlobalMatch[] = [];
    for (const subject of P2A_SUBJECTS) {
      for (const concept of subject.concepts) {
        const hit =
          concept.concept.toLowerCase().includes(trimmedQuery) ||
          concept.topicArea.toLowerCase().includes(trimmedQuery) ||
          concept.alsoRead.toLowerCase().includes(trimmedQuery) ||
          concept.askedItems.some(
            (i) =>
              i.question.toLowerCase().includes(trimmedQuery) ||
              i.answer.toLowerCase().includes(trimmedQuery)
          );
        if (hit) {
          matches.push({
            key: getP2AItemKey(subject.id, concept.id),
            subject,
            kind: 'concept',
            title: concept.concept,
            topicArea: concept.topicArea,
            stars: concept.stars,
            askedCount: concept.askedItems.length,
            concept,
          });
        }
      }
      for (const once of subject.askedOnce) {
        const hit =
          once.question.toLowerCase().includes(trimmedQuery) ||
          once.answer.toLowerCase().includes(trimmedQuery) ||
          once.topicArea.toLowerCase().includes(trimmedQuery);
        if (hit) {
          matches.push({
            key: getP2AItemKey(subject.id, once.id),
            subject,
            kind: 'once',
            title: once.question,
            topicArea: once.topicArea,
            answer: once.answer,
            bcs: once.bcs,
            once,
          });
        }
      }
      if (matches.length >= 120) break;
    }
    return matches;
  }, [trimmedQuery]);

  const selectedIndex = selectedSubjectId
    ? P2A_SUBJECTS.findIndex((s) => s.id === selectedSubjectId)
    : -1;

  if (selectedIndex >= 0) {
    const subject = P2A_SUBJECTS[selectedIndex];
    return (
      <P2ASubjectViewer
        subject={subject}
        subjectIndex={selectedIndex}
        totalSubjects={P2A_SUBJECTS.length}
        prevSubject={selectedIndex > 0 ? P2A_SUBJECTS[selectedIndex - 1] : null}
        nextSubject={
          selectedIndex < P2A_SUBJECTS.length - 1
            ? P2A_SUBJECTS[selectedIndex + 1]
            : null
        }
        hardMap={hardMap}
        doneMap={doneMap}
        onToggleHard={toggleHard}
        onToggleDone={toggleDone}
        onSelectSubject={(id) => onSelectSubject(id)}
        onBack={() => onSelectSubject(null)}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  const totalBlueprintMarks = P2A_EXAM_DISTRIBUTION.reduce(
    (sum, item) => sum + item.marks,
    0
  );

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-4 sm:px-6 lg:py-6">
      {/* Header */}
      <div className="flex flex-col gap-3 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            35th–50th BCS Analysis · {P2A_SUBJECTS.length} subjects · {P2A_TOTAL_QUESTIONS} questions ·{' '}
            {P2A_TOTAL_THREE_STAR} ★★★ concepts
            {totalDoneCount > 0 ? ` · ${totalDoneCount}/${P2A_TOTAL_CONCEPTS} done` : ''}
          </p>
          <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100 [text-wrap:balance]">
            P2A Last Minute Suggestion
          </h1>
        </div>

        {/* Segmented Switcher */}
        <div
          className="inline-flex w-full items-center gap-1 rounded-xl border border-slate-200/80 bg-white p-1 sm:w-auto dark:border-[#262a34] dark:bg-[#1b1e24]"
          role="tablist"
          aria-label="P2A suggestion views"
        >
          {(
            [
              { id: 'subjects', label: `Subjects (${P2A_SUBJECTS.length})` },
              { id: 'hard', label: `Hard (${totalHardCount})` },
              { id: 'blueprint', label: 'Marks (200)' },
            ] as const
          ).map((tab) => {
            const active = overviewTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setOverviewTab(tab.id)}
                className={`min-h-[38px] flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap sm:flex-none ${
                  active
                    ? 'bg-[#0099FF] text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any topic, concept or question across all 10 subjects..."
            aria-label="Search P2A Last Minute Suggestion"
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

        {(trimmedQuery || overviewTab === 'hard') && (
          <button
            type="button"
            onClick={() => setShowAnswers((prev) => !prev)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0099FF] hover:text-[#0099FF] whitespace-nowrap dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-200"
          >
            {showAnswers ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                <span>Hide Answers</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                <span>Show Answers</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Global Search Results in List Order */}
      {trimmedQuery ? (
        <div className="space-y-2">
          <div className="px-1 text-xs text-slate-500 dark:text-slate-400">
            {globalSearchMatches.length} result{globalSearchMatches.length === 1 ? '' : 's'}
            {globalSearchMatches.length >= 120 ? ' (showing first 120)' : ''} for &ldquo;
            {searchQuery.trim()}&rdquo;
          </div>
          {globalSearchMatches.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-10 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
              No matching concepts or questions found across the 10 subjects.
            </div>
          ) : (
            <ol className="divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:divide-[#262a34] dark:border-[#262a34] dark:bg-[#1b1e24]">
              {globalSearchMatches.map((item, idx) => {
                const isHard = Boolean(hardMap[item.key]);
                return (
                  <li
                    key={item.key}
                    className="flex items-start gap-2.5 px-3.5 py-3 sm:px-5"
                  >
                    <span className="mt-0.5 w-6 shrink-0 text-right text-xs font-semibold tabular-nums text-slate-400 dark:text-slate-500">
                      {idx + 1}.
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectSubject(item.subject.id)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-[#0077CC] dark:text-[#38BDF8]">
                          {String(item.subject.order).padStart(2, '0')}. {item.subject.title}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.topicArea}</span>
                        {item.stars && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span
                              className={
                                item.stars === 3
                                  ? 'font-semibold text-amber-600 dark:text-amber-400'
                                  : 'font-semibold text-[#0077CC] dark:text-[#38BDF8]'
                              }
                            >
                              {item.stars === 3 ? '★★★' : '★★'}
                            </span>
                          </>
                        )}
                      </div>
                      <div className="font-bangla-book mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.title}
                        {item.kind === 'once' && showAnswers && item.answer && (
                          <span className="font-semibold text-[#0077CC] dark:text-[#38BDF8]">
                            {' '}
                            — {item.answer}
                          </span>
                        )}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleHard(item.key)}
                      aria-label={isHard ? 'Remove hard mark' : 'Mark as hard'}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isHard
                          ? 'bg-amber-500/15 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300'
                          : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#262a34] dark:hover:text-slate-200'
                      }`}
                    >
                      <Bookmark className="h-4 w-4" fill={isHard ? 'currentColor' : 'none'} />
                    </button>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      ) : overviewTab === 'subjects' ? (
        /* Ordered List of All 10 Subjects */
        <ol className="divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:divide-[#262a34] dark:border-[#262a34] dark:bg-[#1b1e24]">
          {P2A_SUBJECTS.map((subject, idx) => {
            const threeStar = subject.concepts.filter((c) => c.stars === 3).length;
            const doneCount = subject.concepts.filter(
              (c) => doneMap[getP2AItemKey(subject.id, c.id)]
            ).length;
            const hardCount =
              subject.concepts.filter((c) => hardMap[getP2AItemKey(subject.id, c.id)])
                .length +
              subject.askedOnce.filter((o) => hardMap[getP2AItemKey(subject.id, o.id)])
                .length;

            return (
              <li key={subject.id}>
                <button
                  type="button"
                  onClick={() => onSelectSubject(subject.id)}
                  className="flex min-h-[68px] w-full items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-[#f5f6fa]/90 sm:gap-4 sm:px-5 dark:hover:bg-[#232730]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0099FF]/10 text-xs font-bold tabular-nums text-[#0077CC] dark:bg-[#38BDF8]/12 dark:text-[#38BDF8]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="font-bangla-book text-[15px] font-bold text-slate-900 dark:text-slate-100">
                        {subject.banglaTitle}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {subject.title}
                      </span>
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <span>{subject.marksInfo}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-600 dark:text-amber-400 font-medium">
                        ★★★ {threeStar}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{subject.concepts.length} concepts</span>
                      <span aria-hidden="true">·</span>
                      <span>{subject.askedOnce.length} once</span>
                      {doneCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-emerald-700 dark:text-emerald-400">
                            {doneCount}/{subject.concepts.length} done
                          </span>
                        </>
                      )}
                      {hardCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-amber-700 dark:text-amber-400">
                            {hardCount} hard
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <span className="hidden text-xs font-semibold tabular-nums text-slate-700 sm:inline dark:text-slate-300">
                      {subject.totalQuestions} Qs
                    </span>
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      ) : overviewTab === 'hard' ? (
        /* All Marked-Hard Items Across All Subjects */
        hardItemsList.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-10 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
            No P2A items marked hard yet. Open any subject and tap the bookmark icon on difficult concepts or questions to review them together here.
          </div>
        ) : (
          <ol className="divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:divide-[#262a34] dark:border-[#262a34] dark:bg-[#1b1e24]">
            {hardItemsList.map((item, idx) => (
              <li
                key={item.key}
                className="flex items-start gap-2.5 px-3.5 py-3 sm:px-5"
              >
                <span className="mt-0.5 w-6 shrink-0 text-right text-xs font-semibold tabular-nums text-slate-400 dark:text-slate-500">
                  {idx + 1}.
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <button
                      type="button"
                      onClick={() => onSelectSubject(item.subject.id)}
                      className="font-semibold text-[#0077CC] hover:underline dark:text-[#38BDF8]"
                    >
                      {String(item.subject.order).padStart(2, '0')}. {item.subject.banglaTitle}
                    </button>
                    <span aria-hidden="true">·</span>
                    <span>{item.topicArea}</span>
                    {item.stars && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            item.stars === 3
                              ? 'font-semibold text-amber-600 dark:text-amber-400'
                              : 'font-semibold text-[#0077CC] dark:text-[#38BDF8]'
                          }
                        >
                          {item.stars === 3 ? '★★★' : '★★'}
                        </span>
                      </>
                    )}
                    {item.bcs && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{item.bcs}</span>
                      </>
                    )}
                  </div>
                  <div className="font-bangla-book mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.title}
                    {item.kind === 'once' && showAnswers && item.answer && (
                      <span className="text-[#0077CC] dark:text-[#38BDF8]">
                        {' '}
                        — {item.answer}
                      </span>
                    )}
                  </div>
                  {item.kind === 'concept' && item.concept && (
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                      {item.concept.askedItems.map((q, qIdx) => (
                        <li key={qIdx} className="font-bangla-book leading-relaxed">
                          • {q.question}
                          {showAnswers && (
                            <span className="font-semibold text-[#0077CC] dark:text-[#38BDF8]">
                              {' '}
                              — {q.answer}
                            </span>
                          )}{' '}
                          <span className="text-slate-400">({q.bcs})</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => toggleHard(item.key)}
                  aria-label="Remove hard mark"
                  title="Remove hard mark"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 transition-colors hover:bg-amber-500/25 dark:bg-amber-400/15 dark:text-amber-300"
                >
                  <Bookmark className="h-4 w-4" fill="currentColor" />
                </button>
              </li>
            ))}
          </ol>
        )
      ) : (
        /* BCS 200 Marks Distribution Blueprint List */
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-[#262a34] dark:bg-[#1b1e24]">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5 dark:border-[#262a34]">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              BCS Preliminary Marks Distribution
            </h2>
            <span className="text-xs font-bold tabular-nums text-[#0077CC] dark:text-[#38BDF8]">
              Total {totalBlueprintMarks} Marks
            </span>
          </div>
          <ol className="divide-y divide-slate-100 dark:divide-[#262a34]">
            {P2A_EXAM_DISTRIBUTION.map((item) => (
              <li
                key={item.order}
                className="flex items-center justify-between gap-4 px-5 py-3"
              >
                <div className="flex min-w-0 items-baseline gap-3">
                  <span className="w-6 shrink-0 text-right text-xs font-semibold tabular-nums text-slate-400 dark:text-slate-500">
                    {String(item.order).padStart(2, '0')}.
                  </span>
                  <div className="min-w-0">
                    <div className="font-bangla-book text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.subject}
                    </div>
                    {item.breakdown && (
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {item.breakdown}
                      </div>
                    )}
                  </div>
                </div>
                <span className="shrink-0 text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {item.marks}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
};
