import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Eye,
  Moon,
  PlayCircle,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  NOUN_LECTURE_SECTIONS,
  type NounLectureSection,
} from '../data/nounDeterminerArticleNumberLecture';
import type { SolutionBlock } from '../data/mcqBank';
import { BookSolutionRenderer } from './BookSolutionRenderer';
import { tryAutoFullscreen } from './QuizViewer';

interface NounLectureViewerProps {
  onBack: () => void;
  onOpenStudy: () => void;
  onStartQuiz: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

function blockMatches(block: SolutionBlock, q: string): boolean {
  if (block.type === 'heading' || block.type === 'text') {
    return block.text.toLowerCase().includes(q);
  }
  if (block.type === 'bullets') {
    return block.items.some((item) => item.toLowerCase().includes(q));
  }
  if (block.type === 'note') {
    return (
      Boolean(block.title && block.title.toLowerCase().includes(q)) ||
      block.text.toLowerCase().includes(q)
    );
  }
  if (block.type === 'table') {
    return block.rows.some((row) =>
      row.some((cell) => cell.text.toLowerCase().includes(q))
    );
  }
  return false;
}

export const NounLectureViewer: React.FC<NounLectureViewerProps> = ({
  onBack,
  onOpenStudy,
  onStartQuiz,
  isDarkActive = false,
  onToggleTheme,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<'all' | NounLectureSection['id']>('all');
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
    if (Math.abs(dy) > Math.abs(dx) * 1.15 && Math.abs(dy) > 12) {
      g.active = false;
      setSwipeState(null);
      return;
    }
    const inward = g.edge === 'left' ? dx : -dx;
    if (inward > 8) {
      const progress = Math.min(100, Math.round((inward / 96) * 100));
      g.progress = progress;
      setSwipeState({ edge: g.edge, progress });
    } else {
      g.progress = 0;
      setSwipeState(null);
    }
  };

  const onTouchEnd = () => {
    const g = gestureRef.current;
    if (g.active && g.progress >= 65) {
      g.active = false;
      setSwipeState(null);
      handleBack();
      return;
    }
    g.active = false;
    g.progress = 0;
    setSwipeState(null);
  };

  const visibleSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NOUN_LECTURE_SECTIONS.filter((sec) => {
      if (activeSectionId !== 'all' && sec.id !== activeSectionId) return false;
      if (!q) return true;
      return (
        sec.title.toLowerCase().includes(q) ||
        sec.subtitle.toLowerCase().includes(q) ||
        sec.blocks.some((b) => blockMatches(b, q))
      );
    });
  }, [activeSectionId, searchQuery]);

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      className="flex min-h-dvh w-full flex-col bg-[#f5f6fa] text-slate-900 dark:bg-[#111318] dark:text-slate-100"
    >
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md pt-safe dark:border-[#262a34] dark:bg-[#1b1e24]/95">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#f5f6fa] px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-200/70 dark:bg-[#262a34] dark:text-slate-100 dark:hover:bg-[#313644] shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                Noun, Determiner, Article &amp; Number — Lecture
              </div>
              <div className="hidden truncate text-[11px] text-slate-500 sm:block dark:text-slate-400">
                MASTER · English Magic · Preceptors&apos; Digest
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenStudy}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-[#2d323e] dark:bg-[#262a34] dark:text-slate-200 dark:hover:bg-[#313644]"
            >
              <Eye className="h-3.5 w-3.5 text-[#0099FF] dark:text-[#38BDF8]" />
              <span className="hidden sm:inline">MCQ Study</span>
            </button>
            <button
              type="button"
              onClick={onStartQuiz}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#0099FF] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0077CC]"
            >
              <PlayCircle className="h-3.5 w-3.5" />
              <span>Quiz</span>
            </button>
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label="Toggle theme"
                className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-[#f5f6fa] text-slate-700 transition-colors hover:bg-slate-200/70 dark:bg-[#262a34] dark:text-slate-200 dark:hover:bg-[#313644]"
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

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 px-4 py-5 sm:px-6">
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0077CC] dark:text-[#38BDF8]">
                <BookOpen className="h-4 w-4" />
                <span>Combined Rules &amp; Charts (No Duplicates)</span>
              </div>
              <h1 className="mt-1 text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100">
                Noun, Determiner, Article &amp; Number
              </h1>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                MASTER, English Magic ও Preceptors&apos; Digest থেকে সব প্রকারভেদ, PAD সূত্র, Countable/Uncountable, Determiner, Article ও Number নিয়ম একত্রে।
              </p>
            </div>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search rule (e.g. Collective, PAD, uncountable, a few, a little, oasis, criteria...)"
              aria-label="Search lecture notes"
              className="min-h-[42px] w-full rounded-xl border border-slate-200/80 bg-[#f5f6fa] pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0099FF] focus:outline-none dark:border-[#262a34] dark:bg-[#111318] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#38BDF8]"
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

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveSectionId('all')}
              className={`min-h-[34px] rounded-xl px-3 py-1 text-xs font-semibold transition-colors ${
                activeSectionId === 'all'
                  ? 'bg-[#0099FF] text-white'
                  : 'bg-[#f5f6fa] text-slate-600 hover:bg-slate-200/70 dark:bg-[#262a34] dark:text-slate-300 dark:hover:bg-[#313644]'
              }`}
            >
              All ({NOUN_LECTURE_SECTIONS.length})
            </button>
            {NOUN_LECTURE_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSectionId(sec.id)}
                className={`min-h-[34px] rounded-xl px-3 py-1 text-xs font-semibold transition-colors ${
                  activeSectionId === sec.id
                    ? 'bg-[#0099FF] text-white'
                    : 'bg-[#f5f6fa] text-slate-600 hover:bg-slate-200/70 dark:bg-[#262a34] dark:text-slate-300 dark:hover:bg-[#313644]'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>
        </div>

        {visibleSections.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-10 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
            No rules match &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          <div className="flex flex-col gap-4 pb-8">
            {visibleSections.map((sec, idx) => (
              <article
                key={sec.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 dark:border-[#262a34] dark:bg-[#1b1e24]"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-[#262a34]">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#0077CC] dark:text-[#38BDF8]">
                      Section {idx + 1} · {sec.label}
                    </div>
                    <h2 className="mt-0.5 text-base font-bold text-slate-900 sm:text-lg dark:text-slate-100">
                      {sec.title}
                    </h2>
                  </div>
                  <span className="rounded-lg bg-[#f5f6fa] px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-[#262a34] dark:text-slate-300">
                    {sec.subtitle}
                  </span>
                </div>

                <BookSolutionRenderer blocks={sec.blocks} />
              </article>
            ))}
          </div>
        )}
      </div>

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
