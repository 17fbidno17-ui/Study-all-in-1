import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Moon,
  PlayCircle,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  ImportanceLevel,
  SANDHI_LECTURE_SECTIONS,
  SandhiSection,
} from '../data/sandhiLecture';
import { tryAutoFullscreen } from './QuizViewer';

interface SandhiLectureViewerProps {
  onBack: () => void;
  onStartQuiz: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

function getImportanceBadge(level: ImportanceLevel): { label: string; className: string } {
  if (level === 3) {
    return {
      label: 'গুরুত্ব ৩',
      className:
        'bg-amber-500/12 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300',
    };
  }
  if (level === 2) {
    return {
      label: 'গুরুত্ব ২',
      className:
        'bg-[#0099FF]/12 text-[#0077CC] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]',
    };
  }
  return {
    label: 'গুরুত্ব ১',
    className:
      'bg-slate-500/10 text-slate-600 dark:bg-slate-400/12 dark:text-slate-400',
  };
}

export const SandhiLectureViewer: React.FC<SandhiLectureViewerProps> = ({
  onBack,
  onStartQuiz,
  isDarkActive = false,
  onToggleTheme,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<'all' | SandhiSection['id']>('all');
  const [searchQuery, setSearchQuery] = useState('');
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

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base =
      activeSectionId === 'all'
        ? SANDHI_LECTURE_SECTIONS
        : SANDHI_LECTURE_SECTIONS.filter((s) => s.id === activeSectionId);

    if (!q) return base;

    return base
      .map((sec) => {
        const matchHighlights = sec.highlights?.filter((h) =>
          h.text.toLowerCase().includes(q)
        );
        const matchRules = sec.rules
          ?.map((rule) => {
            const ruleHeaderMatches =
              rule.ruleTitle.toLowerCase().includes(q) ||
              (rule.formula && rule.formula.toLowerCase().includes(q)) ||
              (rule.note && rule.note.toLowerCase().includes(q));
            const matchingItems = rule.items.filter(
              (item) =>
                item.word.toLowerCase().includes(q) ||
                item.split.toLowerCase().includes(q) ||
                (item.note && item.note.toLowerCase().includes(q))
            );
            const matchingExceptions = rule.exceptions?.filter(
              (ex) =>
                ex.word.toLowerCase().includes(q) ||
                ex.split.toLowerCase().includes(q)
            );
            if (ruleHeaderMatches) return rule;
            if (matchingItems.length > 0 || (matchingExceptions && matchingExceptions.length > 0)) {
              return {
                ...rule,
                items: matchingItems,
                exceptions: matchingExceptions,
              };
            }
            return null;
          })
          .filter(Boolean) as SandhiSection['rules'];

        const matchStories = sec.stories?.filter(
          (st) => st.title.toLowerCase().includes(q) || st.text.toLowerCase().includes(q)
        );

        const matchTable =
          sec.table &&
          (sec.table.title.toLowerCase().includes(q) ||
            sec.table.rows.some(
              (r) =>
                r.rowLabel.toLowerCase().includes(q) ||
                r.cells.some((c) => c.toLowerCase().includes(q))
            ));

        const secMetaMatch =
          sec.title.toLowerCase().includes(q) ||
          sec.summary.toLowerCase().includes(q) ||
          (sec.footerNote && sec.footerNote.toLowerCase().includes(q));

        if (
          secMetaMatch ||
          matchTable ||
          (matchHighlights && matchHighlights.length > 0) ||
          (matchRules && matchRules.length > 0) ||
          (matchStories && matchStories.length > 0)
        ) {
          return {
            ...sec,
            table: secMetaMatch || matchTable ? sec.table : undefined,
            highlights: secMetaMatch ? sec.highlights : matchHighlights,
            rules: secMetaMatch ? sec.rules : matchRules,
            stories: secMetaMatch ? sec.stories : matchStories,
          };
        }
        return null;
      })
      .filter(Boolean) as SandhiSection[];
  }, [activeSectionId, searchQuery]);

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      className="fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-[#f5f6fa] pt-safe pb-safe px-safe dark:bg-[#111318]"
    >
      {/* Top Bar with Top-Left Back Button */}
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
            সন্ধি (Sandhi) · লেকচার
          </div>
          <div className="text-[11px] text-slate-500 truncate dark:text-slate-400">
            বাংলা ব্যাকরণ · Preceptors&apos; Digest &amp; BCS Analysis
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

      {/* Scrollable Lecture Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-4xl space-y-4 pb-8">
          {/* Search Bar */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="শব্দ বা নিয়ম খুঁজুন (যেমন: দ্যুলোক, মনীষা, ষষ্ঠ, স্বরসন্ধি)..."
              aria-label="Search Sandhi lecture"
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

          {/* Section Switcher */}
          <div
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-1.5 dark:border-[#262a34] dark:bg-[#1b1e24]"
            role="tablist"
            aria-label="Sandhi lecture chapters"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeSectionId === 'all'}
              onClick={() => setActiveSectionId('all')}
              className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeSectionId === 'all'
                  ? 'bg-[#0099FF] text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              সব অধ্যায়
            </button>
            {SANDHI_LECTURE_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={activeSectionId === sec.id}
                onClick={() => setActiveSectionId(sec.id)}
                className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeSectionId === sec.id
                    ? 'bg-[#0099FF] text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>

          {filteredSections.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-8 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
              &ldquo;{searchQuery}&rdquo; অনুযায়ী কোনো তথ্য পাওয়া যায়নি।
            </div>
          ) : (
            filteredSections.map((section) => (
              <article
                key={section.id}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-[#262a34] dark:bg-[#1b1e24]"
              >
                <div className="border-b border-slate-100 px-5 py-4 dark:border-[#262a34]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0099FF] dark:text-[#38BDF8]">
                    <BookOpen className="h-4 w-4 shrink-0" />
                    <span>{section.label}</span>
                  </div>
                  <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                    {section.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {section.summary}
                  </p>
                </div>

                <div className="space-y-4 p-5">
                  {section.highlights && section.highlights.length > 0 && (
                    <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {section.highlights.map((item, idx) => {
                        const badge = getImportanceBadge(item.importance);
                        return (
                          <li
                            key={idx}
                            className="flex flex-wrap items-start justify-between gap-2 rounded-xl bg-[#f5f6fa] px-4 py-2.5 dark:bg-[#111318]"
                          >
                            <span className="min-w-0 flex-1">{item.text}</span>
                            <span
                              className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold whitespace-nowrap ${badge.className}`}
                            >
                              {badge.label}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {section.table && (
                    <div className="rounded-xl border border-slate-200/80 bg-[#f5f6fa]/80 p-4 dark:border-[#262a34] dark:bg-[#111318]/80">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {section.table.title}
                      </h3>

                      <div className="mt-3 overflow-x-auto">
                        <table className="w-full min-w-[340px] border-collapse text-center text-sm">
                          <thead>
                            <tr className="bg-white dark:bg-[#1b1e24]">
                              <th className="border border-slate-300/80 px-2.5 py-2 text-xs font-bold text-slate-500 dark:border-[#262a34] dark:text-slate-400">
                                r / c
                              </th>
                              {section.table.columns.map((col, cIdx) => (
                                <th
                                  key={cIdx}
                                  className="border border-slate-300/80 px-2.5 py-2 text-xs font-bold text-[#0099FF] dark:border-[#262a34] dark:text-[#38BDF8]"
                                >
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.table.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="bg-white/70 dark:bg-[#1b1e24]/70"
                              >
                                <th className="border border-slate-300/80 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-200">
                                  {row.rowLabel}
                                </th>
                                {row.cells.map((cell, cellIdx) => (
                                  <td
                                    key={cellIdx}
                                    className="border border-slate-300/80 px-2.5 py-2 text-base font-bold text-slate-900 dark:border-[#262a34] dark:text-slate-100"
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {section.rules &&
                    section.rules.map((rule, rIdx) => (
                      <div
                        key={rIdx}
                        className="rounded-xl border border-slate-200/70 bg-[#f5f6fa]/60 p-4 dark:border-[#262a34] dark:bg-[#111318]/60"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                            {rule.ruleTitle}
                          </h3>
                          {rule.formula && (
                            <span className="text-xs font-semibold text-[#0099FF] dark:text-[#38BDF8]">
                              {rule.formula}
                            </span>
                          )}
                        </div>

                        {rule.description && (
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {rule.description}
                          </p>
                        )}

                        {rule.items.length > 0 && (
                          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                            {rule.items.map((item, eIdx) => {
                              const badge = getImportanceBadge(item.importance);
                              const lineText = `${item.word} = ${item.split}`;
                              return (
                                <div
                                  key={eIdx}
                                  className="flex items-start justify-between gap-2 rounded-lg bg-white px-3 py-2 text-xs font-medium text-slate-800 dark:bg-[#1b1e24] dark:text-slate-200"
                                >
                                  <div className="min-w-0">
                                    <div>{lineText}</div>
                                    {item.note && (
                                      <div className="mt-0.5 text-[10px] font-normal text-slate-500 dark:text-slate-400">
                                        {item.note}
                                      </div>
                                    )}
                                  </div>
                                  <span
                                    className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold whitespace-nowrap ${badge.className}`}
                                  >
                                    {badge.label}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {rule.exceptions && rule.exceptions.length > 0 && (
                          <div className="mt-3 rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-300">
                            <span className="font-semibold">Exception / ব্যতিক্রম: </span>
                            {rule.exceptions.map((ex, exIdx) => {
                              const exLine = `${ex.word} = ${ex.split} (গুরুত্ব ${ex.importance})`;
                              return (
                                <React.Fragment key={exIdx}>
                                  {exIdx > 0 && ' · '}
                                  {exLine}
                                  {ex.note && (
                                    <span className="opacity-80"> ({ex.note})</span>
                                  )}
                                </React.Fragment>
                              );
                            })}
                          </div>
                        )}

                        {rule.note && (
                          <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                            {rule.note}
                          </p>
                        )}
                      </div>
                    ))}

                  {section.stories &&
                    section.stories.map((story, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-xl bg-[#0099FF]/8 p-4 dark:bg-[#38BDF8]/10"
                      >
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#0099FF] dark:text-[#38BDF8]">
                          <Sparkles className="h-3.5 w-3.5 shrink-0" />
                          <span>{story.title}</span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                          {story.text}
                        </p>
                      </div>
                    ))}

                  {section.footerNote && (
                    <p className="pt-1 text-center text-xs text-slate-500 dark:text-slate-400">
                      {section.footerNote}
                    </p>
                  )}
                </div>
              </article>
            ))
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
