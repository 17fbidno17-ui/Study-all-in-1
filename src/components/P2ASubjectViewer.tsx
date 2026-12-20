import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  Minus,
  Moon,
  Plus,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  P2A_BCS_COLUMNS,
  P2A_FONT_STORAGE_KEY,
  getP2AItemKey,
  type P2ASubject,
} from '../data/p2aSuggestions';
import { tryAutoFullscreen } from './QuizViewer';

type SubjectFilter = 'all' | '3star' | '2star' | 'once' | 'hard' | 'counts';

const FONT_MIN = 11;
const FONT_MAX = 20;
const FONT_DEFAULT = 13;

interface P2ASubjectViewerProps {
  subject: P2ASubject;
  subjectIndex: number;
  totalSubjects: number;
  prevSubject: P2ASubject | null;
  nextSubject: P2ASubject | null;
  hardMap: Record<string, boolean>;
  doneMap: Record<string, boolean>;
  onToggleHard: (key: string) => void;
  onToggleDone: (key: string) => void;
  onSelectSubject: (subjectId: string) => void;
  onBack: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

function readFontSize(): number {
  if (typeof window === 'undefined') return FONT_DEFAULT;
  const saved = Number(window.localStorage.getItem(P2A_FONT_STORAGE_KEY));
  if (Number.isFinite(saved) && saved >= FONT_MIN && saved <= FONT_MAX) {
    return saved;
  }
  return FONT_DEFAULT;
}

export const P2ASubjectViewer: React.FC<P2ASubjectViewerProps> = ({
  subject,
  subjectIndex,
  totalSubjects,
  prevSubject,
  nextSubject,
  hardMap,
  doneMap,
  onToggleHard,
  onToggleDone,
  onSelectSubject,
  onBack,
  isDarkActive = false,
  onToggleTheme,
}) => {
  const [filter, setFilter] = useState<SubjectFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAnswers, setShowAnswers] = useState(true);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const [fontPx, setFontPx] = useState<number>(() => readFontSize());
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
    setFilter('all');
    setSearchQuery('');
    setRevealedIds({});
    setCollapsedIds({});
    window.scrollTo({ top: 0 });
  }, [subject.id]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(P2A_FONT_STORAGE_KEY, String(fontPx));
    }
  }, [fontPx]);

  const threeStarCount = useMemo(
    () => subject.concepts.filter((c) => c.stars === 3).length,
    [subject.concepts]
  );
  const twoStarCount = useMemo(
    () => subject.concepts.filter((c) => c.stars === 2).length,
    [subject.concepts]
  );
  const hardCountInSubject = useMemo(() => {
    let count = 0;
    for (const c of subject.concepts) {
      if (hardMap[getP2AItemKey(subject.id, c.id)]) count++;
    }
    for (const o of subject.askedOnce) {
      if (hardMap[getP2AItemKey(subject.id, o.id)]) count++;
    }
    return count;
  }, [hardMap, subject]);

  const doneCountInSubject = useMemo(() => {
    let count = 0;
    for (const c of subject.concepts) {
      if (doneMap[getP2AItemKey(subject.id, c.id)]) count++;
    }
    return count;
  }, [doneMap, subject.concepts]);

  const query = searchQuery.trim().toLowerCase();

  const filteredConcepts = useMemo(() => {
    if (filter === 'once' || filter === 'counts') return [];
    return subject.concepts.filter((concept) => {
      if (filter === '3star' && concept.stars !== 3) return false;
      if (filter === '2star' && concept.stars !== 2) return false;
      if (filter === 'hard' && !hardMap[getP2AItemKey(subject.id, concept.id)]) {
        return false;
      }
      if (!query) return true;
      return (
        concept.concept.toLowerCase().includes(query) ||
        concept.topicArea.toLowerCase().includes(query) ||
        concept.alsoRead.toLowerCase().includes(query) ||
        concept.askedItems.some(
          (item) =>
            item.question.toLowerCase().includes(query) ||
            item.answer.toLowerCase().includes(query) ||
            item.bcs.toLowerCase().includes(query)
        )
      );
    });
  }, [filter, hardMap, query, subject.concepts, subject.id]);

  const filteredOnce = useMemo(() => {
    if (filter === '3star' || filter === '2star' || filter === 'counts') return [];
    return subject.askedOnce.filter((item) => {
      if (filter === 'hard' && !hardMap[getP2AItemKey(subject.id, item.id)]) {
        return false;
      }
      if (!query) return true;
      return (
        item.topicArea.toLowerCase().includes(query) ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.bcs.toLowerCase().includes(query)
      );
    });
  }, [filter, hardMap, query, subject.askedOnce, subject.id]);

  const allCollapsed =
    filteredConcepts.length > 0 &&
    filteredConcepts.every((c) => Boolean(collapsedIds[c.id]));

  const toggleAllCollapsed = () => {
    if (allCollapsed) {
      setCollapsedIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const c of filteredConcepts) {
        next[c.id] = true;
      }
      setCollapsedIds(next);
    }
  };

  const toggleConceptCollapse = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleRevealItem = (key: string) => {
    setRevealedIds((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) {
      gestureRef.current.active = false;
      return;
    }
    const touch = e.touches[0];
    const width = window.innerWidth;
    if (touch.clientX <= 30) {
      gestureRef.current = {
        active: true,
        edge: 'left',
        startX: touch.clientX,
        startY: touch.clientY,
        progress: 0,
      };
    } else if (touch.clientX >= width - 30) {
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
      onBack();
    }
    g.active = false;
    g.progress = 0;
    setSwipeState(null);
  };

  const bodySizeStyle = { fontSize: `${fontPx}px` };
  const smallSizeStyle = { fontSize: `${Math.max(10, fontPx - 2)}px` };

  const filterTabs: Array<{ id: SubjectFilter; label: string }> = [
    { id: 'all', label: `All (${subject.concepts.length + subject.askedOnce.length})` },
    { id: '3star', label: `★★★ (${threeStarCount})` },
    { id: '2star', label: `★★ (${twoStarCount})` },
    { id: 'once', label: `Once (${subject.askedOnce.length})` },
    { id: 'hard', label: `Hard (${hardCountInSubject})` },
    { id: 'counts', label: 'BCS Count' },
  ];

  const hasVisibleContent =
    filter === 'counts'
      ? subject.questionCounts.length > 0
      : filteredConcepts.length > 0 || filteredOnce.length > 0;

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      className="flex min-h-dvh flex-1 flex-col bg-[#f5f6fa] text-slate-900 dark:bg-[#111318] dark:text-slate-100"
    >
      {/* Top Reader Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-[#262a34] dark:bg-[#1b1e24]/95">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to P2A subject list"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-[#262a34]"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {String(subjectIndex + 1).padStart(2, '0')}. {subject.banglaTitle}
              </div>
              <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                {subject.title} · {subject.totalQuestions} Qs · {doneCountInSubject}/
                {subject.concepts.length} done
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {/* Compact Font Size Control */}
            <div
              className="flex items-center rounded-lg border border-slate-200/80 bg-[#f5f6fa] p-0.5 dark:border-[#262a34] dark:bg-[#111318]"
              aria-label="Adjust font size"
            >
              <button
                type="button"
                onClick={() => setFontPx((p) => Math.max(FONT_MIN, p - 1))}
                disabled={fontPx <= FONT_MIN}
                aria-label="Decrease font size"
                className="flex h-8 w-8 items-center justify-center rounded-md text-slate-700 transition-colors hover:bg-white disabled:opacity-40 dark:text-slate-200 dark:hover:bg-[#262a34]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-7 text-center text-[11px] font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                {fontPx}
              </span>
              <button
                type="button"
                onClick={() => setFontPx((p) => Math.min(FONT_MAX, p + 1))}
                disabled={fontPx >= FONT_MAX}
                aria-label="Increase font size"
                className="flex h-8 w-8 items-center justify-center rounded-md text-slate-700 transition-colors hover:bg-white disabled:opacity-40 dark:text-slate-200 dark:hover:bg-[#262a34]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDarkActive ? 'Switch to light theme' : 'Switch to dark theme'}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-[#f5f6fa] text-slate-700 transition-colors hover:bg-slate-200/70 dark:border-[#262a34] dark:bg-[#262a34] dark:text-slate-100"
              >
                {isDarkActive ? (
                  <Sun className="h-4 w-4 text-[#38BDF8]" />
                ) : (
                  <Moon className="h-4 w-4 text-[#0099FF]" />
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl flex-1 px-3 py-4 sm:px-6">
        {/* Subject Meta Line */}
        <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
          Subject {subjectIndex + 1} of {totalSubjects} · {subject.marksInfo} ·{' '}
          {subject.headlineCount}
        </p>

        {/* Controls: Search, Show/Hide Answers, Expand/Collapse */}
        {filter !== 'counts' && (
          <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search concept, question, answer, BCS..."
                aria-label={`Search within ${subject.title}`}
                className="min-h-[42px] w-full rounded-xl border border-slate-200/80 bg-white pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0099FF] focus:outline-none dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#38BDF8]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setShowAnswers((prev) => !prev);
                  setRevealedIds({});
                }}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0099FF] hover:text-[#0099FF] whitespace-nowrap sm:flex-none dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-200 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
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

              {filteredConcepts.length > 0 && (
                <button
                  type="button"
                  onClick={toggleAllCollapsed}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0099FF] hover:text-[#0099FF] whitespace-nowrap sm:flex-none dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-200 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
                >
                  {allCollapsed ? (
                    <>
                      <ChevronDown className="h-3.5 w-3.5" />
                      <span>Expand All</span>
                    </>
                  ) : (
                    <>
                      <ChevronUp className="h-3.5 w-3.5" />
                      <span>Collapse All</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div
          className="mb-4 flex items-center gap-1 overflow-x-auto rounded-xl border border-slate-200/80 bg-white p-1 dark:border-[#262a34] dark:bg-[#1b1e24]"
          role="tablist"
          aria-label="Filter subject items"
        >
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[36px] shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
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

        {/* Empty State */}
        {!hasVisibleContent && (
          <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-10 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
            {filter === 'hard'
              ? 'No items marked hard in this subject yet. Tap the bookmark button on any item to save it here.'
              : `No items match "${searchQuery}".`}
          </div>
        )}

        {/* Ordered List of Repeated Concepts */}
        {filter !== 'counts' && filteredConcepts.length > 0 && (
          <section className="mb-6">
            <div className="mb-2 flex items-baseline justify-between gap-2 px-1">
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Repeated Concepts List ({filteredConcepts.length})
              </h2>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Listed in priority order
              </span>
            </div>

            <ol className="divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:divide-[#262a34] dark:border-[#262a34] dark:bg-[#1b1e24]">
              {filteredConcepts.map((concept, idx) => {
                const itemKey = getP2AItemKey(subject.id, concept.id);
                const isHard = Boolean(hardMap[itemKey]);
                const isDone = Boolean(doneMap[itemKey]);
                const isCollapsed = Boolean(collapsedIds[concept.id]);

                return (
                  <li key={concept.id} className={isDone ? 'bg-slate-50/70 dark:bg-[#161920]' : ''}>
                    {/* Concept Header Row */}
                    <div className="flex items-start gap-2.5 px-3.5 py-3 sm:px-5 sm:py-3.5">
                      <span className="mt-0.5 w-6 shrink-0 text-right text-xs font-bold tabular-nums text-slate-400 dark:text-slate-500">
                        {idx + 1}.
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleConceptCollapse(concept.id)}
                        className="min-w-0 flex-1 text-left"
                        aria-expanded={!isCollapsed}
                      >
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          <span
                            className={`font-semibold ${
                              concept.stars === 3
                                ? 'text-amber-600 dark:text-amber-400'
                                : 'text-[#0077CC] dark:text-[#38BDF8]'
                            }`}
                          >
                            {concept.stars === 3 ? '★★★' : '★★'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{concept.topicArea}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {concept.askedItems.length} asked
                          </span>
                        </div>
                        <h3
                          className={`font-bangla-book mt-0.5 font-semibold leading-snug ${
                            isDone
                              ? 'text-slate-500 line-through decoration-slate-400/70 dark:text-slate-400'
                              : 'text-slate-900 dark:text-slate-100'
                          }`}
                          style={{ fontSize: `${Math.min(FONT_MAX + 1, fontPx + 1)}px` }}
                        >
                          {concept.concept}
                        </h3>
                      </button>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onToggleDone(itemKey)}
                          aria-label={isDone ? 'Mark as unread' : 'Mark as done'}
                          title={isDone ? 'Done' : 'Mark done'}
                          className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                            isDone
                              ? 'bg-emerald-500/15 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300'
                              : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#262a34] dark:hover:text-slate-200'
                          }`}
                        >
                          <Check className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleHard(itemKey)}
                          aria-label={isHard ? 'Remove hard mark' : 'Mark as hard'}
                          title={isHard ? 'Marked hard' : 'Mark hard'}
                          className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                            isHard
                              ? 'bg-amber-500/15 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300'
                              : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#262a34] dark:hover:text-slate-200'
                          }`}
                        >
                          <Bookmark className="h-4 w-4" fill={isHard ? 'currentColor' : 'none'} />
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleConceptCollapse(concept.id)}
                          aria-label={isCollapsed ? 'Expand concept details' : 'Collapse concept details'}
                          className="flex h-9 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#262a34] dark:hover:text-slate-200"
                        >
                          {isCollapsed ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronUp className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Expanded Asked Items & Also Read List */}
                    {!isCollapsed && (
                      <div className="border-t border-slate-100 bg-[#f9fafc]/70 px-3.5 py-2.5 pl-11 sm:px-5 sm:pl-14 dark:border-[#222630] dark:bg-[#15181f]">
                        <ul className="divide-y divide-slate-200/60 dark:divide-[#262a34]">
                          {concept.askedItems.map((item, qIdx) => {
                            const revealKey = `${itemKey}::q${qIdx}`;
                            const isVisible = showAnswers || Boolean(revealedIds[revealKey]);
                            return (
                              <li
                                key={revealKey}
                                className="flex flex-col gap-1 py-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                              >
                                <div
                                  className="font-bangla-book min-w-0 flex-1 leading-relaxed text-slate-800 dark:text-slate-200"
                                  style={bodySizeStyle}
                                >
                                  <span className="mr-1.5 text-slate-400 tabular-nums">
                                    •
                                  </span>
                                  <span>{item.question}</span>
                                  <span className="mx-1.5 text-slate-300 dark:text-slate-600">
                                    —
                                  </span>
                                  {isVisible ? (
                                    <span className="font-semibold text-[#0077CC] dark:text-[#38BDF8]">
                                      {item.answer}
                                    </span>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => toggleRevealItem(revealKey)}
                                      className="inline-flex items-center rounded bg-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-300/70 dark:bg-[#262a34] dark:text-slate-300 dark:hover:bg-[#313644]"
                                    >
                                      Show answer
                                    </button>
                                  )}
                                </div>
                                <span
                                  className="shrink-0 pl-3.5 text-slate-500 sm:pl-0 sm:text-right dark:text-slate-400"
                                  style={smallSizeStyle}
                                >
                                  {item.bcs}
                                </span>
                              </li>
                            );
                          })}
                        </ul>

                        {concept.alsoRead && (
                          <div
                            className="font-bangla-book mt-2 border-t border-slate-200/60 pt-2 leading-relaxed text-slate-600 dark:border-[#262a34] dark:text-slate-400"
                            style={smallSizeStyle}
                          >
                            <span className="font-semibold text-slate-700 dark:text-slate-300">
                              Also read:{' '}
                            </span>
                            {concept.alsoRead}
                          </div>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {/* Ordered List of Asked-Once Questions */}
        {filter !== 'counts' && filteredOnce.length > 0 && (
          <section className="mb-6">
            <div className="mb-2 flex items-baseline justify-between gap-2 px-1">
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Asked Once ({filteredOnce.length})
              </h2>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Single-appearance BCS questions
              </span>
            </div>

            <ol className="divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:divide-[#262a34] dark:border-[#262a34] dark:bg-[#1b1e24]">
              {filteredOnce.map((item, idx) => {
                const itemKey = getP2AItemKey(subject.id, item.id);
                const isHard = Boolean(hardMap[itemKey]);
                const isVisible = showAnswers || Boolean(revealedIds[itemKey]);

                return (
                  <li
                    key={item.id}
                    className="flex items-start gap-2.5 px-3.5 py-2.5 sm:px-5 sm:py-3"
                  >
                    <span className="mt-0.5 w-6 shrink-0 text-right text-xs font-medium tabular-nums text-slate-400 dark:text-slate-500">
                      {idx + 1}.
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 text-[11px] text-slate-500 dark:text-slate-400">
                        <span>{item.topicArea}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.bcs}</span>
                      </div>
                      <div
                        className="font-bangla-book mt-0.5 leading-relaxed text-slate-800 dark:text-slate-200"
                        style={bodySizeStyle}
                      >
                        <span>{item.question}</span>
                        <span className="mx-1.5 text-slate-300 dark:text-slate-600">—</span>
                        {isVisible ? (
                          <span className="font-semibold text-[#0077CC] dark:text-[#38BDF8]">
                            {item.answer}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => toggleRevealItem(itemKey)}
                            className="inline-flex items-center rounded bg-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-300/70 dark:bg-[#262a34] dark:text-slate-300 dark:hover:bg-[#313644]"
                          >
                            Show answer
                          </button>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleHard(itemKey)}
                      aria-label={isHard ? 'Remove hard mark' : 'Mark as hard'}
                      title={isHard ? 'Marked hard' : 'Mark hard'}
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
          </section>
        )}

        {/* BCS Question Count Table */}
        {filter === 'counts' && subject.questionCounts.length > 0 && (
          <section className="mb-6">
            <div className="mb-2 flex items-baseline justify-between gap-2 px-1">
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                35th–50th BCS Question Count
              </h2>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                * indicates special BCS
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white dark:border-[#262a34] dark:bg-[#1b1e24]">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-[#f5f6fa] text-slate-600 dark:border-[#262a34] dark:bg-[#15181f] dark:text-slate-300">
                    <th className="sticky left-0 z-10 bg-[#f5f6fa] px-3.5 py-2.5 font-semibold dark:bg-[#15181f]">
                      Topic
                    </th>
                    {P2A_BCS_COLUMNS.map((col) => (
                      <th
                        key={col}
                        className="px-2 py-2.5 text-center font-semibold tabular-nums"
                      >
                        {col}
                      </th>
                    ))}
                    <th className="px-3 py-2.5 text-right font-bold tabular-nums text-slate-900 dark:text-slate-100">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#262a34]">
                  {subject.questionCounts.map((row) => (
                    <tr
                      key={row.topic}
                      className={
                        row.isTotal
                          ? 'bg-[#eef6ff] font-bold text-slate-900 dark:bg-[#16263a] dark:text-slate-100'
                          : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-[#222630]'
                      }
                    >
                      <td
                        className={`font-bangla-book sticky left-0 z-10 max-w-[220px] px-3.5 py-2 ${
                          row.isTotal
                            ? 'bg-[#eef6ff] font-bold dark:bg-[#16263a]'
                            : 'bg-white dark:bg-[#1b1e24]'
                        }`}
                      >
                        {row.topic}
                      </td>
                      {P2A_BCS_COLUMNS.map((col) => {
                        const val = row.counts[col];
                        return (
                          <td
                            key={col}
                            className={`px-2 py-2 text-center tabular-nums ${
                              val === 0 || val === null
                                ? 'text-slate-300 dark:text-slate-600'
                                : ''
                            }`}
                          >
                            {val === null ? '—' : val}
                          </td>
                        );
                      })}
                      <td className="px-3 py-2 text-right font-bold tabular-nums text-[#0077CC] dark:text-[#38BDF8]">
                        {row.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Sequential Prev / Next Subject Navigation */}
        <nav
          aria-label="Adjacent subjects"
          className="grid grid-cols-1 gap-2.5 border-t border-slate-200/80 pt-4 pb-6 sm:grid-cols-2 dark:border-[#262a34]"
        >
          {prevSubject ? (
            <button
              type="button"
              onClick={() => {
                tryAutoFullscreen();
                onSelectSubject(prevSubject.id);
              }}
              className="flex min-h-[54px] items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-2.5 text-left transition-colors hover:border-[#0099FF] dark:border-[#262a34] dark:bg-[#1b1e24] dark:hover:border-[#38BDF8]"
            >
              <ChevronLeft className="h-4 w-4 shrink-0 text-slate-400" />
              <div className="min-w-0">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Previous · {String(prevSubject.order).padStart(2, '0')}
                </div>
                <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {prevSubject.banglaTitle}
                </div>
              </div>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextSubject && (
            <button
              type="button"
              onClick={() => {
                tryAutoFullscreen();
                onSelectSubject(nextSubject.id);
              }}
              className="flex min-h-[54px] items-center justify-end gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-2.5 text-right transition-colors hover:border-[#0099FF] dark:border-[#262a34] dark:bg-[#1b1e24] dark:hover:border-[#38BDF8]"
            >
              <div className="min-w-0">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Next · {String(nextSubject.order).padStart(2, '0')}
                </div>
                <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {nextSubject.banglaTitle}
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
            </button>
          )}
        </nav>
      </div>

      {/* Edge Swipe Indicator */}
      {swipeState && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed top-1/2 z-50 flex h-14 w-9 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition-colors ${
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
