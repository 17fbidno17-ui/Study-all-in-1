import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  LayoutGrid,
  Moon,
  Play,
  RotateCcw,
  Shuffle,
  Sun,
  X,
  XCircle,
} from 'lucide-react';
import {
  buildModelTestSchedule,
  getMcqById,
  MODEL_TEST_TOPIC_LIST,
  ModelTestAttempt,
  ModelTestListEntry,
  ModelTestStore,
  readModelTestStore,
  TOPIC_META_MAP,
  writeModelTestStore,
} from '../data/modelTests';
import { McqTopic, StudyMcqItem } from '../data/mcqBank';
import { BookSolutionRenderer } from './BookSolutionRenderer';
import { MathText } from './MathText';
import { tryAutoFullscreen } from './QuizViewer';

interface ModelTestSectionProps {
  selectedTestNumber: number | null;
  onSelectTestNumber: (testNumber: number | null) => void;
  onSyncStats: () => void;
  isDarkActive: boolean;
  onToggleTheme: () => void;
}

type ListFilter = 'all' | 'ready' | 'in-progress' | 'completed';
type ReviewFilter = 'all' | 'wrong' | 'skipped' | 'correct' | 'flagged';

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function optionLetter(idx: number): string {
  return String.fromCharCode(65 + idx);
}

function scoreFeedback(pct: number): string {
  if (pct >= 85) return 'Outstanding exam command across all subjects and chapters.';
  if (pct >= 70) return 'Strong performance — review missed topics to push past 85%.';
  if (pct >= 50) return 'Solid progress — revisit weak chapters below and continue to the next Model Test.';
  return 'Good diagnostic run — study the step-by-step solutions below before taking the next test.';
}

export const ModelTestSection: React.FC<ModelTestSectionProps> = ({
  selectedTestNumber,
  onSelectTestNumber,
  onSyncStats,
  isDarkActive,
  onToggleTheme,
}) => {
  const [store, setStore] = useState<ModelTestStore>(() => readModelTestStore());
  const [listFilter, setListFilter] = useState<ListFilter>('all');
  const [resetArmed, setResetArmed] = useState(false);

  // Exam runner transient UI states
  const [focusedIdx, setFocusedIdx] = useState(0);
  const [examFilter, setExamFilter] = useState<'all' | 'unanswered' | 'flagged'>('all');
  const [navigatorOpen, setNavigatorOpen] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const questionCardRefs = useRef<Record<string, HTMLElement | null>>({});

  // Keep store fresh on focus / external quiz updates
  useEffect(() => {
    const refresh = () => setStore(readModelTestStore());
    window.addEventListener('focus', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('focus', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const persistStore = useCallback(
    (next: ModelTestStore) => {
      setStore(next);
      writeModelTestStore(next);
      onSyncStats();
    },
    [onSyncStats]
  );

  const schedule = useMemo(() => buildModelTestSchedule(store), [store]);

  const activeAttempt: ModelTestAttempt | null =
    selectedTestNumber !== null ? store.tests[String(selectedTestNumber)] ?? null : null;

  // Live exam timer while inside an in-progress exam
  useEffect(() => {
    if (!activeAttempt || activeAttempt.status !== 'in-progress') return;
    const timer = window.setInterval(() => {
      setStore((prev) => {
        const cur = prev.tests[String(activeAttempt.testNumber)];
        if (!cur || cur.status !== 'in-progress') return prev;
        const updated: ModelTestStore = {
          ...prev,
          tests: {
            ...prev.tests,
            [String(cur.testNumber)]: {
              ...cur,
              elapsedSeconds: cur.elapsedSeconds + 1,
            },
          },
        };
        writeModelTestStore(updated);
        return updated;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeAttempt?.testNumber, activeAttempt?.status]);

  // Reset exam UI state and scroll to first unanswered when resuming
  useEffect(() => {
    if (selectedTestNumber === null) {
      setNavigatorOpen(false);
      setConfirmSubmitOpen(false);
      setReviewFilter('all');
      setExamFilter('all');
      return;
    }
    const attempt = store.tests[String(selectedTestNumber)];
    if (attempt && attempt.status === 'in-progress') {
      const firstUnanswered = attempt.questionIds.findIndex(
        (qid) => typeof attempt.answers[qid] !== 'number'
      );
      const startIdx = firstUnanswered >= 0 ? firstUnanswered : 0;
      setFocusedIdx(startIdx);
      if (firstUnanswered > 0) {
        const targetId = attempt.questionIds[firstUnanswered];
        window.setTimeout(() => {
          questionCardRefs.current[targetId]?.scrollIntoView({ behavior: 'auto', block: 'start' });
        }, 60);
      }
    } else {
      setFocusedIdx(0);
    }
    setNavigatorOpen(false);
    setConfirmSubmitOpen(false);
    setReviewFilter('all');
    setExamFilter('all');
  }, [selectedTestNumber]);

  const handleOpenEntry = useCallback(
    (entry: ModelTestListEntry) => {
      tryAutoFullscreen();
      if (!store.tests[String(entry.testNumber)]) {
        const created: ModelTestAttempt = {
          testNumber: entry.testNumber,
          title: entry.title,
          targetMarks: entry.targetMarks,
          status: 'in-progress',
          createdAt: new Date().toISOString(),
          elapsedSeconds: 0,
          questionIds: entry.questionIds,
          optionOrders: entry.optionOrders,
          answers: {},
          flagged: {},
          topicCounts: entry.topicCounts,
        };
        persistStore({
          ...store,
          tests: {
            ...store.tests,
            [String(entry.testNumber)]: created,
          },
        });
      }
      onSelectTestNumber(entry.testNumber);
    },
    [onSelectTestNumber, persistStore, store]
  );

  const handleReshuffleUpcoming = () => {
    const nextSeed = Math.floor(Date.now() % 2147483647) || 1337;
    persistStore({
      ...store,
      seed: nextSeed,
    });
  };

  const handleConfirmResetAll = () => {
    const fresh: ModelTestStore = {
      seed: Math.floor(Date.now() % 2147483647) || 20261222,
      tests: {},
    };
    persistStore(fresh);
    setResetArmed(false);
  };

  const updateActiveAttempt = useCallback(
    (updater: (cur: ModelTestAttempt) => ModelTestAttempt) => {
      if (selectedTestNumber === null) return;
      setStore((prev) => {
        const cur = prev.tests[String(selectedTestNumber)];
        if (!cur) return prev;
        const nextAttempt = updater(cur);
        const nextStore: ModelTestStore = {
          ...prev,
          tests: {
            ...prev.tests,
            [String(selectedTestNumber)]: nextAttempt,
          },
        };
        writeModelTestStore(nextStore);
        return nextStore;
      });
    },
    [selectedTestNumber]
  );

  const chooseOption = useCallback(
    (qid: string, origOptionIndex: number) => {
      updateActiveAttempt((cur) => ({
        ...cur,
        answers: {
          ...cur.answers,
          [qid]: origOptionIndex,
        },
      }));
    },
    [updateActiveAttempt]
  );

  const clearOption = useCallback(
    (qid: string) => {
      updateActiveAttempt((cur) => {
        const nextAnswers = { ...cur.answers };
        delete nextAnswers[qid];
        return { ...cur, answers: nextAnswers };
      });
    },
    [updateActiveAttempt]
  );

  const toggleFlag = useCallback(
    (qid: string) => {
      updateActiveAttempt((cur) => ({
        ...cur,
        flagged: {
          ...cur.flagged,
          [qid]: !cur.flagged[qid],
        },
      }));
    },
    [updateActiveAttempt]
  );

  const submitExam = useCallback(() => {
    updateActiveAttempt((cur) => ({
      ...cur,
      status: 'completed',
      completedAt: new Date().toISOString(),
    }));
    setConfirmSubmitOpen(false);
    setNavigatorOpen(false);
    onSyncStats();
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [onSyncStats, updateActiveAttempt]);

  const scrollToQuestionIndex = useCallback(
    (idx: number) => {
      if (!activeAttempt) return;
      const qid = activeAttempt.questionIds[idx];
      setFocusedIdx(idx);
      setExamFilter('all');
      if (!qid) return;
      window.setTimeout(() => {
        questionCardRefs.current[qid]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 30);
    },
    [activeAttempt]
  );

  // =========================================================================
  // VIEW 1: COMPLETED RESULT & SOLUTION REVIEW
  // =========================================================================
  if (activeAttempt && activeAttempt.status === 'completed') {
    const items: StudyMcqItem[] = activeAttempt.questionIds
      .map((id) => getMcqById(id))
      .filter((x): x is StudyMcqItem => Boolean(x));

    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    const byTopic = MODEL_TEST_TOPIC_LIST.reduce(
      (acc, meta) => {
        acc[meta.topic] = { total: 0, correct: 0, wrong: 0, skipped: 0 };
        return acc;
      },
      {} as Record<McqTopic, { total: number; correct: number; wrong: number; skipped: number }>
    );

    for (const q of items) {
      const picked = activeAttempt.answers[q.id];
      const bucket = byTopic[q.topic];
      bucket.total++;
      if (typeof picked !== 'number') {
        skipped++;
        bucket.skipped++;
      } else if (picked === q.correctIndex) {
        correct++;
        bucket.correct++;
      } else {
        wrong++;
        bucket.wrong++;
      }
    }

    const total = items.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const netScore = Math.max(0, Number((correct - wrong * 0.25).toFixed(2)));
    const flaggedCount = Object.values(activeAttempt.flagged).filter(Boolean).length;

    const filteredItems = items
      .map((q, index) => ({ q, index }))
      .filter(({ q }) => {
        const picked = activeAttempt.answers[q.id];
        if (reviewFilter === 'correct') return picked === q.correctIndex;
        if (reviewFilter === 'wrong') return typeof picked === 'number' && picked !== q.correctIndex;
        if (reviewFilter === 'skipped') return typeof picked !== 'number';
        if (reviewFilter === 'flagged') return Boolean(activeAttempt.flagged[q.id]);
        return true;
      });

    return (
      <div className="fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-[#f5f6fa] pt-safe pb-safe px-safe text-slate-900 dark:bg-[#111318] dark:text-slate-100">
        <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-3 sm:px-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
          <button
            type="button"
            onClick={() => {
              onSyncStats();
              onSelectTestNumber(null);
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 text-sm font-semibold text-[#0099FF] hover:bg-[#f5f6fa] dark:text-[#38BDF8] dark:hover:bg-[#262a34] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Model Tests</span>
          </button>

          <div className="min-w-0 text-center">
            <div className="truncate text-sm font-bold">{activeAttempt.title} — Result</div>
            <div className="truncate text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              {correct}/{total} Marks · {pct}% · Time {formatClock(activeAttempt.elapsedSeconds)}
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-600 hover:bg-[#f5f6fa] dark:text-slate-300 dark:hover:bg-[#262a34]"
          >
            {isDarkActive ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </header>

        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-3 py-5 sm:px-6">
          <div className="mx-auto max-w-4xl space-y-6">
            {/* Score Hero Card */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-7 dark:border-[#262a34] dark:bg-[#1b1e24]">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#0099FF] dark:text-[#38BDF8]">
                    {activeAttempt.title} · Completed Exam Report
                  </div>
                  <h1 className="font-display mt-1 text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
                    {correct} / {total}{' '}
                    <span className="text-xl font-semibold text-slate-500 dark:text-slate-400">
                      ({pct}%)
                    </span>
                  </h1>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                    {scoreFeedback(pct)}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <div className="rounded-xl bg-[#f5f6fa] px-3.5 py-2.5 text-center dark:bg-[#111318]">
                    <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                      {correct}
                    </div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Correct
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#f5f6fa] px-3.5 py-2.5 text-center dark:bg-[#111318]">
                    <div className="text-lg font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                      {wrong}
                    </div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Wrong
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#f5f6fa] px-3.5 py-2.5 text-center dark:bg-[#111318]">
                    <div className="text-lg font-bold text-slate-700 dark:text-slate-200 tabular-nums">
                      {skipped}
                    </div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Skipped
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#f5f6fa] px-3.5 py-2.5 text-center dark:bg-[#111318]">
                    <div className="text-lg font-bold text-[#0099FF] dark:text-[#38BDF8] tabular-nums">
                      {netScore}
                    </div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Net (-0.25)
                    </div>
                  </div>
                </div>
              </div>

              {/* Chapter-by-Chapter Breakdown */}
              <div className="mt-6 border-t border-slate-200/70 pt-5 dark:border-[#262a34]">
                <h2 className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
                  CHAPTER &amp; TOPIC BREAKDOWN
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {MODEL_TEST_TOPIC_LIST.map((meta) => {
                    const stat = byTopic[meta.topic];
                    if (stat.total === 0) return null;
                    const topicPct = Math.round((stat.correct / stat.total) * 100);
                    return (
                      <div
                        key={meta.topic}
                        className="rounded-xl bg-[#f5f6fa] p-3 dark:bg-[#111318]"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                            {meta.label}
                          </span>
                          <span className="font-bold tabular-nums text-slate-700 dark:text-slate-200 shrink-0">
                            {stat.correct}/{stat.total}
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-[#262a34]">
                          <div
                            className="h-full rounded-full bg-[#0099FF] dark:bg-[#38BDF8]"
                            style={{ width: `${topicPct}%` }}
                          />
                        </div>
                        <div className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {meta.subjectLabel} · {topicPct}% · {stat.wrong} wrong · {stat.skipped} skipped
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Filterable Answer Review */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 dark:border-[#262a34] dark:bg-[#1b1e24]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold">
                  Answer Key &amp; Step-by-Step Solutions ({filteredItems.length})
                </h2>

                <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#f5f6fa] p-1 dark:bg-[#111318]">
                  {(
                    [
                      { id: 'all', label: `All (${total})` },
                      { id: 'wrong', label: `Wrong (${wrong})` },
                      { id: 'skipped', label: `Skipped (${skipped})` },
                      { id: 'correct', label: `Correct (${correct})` },
                      { id: 'flagged', label: `Flagged (${flaggedCount})` },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setReviewFilter(f.id)}
                      className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        reviewFilter === f.id
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-[#262a34] dark:text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 divide-y divide-slate-200/70 dark:divide-[#262a34]">
                {filteredItems.map(({ q, index }) => {
                  const picked = activeAttempt.answers[q.id];
                  const isCorrect = picked === q.correctIndex;
                  const isSkipped = typeof picked !== 'number';
                  const topicMeta = TOPIC_META_MAP[q.topic];
                  const order = activeAttempt.optionOrders[q.id] ?? q.options.map((_, i) => i);

                  return (
                    <article key={q.id} className="py-5 first:pt-2 last:pb-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                          Q{index + 1} · {topicMeta.subjectLabel} — {topicMeta.label}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 font-bold ${
                            isCorrect
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : isSkipped
                                ? 'text-slate-500 dark:text-slate-400'
                                : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                            </>
                          ) : isSkipped ? (
                            'Skipped'
                          ) : (
                            <>
                              <XCircle className="h-3.5 w-3.5" /> Wrong
                            </>
                          )}
                        </span>
                      </div>

                      <div className="mt-2 text-base font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                        <MathText text={q.question} />
                      </div>

                      <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {order.map((origIdx, dispIdx) => {
                          const isAns = origIdx === q.correctIndex;
                          const isUser = origIdx === picked;
                          let cls =
                            'bg-[#f5f6fa] text-slate-700 border-transparent dark:bg-[#111318] dark:text-slate-300';
                          if (isAns) {
                            cls =
                              'bg-emerald-500/12 text-emerald-800 border-emerald-500/40 font-semibold dark:text-emerald-300';
                          } else if (isUser && !isCorrect) {
                            cls =
                              'bg-rose-500/12 text-rose-800 border-rose-500/40 font-semibold dark:text-rose-300';
                          }
                          return (
                            <div
                              key={origIdx}
                              className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-sm ${cls}`}
                            >
                              <span className="font-mono text-xs font-bold opacity-80 shrink-0 mt-0.5">
                                {optionLetter(dispIdx)}.
                              </span>
                              <span className="min-w-0 flex-1">
                                <MathText text={q.options[origIdx]} />
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {q.exams && q.exams.length > 0 && (
                        <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            Exams:
                          </span>{' '}
                          {q.exams.join(' · ')}
                        </div>
                      )}

                      {q.explanation && (
                        <div className="mt-2 rounded-xl bg-[#f5f6fa] px-3.5 py-2.5 text-sm text-slate-700 dark:bg-[#111318] dark:text-slate-300">
                          <span className="font-semibold text-slate-900 dark:text-white">
                            Explanation:{' '}
                          </span>
                          <MathText text={q.explanation} />
                        </div>
                      )}

                      {q.solutionBlocks && q.solutionBlocks.length > 0 && (
                        <div className="mt-2.5">
                          <BookSolutionRenderer blocks={q.solutionBlocks} />
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    onSyncStats();
                    onSelectTestNumber(null);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0099FF] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0082d9] dark:bg-[#38BDF8] dark:text-slate-950"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Model Test List</span>
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: FULL-SCREEN EXAM RUNNER — LIST ORDER (IN PROGRESS)
  // =========================================================================
  if (activeAttempt && activeAttempt.status === 'in-progress') {
    const total = activeAttempt.questionIds.length;
    const answeredCount = activeAttempt.questionIds.reduce(
      (s, id) => s + (typeof activeAttempt.answers[id] === 'number' ? 1 : 0),
      0
    );
    const flaggedCount = activeAttempt.questionIds.reduce(
      (s, id) => s + (activeAttempt.flagged[id] ? 1 : 0),
      0
    );
    const remainingCount = total - answeredCount;
    const progressPct = Math.round((answeredCount / Math.max(1, total)) * 100);

    const visibleQuestions = activeAttempt.questionIds
      .map((id, index) => ({ q: getMcqById(id), index }))
      .filter((entry): entry is { q: StudyMcqItem; index: number } => {
        if (!entry.q) return false;
        if (examFilter === 'unanswered') return typeof activeAttempt.answers[entry.q.id] !== 'number';
        if (examFilter === 'flagged') return Boolean(activeAttempt.flagged[entry.q.id]);
        return true;
      });

    return (
      <div className="fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-[#f5f6fa] pt-safe pb-safe px-safe text-slate-900 dark:bg-[#111318] dark:text-slate-100">
        {/* Sticky Exam Top Header */}
        <header className="shrink-0 border-b border-slate-200/80 bg-white dark:border-[#262a34] dark:bg-[#1b1e24]">
          <div className="flex h-14 items-center justify-between gap-2 px-2.5 sm:px-4">
            <button
              type="button"
              onClick={() => {
                onSyncStats();
                onSelectTestNumber(null);
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 text-sm font-semibold text-[#0099FF] hover:bg-[#f5f6fa] dark:text-[#38BDF8] dark:hover:bg-[#262a34] whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Save &amp; Exit</span>
              <span className="sm:hidden">Exit</span>
            </button>

            <div className="min-w-0 text-center">
              <div className="truncate text-sm font-bold">{activeAttempt.title}</div>
              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                <span>
                  {answeredCount}/{total} Answered
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatClock(activeAttempt.elapsedSeconds)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setNavigatorOpen((v) => !v)}
                aria-label="Question navigator grid"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#f5f6fa] px-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-200/70 dark:bg-[#262a34] dark:text-slate-100"
              >
                <LayoutGrid className="h-4 w-4 text-[#0099FF] dark:text-[#38BDF8]" />
                <span className="hidden sm:inline tabular-nums">
                  1–{total}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setConfirmSubmitOpen(true);
                  scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex min-h-[40px] items-center rounded-xl bg-emerald-600 px-3 text-xs font-bold text-white hover:bg-emerald-700 whitespace-nowrap"
              >
                Submit
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label="Toggle theme"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-[#f5f6fa] dark:text-slate-300 dark:hover:bg-[#262a34]"
              >
                {isDarkActive ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Slim Live Progress Bar */}
          <div className="h-1 w-full bg-[#f5f6fa] dark:bg-[#111318]">
            <div
              className="h-full bg-[#0099FF] transition-[width] duration-200 dark:bg-[#38BDF8]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </header>

        {/* Scrollable Full Question List (1..N in Order) */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-5">
          <div className="mx-auto max-w-[920px] space-y-4">
            {/* Inline Confirm Submit Banner */}
            {confirmSubmitOpen && (
              <div className="rounded-2xl border border-[#0099FF]/40 bg-white p-4 shadow-sm dark:border-[#38BDF8]/40 dark:bg-[#1b1e24]">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-sm font-bold">Submit {activeAttempt.title}?</div>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                      You answered {answeredCount} of {total} questions
                      {remainingCount > 0
                        ? ` (${remainingCount} skipped questions stay eligible for later Model Tests).`
                        : '.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setConfirmSubmitOpen(false)}
                      className="min-h-[40px] rounded-xl bg-[#f5f6fa] px-4 text-xs font-semibold text-slate-700 dark:bg-[#262a34] dark:text-slate-200"
                    >
                      Keep Reviewing
                    </button>
                    <button
                      type="button"
                      onClick={submitExam}
                      className="min-h-[40px] rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      Confirm Submit
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Top List Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 dark:border-[#262a34] dark:bg-[#1b1e24]">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                Question Paper · {visibleQuestions.length} of {total} shown
              </div>
              <div className="flex items-center gap-1 rounded-xl bg-[#f5f6fa] p-1 dark:bg-[#111318]">
                {(
                  [
                    { id: 'all', label: `All (${total})` },
                    { id: 'unanswered', label: `Left (${remainingCount})` },
                    { id: 'flagged', label: `Flagged (${flaggedCount})` },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setExamFilter(f.id)}
                    className={`min-h-[32px] rounded-lg px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      examFilter === f.id
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-[#262a34] dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {visibleQuestions.length === 0 ? (
              <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center dark:border-[#262a34] dark:bg-[#1b1e24]">
                <div className="text-sm font-bold">
                  {examFilter === 'unanswered'
                    ? 'All Questions Answered!'
                    : 'No Flagged Questions'}
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Switch back to All ({total}) or submit your exam when ready.
                </p>
                <button
                  type="button"
                  onClick={() => setExamFilter('all')}
                  className="mt-3 inline-flex min-h-[38px] items-center rounded-xl bg-[#0099FF] px-4 text-xs font-semibold text-white dark:bg-[#38BDF8] dark:text-slate-950"
                >
                  Show All Questions
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {visibleQuestions.map(({ q, index }) => {
                  const order = activeAttempt.optionOrders[q.id] ?? q.options.map((_, i) => i);
                  const picked = activeAttempt.answers[q.id];
                  const isAnswered = typeof picked === 'number';
                  const isFlagged = Boolean(activeAttempt.flagged[q.id]);
                  const topicMeta = TOPIC_META_MAP[q.topic];
                  const imp = (q.importance ?? 2) as 1 | 2 | 3;

                  return (
                    <article
                      key={q.id}
                      ref={(el) => {
                        questionCardRefs.current[q.id] = el;
                      }}
                      className={`scroll-mt-4 rounded-2xl border bg-white p-4 sm:p-5 transition-colors dark:bg-[#1b1e24] ${
                        isAnswered
                          ? 'border-[#0099FF]/35 dark:border-[#38BDF8]/35'
                          : 'border-slate-200/80 dark:border-[#262a34]'
                      }`}
                    >
                      {/* Question Header Meta */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                          <span
                            className={`inline-flex h-6 min-w-[28px] items-center justify-center rounded-lg px-2 font-mono text-xs font-bold ${
                              isAnswered
                                ? 'bg-[#0099FF] text-white dark:bg-[#38BDF8] dark:text-slate-950'
                                : 'bg-[#f5f6fa] text-slate-700 dark:bg-[#111318] dark:text-slate-300'
                            }`}
                          >
                            {index + 1}
                          </span>
                          <span className="font-semibold text-[#0099FF] dark:text-[#38BDF8]">
                            {topicMeta.subjectLabel} — {topicMeta.label}
                          </span>
                          <span>
                            · {'★'.repeat(imp)}
                            {'☆'.repeat(3 - imp)}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {isAnswered && (
                            <button
                              type="button"
                              onClick={() => clearOption(q.id)}
                              className="inline-flex min-h-[32px] items-center rounded-lg bg-[#f5f6fa] px-2.5 text-[11px] font-semibold text-slate-600 hover:text-rose-600 dark:bg-[#111318] dark:text-slate-400"
                            >
                              Clear
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleFlag(q.id)}
                            aria-pressed={isFlagged}
                            className={`inline-flex min-h-[32px] items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition-colors ${
                              isFlagged
                                ? 'border-amber-500 bg-amber-500/12 text-amber-700 dark:text-amber-300'
                                : 'border-slate-200 bg-[#f5f6fa] text-slate-600 hover:border-amber-500 dark:border-[#262a34] dark:bg-[#111318] dark:text-slate-300'
                            }`}
                          >
                            <Bookmark className={`h-3 w-3 ${isFlagged ? 'fill-current' : ''}`} />
                            <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
                          </button>
                        </div>
                      </div>

                      {q.exams && q.exams.length > 0 && (
                        <div className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            Exams:
                          </span>{' '}
                          {q.exams.join(' · ')}
                        </div>
                      )}

                      {/* Question Stem */}
                      <div className="mt-2.5 text-base font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                        <MathText text={q.question} />
                      </div>

                      {/* Shuffled Options Grid */}
                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {order.map((origIdx, dispIdx) => {
                          const isPicked = picked === origIdx;
                          return (
                            <button
                              key={origIdx}
                              type="button"
                              onClick={() => {
                                setFocusedIdx(index);
                                chooseOption(q.id, origIdx);
                              }}
                              className={`flex min-h-[46px] w-full items-start gap-2.5 rounded-xl border-2 px-3 py-2.5 text-left text-sm transition-colors ${
                                isPicked
                                  ? 'border-[#0099FF] bg-[#0099FF]/12 text-slate-950 dark:border-[#38BDF8] dark:bg-[#38BDF8]/15 dark:text-white'
                                  : 'border-transparent bg-[#f5f6fa] text-slate-800 hover:border-[#0099FF]/60 dark:bg-[#111318] dark:text-slate-200 dark:hover:border-[#38BDF8]/60'
                              }`}
                            >
                              <span
                                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[11px] font-bold ${
                                  isPicked
                                    ? 'bg-[#0099FF] text-white dark:bg-[#38BDF8] dark:text-slate-950'
                                    : 'bg-white text-slate-600 dark:bg-[#1b1e24] dark:text-slate-300'
                                }`}
                              >
                                {optionLetter(dispIdx)}
                              </span>
                              <span className="min-w-0 flex-1 leading-relaxed">
                                <MathText text={q.options[origIdx]} />
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Bottom Submit Exam Card */}
            <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 sm:flex-row dark:border-[#262a34] dark:bg-[#1b1e24]">
              <div className="text-center sm:text-left">
                <div className="text-sm font-bold">
                  Ready to finish {activeAttempt.title}?
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {answeredCount} of {total} answered · {remainingCount} remaining · Time{' '}
                  {formatClock(activeAttempt.elapsedSeconds)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(true)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-bold text-white hover:bg-emerald-700 shrink-0"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>Submit Exam</span>
              </button>
            </div>
          </div>
        </div>

        {/* Question Navigator Drawer Modal (1..100 Quick Scroll) */}
        {navigatorOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Exam question grid"
            onClick={() => setNavigatorOpen(false)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-3 backdrop-blur-xs sm:items-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[82dvh] w-full max-w-xl flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-[#262a34] dark:bg-[#1b1e24]"
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-[#262a34]">
                <div>
                  <h2 className="text-sm font-bold">
                    {activeAttempt.title} — Jump to Question ({answeredCount}/{total})
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Blue: answered · Amber border: flagged · Tap any number to scroll
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setNavigatorOpen(false)}
                  aria-label="Close navigator"
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-[#262a34]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 grid grid-cols-5 gap-2 overflow-y-auto py-1 sm:grid-cols-10">
                {activeAttempt.questionIds.map((id, idx) => {
                  const isAnswered = typeof activeAttempt.answers[id] === 'number';
                  const isFlagged = Boolean(activeAttempt.flagged[id]);
                  const isCur = idx === focusedIdx;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        scrollToQuestionIndex(idx);
                        setNavigatorOpen(false);
                      }}
                      className={`relative flex h-10 items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums transition-colors ${
                        isCur ? 'ring-2 ring-slate-900 dark:ring-white ' : ''
                      }${
                        isAnswered
                          ? 'bg-[#0099FF] text-white dark:bg-[#38BDF8] dark:text-slate-950'
                          : 'bg-[#f5f6fa] text-slate-700 hover:bg-slate-200 dark:bg-[#111318] dark:text-slate-300'
                      } ${isFlagged ? 'outline-2 outline-amber-500' : ''}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: MODEL TEST LIST SCREEN
  // =========================================================================
  const filteredEntries = schedule.entries.filter((entry) => {
    if (listFilter === 'all') return true;
    return entry.status === listFilter;
  });

  const completedEntries = schedule.entries.filter((e) => e.status === 'completed');
  const avgCompletedPct =
    completedEntries.length > 0
      ? Math.round(
          completedEntries.reduce((s, e) => s + e.accuracyPercent, 0) / completedEntries.length
        )
      : 0;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:py-8">
      {/* Hero Summary Card */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-7 dark:border-[#262a34] dark:bg-[#1b1e24]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#0099FF] dark:text-[#38BDF8]">
              <ClipboardCheck className="h-4 w-4" />
              <span>FULL-SYLLABUS MODEL TEST SERIES</span>
            </div>
            <h1 className="font-display mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl [text-wrap:balance]">
              100 Marks Shuffled Model Tests
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Every exam draws proportionally from all 4 subjects and {MODEL_TEST_TOPIC_LIST.length}{' '}
              chapters, shuffles questions and options, and excludes questions already answered in
              chapter quizzes or previous Model Tests.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleReshuffleUpcoming}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-[#f5f6fa] px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0099FF] dark:border-[#262a34] dark:bg-[#111318] dark:text-slate-100 dark:hover:border-[#38BDF8] whitespace-nowrap"
            >
              <Shuffle className="h-3.5 w-3.5 text-[#0099FF] dark:text-[#38BDF8]" />
              <span>Reshuffle Upcoming</span>
            </button>

            {resetArmed ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleConfirmResetAll}
                  className="min-h-[42px] rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700 whitespace-nowrap"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setResetArmed(false)}
                  className="min-h-[42px] rounded-xl bg-[#f5f6fa] px-3 py-2 text-xs font-semibold text-slate-700 dark:bg-[#111318] dark:text-slate-300 whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setResetArmed(true)}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-rose-400 hover:text-rose-600 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-300 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Tests</span>
              </button>
            )}
          </div>
        </div>

        {/* 4 Summary Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-[#f5f6fa] p-3.5 dark:bg-[#111318]">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Exam List Size
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              {schedule.entries.length}{' '}
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                ({schedule.fullTestsReady} × 100M)
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-[#f5f6fa] p-3.5 dark:bg-[#111318]">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Unanswered Pool
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums text-[#0099FF] dark:text-[#38BDF8]">
              {schedule.unallocatedPoolCount}
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                /{schedule.totalBankQuestions}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-[#f5f6fa] p-3.5 dark:bg-[#111318]">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Already Answered
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              {schedule.excludedByChapters + schedule.excludedByModelTests}
            </div>
          </div>

          <div className="rounded-xl bg-[#f5f6fa] p-3.5 dark:bg-[#111318]">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Completed Tests
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
              {schedule.completedCount}
              {schedule.completedCount > 0 && (
                <span className="ml-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  ({avgCompletedPct}% avg)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Remaining Unanswered Per Topic Overview */}
        <div className="mt-4 border-t border-slate-200/70 pt-4 dark:border-[#262a34]">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Unanswered pool by chapter (auto-synced with topic quizzes):
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-700 dark:text-slate-300 tabular-nums">
            {MODEL_TEST_TOPIC_LIST.map((m) => (
              <span key={m.topic}>
                <span className="font-semibold">{m.shortLabel}:</span>{' '}
                {schedule.unallocatedByTopic[m.topic]}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-xl border border-slate-200/80 bg-white p-1 dark:border-[#262a34] dark:bg-[#1b1e24]">
          {(
            [
              { id: 'all', label: `All (${schedule.entries.length})` },
              {
                id: 'ready',
                label: `Ready (${schedule.entries.filter((e) => e.status === 'ready').length})`,
              },
              { id: 'in-progress', label: `In Progress (${schedule.inProgressCount})` },
              { id: 'completed', label: `Completed (${schedule.completedCount})` },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setListFilter(f.id)}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                listFilter === f.id
                  ? 'bg-[#0099FF] text-white dark:bg-[#38BDF8] dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Model Test List */}
      {filteredEntries.length === 0 ? (
        <section className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center dark:border-[#262a34] dark:bg-[#1b1e24]">
          <Award className="mx-auto h-10 w-10 text-[#0099FF] dark:text-[#38BDF8]" />
          <h2 className="mt-3 text-lg font-bold">
            {schedule.entries.length === 0
              ? `All ${schedule.totalBankQuestions} Questions Already Answered`
              : 'No Model Tests Match This Filter'}
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-300">
            {schedule.entries.length === 0
              ? `Every question across all ${MODEL_TEST_TOPIC_LIST.length} chapters has already been answered. Reset Model Tests or reset a chapter quiz if you want to practice a fresh cycle.`
              : 'Switch the filter above to see available or completed Model Tests.'}
          </p>
        </section>
      ) : (
        <div className="space-y-3">
          {filteredEntries.map((entry) => {
            const isFull = entry.questionCount === 100;
            const isCompleted = entry.status === 'completed';
            const isInProgress = entry.status === 'in-progress';
            const topicSummary = MODEL_TEST_TOPIC_LIST.filter(
              (m) => (entry.topicCounts[m.topic] ?? 0) > 0
            )
              .map((m) => `${m.shortLabel} ${entry.topicCounts[m.topic]}`)
              .join(' · ');

            return (
              <div
                key={entry.testNumber}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 transition-colors hover:border-[#0099FF]/50 sm:flex-row sm:items-center sm:justify-between sm:p-5 dark:border-[#262a34] dark:bg-[#1b1e24] dark:hover:border-[#38BDF8]/50"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="font-mono text-xs font-bold text-[#0099FF] dark:text-[#38BDF8] tabular-nums">
                      #{String(entry.testNumber).padStart(2, '0')}
                    </span>
                    <h2 className="text-base font-bold sm:text-lg">{entry.title}</h2>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                      {isFull
                        ? '100 Marks · 100 Qs'
                        : `${entry.questionCount} Marks · ${entry.questionCount} Remaining Qs`}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      · {entry.topicCountCovered}/{MODEL_TEST_TOPIC_LIST.length} Chapters
                    </span>
                  </div>

                  <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 tabular-nums">
                    Eng {entry.subjectBreakdown.english} · Ban {entry.subjectBreakdown.bangla} ·
                    Math {entry.subjectBreakdown.math} · Mental {entry.subjectBreakdown.mental}
                  </div>

                  <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {topicSummary}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end shrink-0">
                  <div className="text-left sm:text-right">
                    {isCompleted ? (
                      <>
                        <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                          {entry.correctCount}/{entry.questionCount} ({entry.accuracyPercent}%)
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          Completed · {formatClock(entry.elapsedSeconds)}
                        </div>
                      </>
                    ) : isInProgress ? (
                      <>
                        <div className="text-sm font-bold text-[#0099FF] dark:text-[#38BDF8] tabular-nums">
                          {entry.answeredCount}/{entry.questionCount} answered
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          In progress · {formatClock(entry.elapsedSeconds)}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                          Ready
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          Shuffled · No repeats
                        </div>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenEntry(entry)}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isCompleted
                        ? 'bg-[#f5f6fa] text-slate-900 hover:bg-slate-200 dark:bg-[#262a34] dark:text-white dark:hover:bg-[#313746]'
                        : isInProgress
                          ? 'bg-amber-500 text-white hover:bg-amber-600'
                          : 'bg-[#0099FF] text-white hover:bg-[#0082d9] dark:bg-[#38BDF8] dark:text-slate-950'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>
                      {isCompleted ? 'Review Result' : isInProgress ? 'Resume' : 'Start Exam'}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
