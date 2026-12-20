import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Moon,
  PlayCircle,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  BANK_MATH_EXPONENT_LECTURE,
  MATH_EXPONENT_LECTURE,
  MATH_LOGARITHM_LECTURE,
  MathBookBlock,
  MathBookChapterSection,
} from '../data/mathLecture';
import { MathText } from './MathText';
import { tryAutoFullscreen } from './QuizViewer';

interface MathLectureViewerProps {
  variant: 'math' | 'bank-math' | 'logarithm';
  onBack: () => void;
  onStartQuiz: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

function blockMatchesQuery(block: MathBookBlock, q: string): boolean {
  switch (block.type) {
    case 'bannerHeader':
      return (
        block.title.toLowerCase().includes(q) ||
        block.bookMeta.toLowerCase().includes(q)
      );
    case 'introDiagram':
      return (
        block.heading.toLowerCase().includes(q) ||
        block.bullets.some((b) => b.toLowerCase().includes(q)) ||
        block.diagramExpression.toLowerCase().includes(q)
      );
    case 'sectionBanner':
      return (
        block.title.toLowerCase().includes(q) ||
        Boolean(block.subtitle && block.subtitle.toLowerCase().includes(q))
      );
    case 'numberedRules':
      return (
        block.items.some(
          (it) =>
            it.text.toLowerCase().includes(q) ||
            Boolean(
              it.callout &&
                (it.callout.title.toLowerCase().includes(q) ||
                  it.callout.lines.some((l) => l.toLowerCase().includes(q)))
            )
        ) || Boolean(block.footerBox && block.footerBox.toLowerCase().includes(q))
      );
    case 'twoColTable':
      return (
        block.title.toLowerCase().includes(q) ||
        block.rows.some(
          ([a, b]) => a.toLowerCase().includes(q) || b.toLowerCase().includes(q)
        )
      );
    case 'powerMemoryBox':
      return (
        Boolean(block.topWarning && block.topWarning.toLowerCase().includes(q)) ||
        block.tableTitle.toLowerCase().includes(q) ||
        block.tip.toLowerCase().includes(q) ||
        block.columns.some((col) => col.some((c) => c.toLowerCase().includes(q)))
      );
    case 'calloutBox':
      return (
        block.title.toLowerCase().includes(q) ||
        block.lines.some((l) => l.toLowerCase().includes(q))
      );
    case 'workingTools':
      return (
        block.title.toLowerCase().includes(q) ||
        block.items.some((i) => i.toLowerCase().includes(q))
      );
    case 'workedBox':
      return (
        block.title.toLowerCase().includes(q) ||
        Boolean(block.source && block.source.toLowerCase().includes(q)) ||
        block.lines.some((l) => l.toLowerCase().includes(q)) ||
        Boolean(
          block.noteBox &&
            (block.noteBox.title.toLowerCase().includes(q) ||
              block.noteBox.text.toLowerCase().includes(q))
        )
      );
  }
}

const MathBookBlockRenderer: React.FC<{ block: MathBookBlock }> = ({ block }) => {
  if (block.type === 'bannerHeader') {
    return (
      <div className="border-b-2 border-slate-900 pb-3 text-center dark:border-slate-300">
        <div className="inline-block rounded-lg bg-slate-900 px-6 py-1.5 text-lg font-bold tracking-wide text-white sm:text-xl dark:bg-slate-100 dark:text-slate-900">
          {block.title}
        </div>
        <div className="mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
          {block.bookMeta}
        </div>
      </div>
    );
  }

  if (block.type === 'introDiagram') {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_240px] md:items-start">
        <div className="space-y-1.5">
          <h3 className="text-sm font-bold text-slate-950 sm:text-base dark:text-white">
            {block.heading}
          </h3>
          <ul className="space-y-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {block.bullets.map((b, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  ☛
                </span>
                <span className="min-w-0 flex-1">
                  <MathText text={b} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Diagram Box matching Khairul p. 568 */}
        <div className="rounded-xl border-2 border-slate-800 bg-[#f8fafc] p-3.5 text-center dark:border-slate-500 dark:bg-[#111318]">
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
            <span className="rounded border border-slate-700 bg-white px-2 py-0.5 text-slate-900 dark:border-slate-500 dark:bg-[#1b1e24] dark:text-slate-100">
              {block.diagramLabels.topLeft}
            </span>
            <span className="rounded border border-slate-700 bg-white px-2 py-0.5 text-[#0077CC] dark:border-slate-500 dark:bg-[#1b1e24] dark:text-[#38BDF8]">
              {block.diagramLabels.topRight}
            </span>
          </div>
          <div className="my-3 text-3xl font-bold tracking-wide text-slate-950 dark:text-white">
            <MathText text={block.diagramExpression} />
          </div>
          <div className="inline-block rounded border border-slate-700 bg-white px-3 py-0.5 text-[11px] font-bold text-slate-900 dark:border-slate-500 dark:bg-[#1b1e24] dark:text-slate-100">
            {block.diagramLabels.bottom}
          </div>
        </div>
      </div>
    );
  }

  if (block.type === 'sectionBanner') {
    return (
      <div className="pt-2 text-center">
        <div className="inline-block rounded-lg border-2 border-slate-900 bg-white px-5 py-1.5 text-sm font-bold text-slate-950 sm:text-base dark:border-slate-300 dark:bg-[#111318] dark:text-white">
          {block.title}
        </div>
        {block.subtitle && (
          <p className="mt-1.5 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
            {block.subtitle}
          </p>
        )}
      </div>
    );
  }

  if (block.type === 'numberedRules') {
    return (
      <div className="space-y-2.5">
        {block.items.map((item, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex items-start gap-2.5 text-sm leading-[1.8] text-slate-900 sm:text-[15px] dark:text-slate-100">
              <span className="w-7 shrink-0 font-bold text-slate-950 tabular-nums dark:text-white">
                {item.num}
              </span>
              <div className="min-w-0 flex-1">
                <MathText text={item.text} />
              </div>
            </div>
            {item.callout && (
              <div className="ml-0 rounded-lg border border-slate-700/80 bg-[#f8fafc] px-4 py-2.5 text-xs leading-relaxed text-slate-800 sm:ml-7 sm:text-[13px] dark:border-slate-500/80 dark:bg-[#111318] dark:text-slate-200">
                <div className="font-bold text-slate-950 dark:text-white">
                  {item.callout.title}
                </div>
                {item.callout.lines.map((line, lIdx) => (
                  <p key={lIdx} className="mt-1">
                    <MathText text={line} />
                  </p>
                ))}
              </div>
            )}
          </div>
        ))}
        {block.footerBox && (
          <div className="mt-3 rounded-lg border border-slate-800 bg-[#f8fafc] px-4 py-2 text-center text-xs font-semibold text-slate-900 sm:text-sm dark:border-slate-500 dark:bg-[#111318] dark:text-slate-100">
            {block.footerBox}
          </div>
        )}
      </div>
    );
  }

  if (block.type === 'twoColTable') {
    return (
      <div className="space-y-2">
        <div className="inline-block rounded border border-slate-800 bg-[#f8fafc] px-3 py-1 text-xs font-bold text-slate-900 sm:text-sm dark:border-slate-500 dark:bg-[#111318] dark:text-slate-100">
          {block.title}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[380px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100 dark:bg-[#111318]">
                <th className="w-[38%] border border-slate-400 px-3 py-2 font-bold text-slate-950 dark:border-[#2e3440] dark:text-white">
                  {block.headers[0]}
                </th>
                <th className="border border-slate-400 px-3 py-2 font-bold text-slate-950 dark:border-[#2e3440] dark:text-white">
                  {block.headers[1]}
                </th>
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([formula, desc], rIdx) => (
                <tr key={rIdx} className="bg-white dark:bg-[#1b1e24]">
                  <td className="border border-slate-400 px-3 py-2.5 font-semibold text-slate-950 align-middle dark:border-[#2e3440] dark:text-slate-100">
                    <MathText text={formula} />
                  </td>
                  <td className="border border-slate-400 px-3 py-2.5 leading-relaxed text-slate-800 align-middle dark:border-[#2e3440] dark:text-slate-200">
                    <MathText text={desc} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (block.type === 'powerMemoryBox') {
    return (
      <div className="space-y-2.5">
        {block.topWarning && (
          <div className="text-center">
            <span className="inline-block rounded-lg border border-slate-800 bg-[#f8fafc] px-4 py-1 text-xs font-bold text-slate-900 sm:text-sm dark:border-slate-500 dark:bg-[#111318] dark:text-slate-100">
              {block.topWarning}
            </span>
          </div>
        )}

        <div className="overflow-hidden rounded-lg border-2 border-slate-800 dark:border-slate-500">
          <div className="border-b border-slate-800 bg-slate-100 px-3 py-2 text-center text-xs font-bold text-slate-950 sm:text-sm dark:border-slate-500 dark:bg-[#111318] dark:text-white">
            {block.tableTitle}
          </div>
          <div className="grid grid-cols-2 divide-x divide-y divide-slate-300 bg-white sm:grid-cols-3 md:grid-cols-6 dark:divide-[#2e3440] dark:bg-[#1b1e24]">
            {block.columns.map((col, cIdx) => (
              <div key={cIdx} className="space-y-1 px-3 py-2.5 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100">
                {col.map((entry, eIdx) => (
                  <div key={eIdx}>
                    <MathText text={entry} />
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="border-t border-slate-800 bg-slate-50 px-3 py-2 text-center text-xs font-semibold text-slate-800 dark:border-slate-500 dark:bg-[#111318] dark:text-slate-200">
            <MathText text={block.tip} />
          </div>
        </div>
      </div>
    );
  }

  if (block.type === 'calloutBox') {
    return (
      <div className="rounded-lg border border-slate-700 bg-[#f8fafc] px-4 py-3 text-xs leading-relaxed text-slate-900 sm:text-sm dark:border-slate-500 dark:bg-[#111318] dark:text-slate-200">
        <div className="font-bold text-slate-950 dark:text-white">
          <MathText text={block.title} />
        </div>
        <div className="mt-1.5 space-y-1">
          {block.lines.map((line, idx) => (
            <p key={idx}>
              <MathText text={line} />
            </p>
          ))}
        </div>
      </div>
    );
  }

  if (block.type === 'workingTools') {
    return (
      <div className="rounded-xl border-2 border-slate-800 bg-[#f8fafc] p-4 dark:border-slate-500 dark:bg-[#111318]">
        <h3 className="text-sm font-bold underline decoration-2 underline-offset-4 text-slate-950 sm:text-base dark:text-white">
          {block.title}
        </h3>
        <div className="mt-3 flex flex-col gap-2">
          {block.items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-sm font-medium text-slate-900 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-100"
            >
              <span className="mt-0.5 shrink-0 font-bold text-[#0077CC] dark:text-[#38BDF8]">
                ➢
              </span>
              <span className="min-w-0 flex-1">
                <MathText text={item} />
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-300 bg-[#f8fafc]/80 p-4 dark:border-[#2e3440] dark:bg-[#111318]/80">
      <div className="text-sm font-bold leading-relaxed text-slate-950 sm:text-[15px] dark:text-white">
        <MathText text={block.title} />
      </div>
      {block.source && (
        <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
          [{block.source}]
        </div>
      )}
      <div className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-800 sm:text-sm dark:text-slate-200">
        {block.lines.map((line, lIdx) => (
          <div key={lIdx}>
            <MathText text={line} />
          </div>
        ))}
      </div>
      {block.noteBox && (
        <div className="mt-3 rounded-lg border border-slate-700/80 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-slate-800 dark:border-slate-500 dark:bg-[#1b1e24] dark:text-slate-200">
          <span className="mr-1.5 font-bold text-slate-950 dark:text-white">
            {block.noteBox.title}
          </span>
          <MathText text={block.noteBox.text} />
        </div>
      )}
    </div>
  );
};

export const MathLectureViewer: React.FC<MathLectureViewerProps> = ({
  variant,
  onBack,
  onStartQuiz,
  isDarkActive = false,
  onToggleTheme,
}) => {
  const isLogarithm = variant === 'logarithm';
  const isBangla = variant === 'math' || isLogarithm;
  const sections: MathBookChapterSection[] =
    variant === 'math'
      ? MATH_EXPONENT_LECTURE
      : isLogarithm
        ? MATH_LOGARITHM_LECTURE
        : BANK_MATH_EXPONENT_LECTURE;

  const [activeSectionId, setActiveSectionId] = useState<string>('all');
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
        ? sections
        : sections.filter((s) => s.id === activeSectionId);

    if (!q) return base;

    return base
      .map((sec) => {
        const matchedBlocks = sec.blocks.filter((b) => blockMatchesQuery(b, q));
        if (matchedBlocks.length === 0) return null;
        return { ...sec, blocks: matchedBlocks };
      })
      .filter(Boolean) as MathBookChapterSection[];
  }, [activeSectionId, searchQuery, sections]);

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
            {isLogarithm
              ? 'লগারিদম (Logarithm) · সমন্বিত লেকচার'
              : isBangla
                ? 'সূচক (Exponent) · সমন্বিত লেকচার'
                : 'Bank Math · Exponent Lecture'}
          </div>
          <div className="text-[11px] text-slate-500 truncate dark:text-slate-400">
            {isLogarithm
              ? "Khairul's Basic Math & Preceptors' Digest (Combined)"
              : isBangla
                ? "Khairul's Basic Math & BCS Preliminary Analysis (Combined)"
                : 'Eminent 7 in 1 Bank Job Solution · Working Tools'}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDarkActive ? 'Switch to light theme' : 'Switch to dark theme'}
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

      {/* Book-Style Lecture Body */}
      <div className="flex-1 overflow-y-auto px-3 py-4 sm:px-6">
        <div className="mx-auto max-w-4xl space-y-4 pb-8">
          {/* Search Bar */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isBangla
                  ? 'বইয়ের সূত্র, নোট বা পাওয়ার মান খুঁজুন...'
                  : 'Search Working Tools, formula, units digit, K-method...'
              }
              aria-label="Search Math lecture"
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

          {/* Section Tabs */}
          {sections.length > 1 && (
            <div
              className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-1.5 dark:border-[#262a34] dark:bg-[#1b1e24]"
              role="tablist"
              aria-label="Book sections"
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
                {isBangla ? 'সব অংশ' : 'All'}
              </button>
              {sections.map((sec) => (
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
          )}

          {filteredSections.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-8 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
              {isBangla
                ? `"${searchQuery}" অনুযায়ী কোনো অংশ পাওয়া যায়নি।`
                : `No book sections match "${searchQuery}".`}
            </div>
          ) : (
            filteredSections.map((section) => (
              <article
                key={section.id}
                className="overflow-hidden rounded-2xl border border-slate-300/90 bg-white shadow-xs dark:border-[#262a34] dark:bg-[#1b1e24]"
              >
                {/* Book Page Running Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-600 dark:border-[#262a34] dark:bg-[#151820] dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-[#0099FF] dark:text-[#38BDF8]" />
                    <span>{section.sourceBook}</span>
                  </span>
                  <span>
                    {isLogarithm
                      ? 'লগারিদম (Logarithm)'
                      : isBangla
                        ? 'সূচক (Exponent)'
                        : 'Exponent'}
                  </span>
                </div>

                {/* Page Body */}
                <div className="space-y-5 px-4 py-5 sm:px-7 sm:py-6">
                  {section.blocks.map((block, bIdx) => (
                    <MathBookBlockRenderer key={bIdx} block={block} />
                  ))}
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
