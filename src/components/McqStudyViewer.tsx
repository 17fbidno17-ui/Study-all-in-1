import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Moon,
  PlayCircle,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { MCQ_STUDY_BANK, McqTopic, StudyMcqItem } from '../data/mcqBank';
import { getQuizStorageKey } from '../data/quizzes';
import { BookSolutionRenderer } from './BookSolutionRenderer';
import { MathText } from './MathText';
import { tryAutoFullscreen } from './QuizViewer';

interface McqStudyViewerProps {
  topic: McqTopic;
  title: string;
  subtitle: string;
  onBack: () => void;
  onStartQuiz: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

type FocusFilter = 'all' | 3 | 2 | 1 | 'repeated' | 'hard';

const PAGE_SIZE = 30;
const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E'];

function readHardMap(storageKey: string): Record<string, boolean> {
  if (!storageKey || typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as { hard?: Record<string, boolean> };
    return parsed.hard && typeof parsed.hard === 'object' ? parsed.hard : {};
  } catch {
    return {};
  }
}

function writeHardMap(storageKey: string, hard: Record<string, boolean>) {
  if (!storageKey || typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(storageKey);
    const parsed = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    parsed.hard = hard;
    window.localStorage.setItem(storageKey, JSON.stringify(parsed));
  } catch {
    // ignore storage errors
  }
}

function importanceBadge(
  level: 1 | 2 | 3,
  isBangla: boolean
): { label: string; className: string } {
  if (level === 3) {
    return {
      label: isBangla ? 'গুরুত্ব ৩' : 'Importance 3',
      className:
        'bg-amber-500/12 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300',
    };
  }
  if (level === 2) {
    return {
      label: isBangla ? 'গুরুত্ব ২' : 'Importance 2',
      className:
        'bg-[#0099FF]/12 text-[#0077CC] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]',
    };
  }
  return {
    label: isBangla ? 'গুরুত্ব ১' : 'Importance 1',
    className:
      'bg-slate-500/10 text-slate-600 dark:bg-slate-400/12 dark:text-slate-400',
  };
}

export const McqStudyViewer: React.FC<McqStudyViewerProps> = ({
  topic,
  title,
  subtitle,
  onBack,
  onStartQuiz,
  isDarkActive = false,
  onToggleTheme,
}) => {
  const storageKey = getQuizStorageKey(topic);
  const [searchQuery, setSearchQuery] = useState('');
  const [focusFilter, setFocusFilter] = useState<FocusFilter>('all');
  const [revealAll, setRevealAll] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [hardMap, setHardMap] = useState<Record<string, boolean>>(() =>
    readHardMap(storageKey)
  );
  const [page, setPage] = useState(1);
  const [swipeState, setSwipeState] = useState<{
    edge: 'left' | 'right';
    progress: number;
  } | null>(null);

  const gestureRef = useRef<{
    active: boolean;
    edge: 'left' | 'right';
    startX: number;
    startY: number;
    progress: number;
  }>({
    active: false,
    edge: 'left',
    startX: 0,
    startY: 0,
    progress: 0,
  });

  useEffect(() => {
    tryAutoFullscreen();
  }, []);

  const handleBack = useCallback(() => {
    onBack();
  }, [onBack]);

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) {
      gestureRef.current.active = false;
      return;
    }
    const touch = e.touches[0];
    const width = window.innerWidth;
    if (touch.clientX <= 36) {
      gestureRef.current = {
        active: true,
        edge: 'left',
        startX: touch.clientX,
        startY: touch.clientY,
        progress: 0,
      };
    } else if (touch.clientX >= width - 36) {
      gestureRef.current = {
        active: true,
        edge: 'right',
        startX: touch.clientX,
        startY: touch.clientY,
        progress: 0,
      };
    } else {
      gestureRef.current.active = false;
    }
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const g = gestureRef.current;
    if (!g.active || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - g.startX;
    const dy = touch.clientY - g.startY;
    if (Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx)) {
      g.active = false;
      setSwipeState(null);
      return;
    }
    const progress = g.edge === 'left' ? dx : -dx;
    g.progress = progress;
    if (progress > 14) {
      setSwipeState({ edge: g.edge, progress });
    } else {
      setSwipeState(null);
    }
  };

  const onTouchEnd = () => {
    const g = gestureRef.current;
    if (g.active && g.progress >= 65) {
      handleBack();
    }
    g.active = false;
    g.progress = 0;
    setSwipeState(null);
  };

  const topicItems = useMemo(
    () => MCQ_STUDY_BANK.filter((item) => item.topic === topic),
    [topic]
  );

  const hardCount = useMemo(
    () => topicItems.filter((item) => Boolean(hardMap[String(item.number - 1)])).length,
    [hardMap, topicItems]
  );

  const toggleHard = useCallback(
    (itemNumber: number) => {
      const idxKey = String(itemNumber - 1);
      setHardMap((prev) => {
        const next = { ...prev };
        if (next[idxKey]) {
          delete next[idxKey];
        } else {
          next[idxKey] = true;
        }
        writeHardMap(storageKey, next);
        return next;
      });
    },
    [storageKey]
  );

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return topicItems.filter((item) => {
      if (focusFilter !== 'all') {
        if (focusFilter === 'repeated') {
          if (!item.repeatCount || item.repeatCount < 2) return false;
        } else if (focusFilter === 'hard') {
          if (!hardMap[String(item.number - 1)]) return false;
        } else if (item.importance !== focusFilter) {
          return false;
        }
      }

      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.options.some((opt) => opt.toLowerCase().includes(q)) ||
        (item.exams && item.exams.some((ex) => ex.toLowerCase().includes(q))) ||
        (item.explanation && item.explanation.toLowerCase().includes(q))
      );
    });
  }, [focusFilter, hardMap, searchQuery, topicItems]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleItems = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredQuestions.slice(start, start + PAGE_SIZE);
  }, [currentPage, filteredQuestions]);

  const toggleRevealOne = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isBangla =
    topic === 'sandhi' ||
    topic === 'math-exponent' ||
    topic === 'mental-coding' ||
    topic === 'mental-blood';

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      className="fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-[#f5f6fa] pt-safe pb-safe px-safe dark:bg-[#111318]"
    >
      {/* Top Bar */}
      <header className="flex h-13 shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-2 sm:px-4 dark:border-[#262a34] dark:bg-[#1b1e24]">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 text-sm font-semibold text-[#0099FF] transition-colors hover:bg-[#f5f6fa] active:bg-[#eef3fc] dark:text-[#38BDF8] dark:hover:bg-[#262a34] whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" />
          <span>Back</span>
        </button>

        <div className="min-w-0 text-center">
          <div className="text-sm font-bold text-slate-900 truncate dark:text-slate-100">
            {title} · MCQ Study
          </div>
          <div className="text-[11px] text-slate-500 truncate dark:text-slate-400">
            {subtitle}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDarkActive ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDarkActive ? 'Light mode' : 'Dark mode'}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-[#f5f6fa] hover:text-[#0099FF] dark:text-slate-300 dark:hover:bg-[#262a34] dark:hover:text-[#38BDF8]"
            >
              {isDarkActive ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0099FF] px-3 text-xs font-semibold text-white transition-opacity hover:opacity-95 dark:bg-[#0ea5e9] whitespace-nowrap shrink-0"
          >
            <PlayCircle className="h-4 w-4 shrink-0" />
            <span>Quiz</span>
          </button>
        </div>
      </header>

      {/* Scrollable MCQ Study Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-4xl space-y-3 pb-8">
          {/* Search + Reveal All Toggle */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={
                  isBangla
                    ? 'প্রশ্ন, অপশন বা পরীক্ষা খুঁজুন...'
                    : 'Search question, option, or exam citation...'
                }
                aria-label="Search MCQs"
                className="min-h-[44px] w-full rounded-xl border border-slate-200/80 bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0099FF] focus:outline-none dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#38BDF8]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setPage(1);
                  }}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setRevealAll((v) => !v);
                setRevealedIds({});
              }}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                revealAll
                  ? 'border-[#0099FF]/30 bg-[#0099FF]/10 text-[#0077CC] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]'
                  : 'border-slate-200/80 bg-white text-slate-700 hover:bg-slate-50 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-200 dark:hover:bg-[#232730]'
              }`}
            >
              {revealAll ? (
                <>
                  <EyeOff className="h-4 w-4 shrink-0" />
                  <span>{isBangla ? 'সব সমাধান লুকান' : 'Hide All Solutions'}</span>
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4 shrink-0" />
                  <span>{isBangla ? 'সব উত্তর ও সমাধান দেখুন' : 'Reveal All Solutions'}</span>
                </>
              )}
            </button>
          </div>

          {/* Importance 1-3 & Most Repeated Filter */}
          <div
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-1.5 dark:border-[#262a34] dark:bg-[#1b1e24]"
            role="tablist"
            aria-label="Filter by importance"
          >
            {(
              isBangla
                ? ([
                    { id: 'all', label: 'সব প্রশ্ন' },
                    { id: 3, label: 'গুরুত্ব ৩' },
                    { id: 2, label: 'গুরুত্ব ২' },
                    { id: 1, label: 'গুরুত্ব ১' },
                    { id: 'repeated', label: 'সর্বাধিক কমন' },
                    { id: 'hard', label: `কঠিন (${hardCount})` },
                  ] as const)
                : ([
                    { id: 'all', label: 'All Questions' },
                    { id: 3, label: 'Importance 3' },
                    { id: 2, label: 'Importance 2' },
                    { id: 1, label: 'Importance 1' },
                    { id: 'repeated', label: 'Most Repeated' },
                    { id: 'hard', label: `Hard (${hardCount})` },
                  ] as const)
            ).map((f) => {
              const active = focusFilter === f.id;
              return (
                <button
                  key={String(f.id)}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFocusFilter(f.id);
                    setPage(1);
                  }}
                  className={`min-h-[36px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0099FF] text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Result Count */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="tabular-nums">
              Showing {visibleItems.length > 0 ? (currentPage - 1) * PAGE_SIZE + 1 : 0}–
              {(currentPage - 1) * PAGE_SIZE + visibleItems.length} of {filteredQuestions.length} MCQs
            </span>
            {totalPages > 1 && (
              <span className="tabular-nums font-medium">
                Page {currentPage} / {totalPages}
              </span>
            )}
          </div>

          {/* MCQ Study Cards */}
          {visibleItems.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-8 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
              {isBangla
                ? 'এই ফিল্টার অনুযায়ী কোনো প্রশ্ন পাওয়া যায়নি।'
                : 'No MCQs match your search.'}
            </div>
          ) : (
            <div className="space-y-3">
              {visibleItems.map((item: StudyMcqItem) => {
                const isRevealed = revealAll || Boolean(revealedIds[item.id]);
                const imp = item.importance ? importanceBadge(item.importance, isBangla) : null;
                const isRepeated = Boolean(item.repeatCount && item.repeatCount >= 2);

                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 dark:border-[#262a34] dark:bg-[#1b1e24]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#0099FF] dark:text-[#38BDF8] tabular-nums">
                          Q{item.number}
                        </span>
                        {imp && (
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-bold whitespace-nowrap ${imp.className}`}
                          >
                            {imp.label}
                          </span>
                        )}
                        {isRepeated && (
                          <span className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[10.5px] font-bold text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300 whitespace-nowrap">
                            {isBangla
                              ? `সর্বাধিক কমন (${item.repeatCount}×)`
                              : `Most Repeated (${item.repeatCount}×)`}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleHard(item.number)}
                          aria-pressed={Boolean(hardMap[String(item.number - 1)])}
                          className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                            hardMap[String(item.number - 1)]
                              ? 'border-amber-500/40 bg-amber-500/12 text-amber-700 dark:border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-300'
                              : 'border-slate-200/80 bg-[#f5f6fa] text-slate-600 hover:border-amber-500/40 hover:text-amber-700 dark:border-[#262a34] dark:bg-[#111318] dark:text-slate-300 dark:hover:text-amber-300'
                          }`}
                        >
                          <Bookmark
                            className={`h-3.5 w-3.5 shrink-0 ${
                              hardMap[String(item.number - 1)] ? 'fill-current' : ''
                            }`}
                          />
                          <span>
                            {hardMap[String(item.number - 1)]
                              ? isBangla
                                ? 'কঠিন'
                                : 'Hard'
                              : isBangla
                                ? 'কঠিন চিহ্ন'
                                : 'Mark Hard'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleRevealOne(item.id)}
                          disabled={revealAll}
                          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                            isRevealed
                              ? 'bg-emerald-500/12 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                              : 'bg-[#0099FF]/10 text-[#0077CC] hover:bg-[#0099FF]/18 dark:bg-[#38BDF8]/15 dark:text-[#38BDF8] dark:hover:bg-[#38BDF8]/25'
                          } disabled:opacity-60`}
                        >
                          {isRevealed ? (
                            <>
                              <EyeOff className="h-3.5 w-3.5 shrink-0" />
                              <span>{isBangla ? 'সমাধান লুকান' : 'Hide Solution'}</span>
                            </>
                          ) : (
                            <>
                              <Eye className="h-3.5 w-3.5 shrink-0" />
                              <span>{isBangla ? 'উত্তর ও সমাধান · Reveal' : 'Reveal Solution'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {item.exams && item.exams.length > 0 && (
                      <div className="mt-1.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-slate-600 dark:text-slate-300">
                          {isBangla ? 'পরীক্ষা: ' : 'Exam: '}
                        </span>
                        {item.exams.join(' · ')}
                      </div>
                    )}

                    <h2 className="mt-2.5 text-sm font-semibold leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                      <MathText text={item.question} />
                    </h2>

                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {item.options.map((opt, oIdx) => {
                        const isCorrect = oIdx === item.correctIndex;
                        const highlightCorrect = isRevealed && isCorrect;
                        return (
                          <div
                            key={oIdx}
                            className={`flex items-start justify-between gap-2 rounded-xl border px-3 py-2 text-xs sm:text-sm ${
                              highlightCorrect
                                ? 'border-emerald-500/40 bg-emerald-500/10 font-semibold text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-200'
                                : 'border-slate-200/70 bg-[#f5f6fa] text-slate-700 dark:border-[#262a34] dark:bg-[#111318] dark:text-slate-200'
                            }`}
                          >
                            <span>
                              <span className="mr-1.5 font-bold opacity-75">
                                {OPTION_LABELS[oIdx] ?? oIdx + 1}.
                              </span>
                              <MathText text={opt} />
                            </span>
                            {highlightCorrect && (
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {isRevealed && (item.solutionBlocks || item.explanation) && (
                      <div className="mt-3 rounded-xl border border-slate-200/80 bg-[#f5f6fa] px-4 py-3 text-xs leading-[1.8] text-slate-700 sm:text-[13px] dark:border-[#262a34] dark:bg-[#111318] dark:text-slate-200">
                        {item.solutionBlocks ? (
                          <BookSolutionRenderer blocks={item.solutionBlocks} />
                        ) : (
                          <>
                            <div className="mb-1 font-bold text-slate-900 dark:text-slate-100">
                              {isBangla ? 'সমাধান / ব্যাখ্যা:' : 'Solution / Explanation:'}
                            </div>
                            <div className="whitespace-pre-line">
                              <MathText text={item.explanation ?? ''} />
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-4 text-xs font-semibold text-slate-800 disabled:opacity-40 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-100"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              <span className="text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                Page {currentPage} of {totalPages}
              </span>

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-4 text-xs font-semibold text-slate-800 disabled:opacity-40 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-100"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Android Edge-Swipe Back Indicator */}
      {swipeState && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed top-1/2 z-50 flex h-14 w-9 -translate-y-1/2 items-center justify-center rounded-xl shadow-lg transition-colors ${
            swipeState.edge === 'left' ? 'left-3' : 'right-3'
          } ${
            swipeState.progress >= 65
              ? 'bg-[#0099FF] text-white'
              : 'bg-white/95 text-slate-700 dark:bg-[#1b1e24]/95 dark:text-slate-200'
          }`}
        >
          {swipeState.edge === 'left' ? (
            <ChevronLeft className="h-5 w-5" />
          ) : (
            <ChevronRight className="h-5 w-5" />
          )}
        </div>
      )}
    </div>
  );
};
