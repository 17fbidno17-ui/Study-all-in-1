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
  GERUND_LECTURE_SECTIONS,
  type GerundLectureSection,
} from '../data/gerundLecture';
import type { SolutionBlock } from '../data/mcqBank';
import { BookSolutionRenderer } from './BookSolutionRenderer';
import { tryAutoFullscreen } from './QuizViewer';

interface GerundLectureViewerProps {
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

export const GerundLectureViewer: React.FC<GerundLectureViewerProps> = ({
  onBack,
  onOpenStudy,
  onStartQuiz,
  isDarkActive = false,
  onToggleTheme,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<'all' | GerundLectureSection['id']>('all');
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
    return GERUND_LECTURE_SECTIONS.filter((sec) => {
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
            Gerund and Participle · Rules &amp; Notes
          </div>
          <div className="text-[11px] text-slate-500 truncate dark:text-slate-400">
            MASTER (pp. 78–86) &amp; English Magic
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
            onClick={onOpenStudy}
            className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200/80 bg-[#f5f6fa] px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0099FF] hover:text-[#0099FF] dark:border-[#262a34] dark:bg-[#111318] dark:text-slate-200 whitespace-nowrap shrink-0"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>MCQ Study</span>
          </button>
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

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-6">
        <div className="mx-auto w-full max-w-4xl space-y-4">
          {/* Search & Section Filter Pills */}
          <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-[#262a34] dark:bg-[#1b1e24]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rules, comparison table, verbal noun, preposition..."
                aria-label="Search Gerund and Participle notes"
                className="min-h-[44px] w-full rounded-xl border border-slate-200/80 bg-[#f5f6fa] pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0099FF] focus:outline-none dark:border-[#262a34] dark:bg-[#111318] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#38BDF8]"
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

            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              <button
                type="button"
                onClick={() => setActiveSectionId('all')}
                className={`min-h-[34px] shrink-0 rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeSectionId === 'all'
                    ? 'bg-[#0099FF] text-white'
                    : 'bg-[#f5f6fa] text-slate-600 hover:text-slate-900 dark:bg-[#111318] dark:text-slate-300'
                }`}
              >
                All ({GERUND_LECTURE_SECTIONS.length})
              </button>
              {GERUND_LECTURE_SECTIONS.map((sec) => {
                const active = activeSectionId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveSectionId(sec.id)}
                    className={`min-h-[34px] shrink-0 rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#0099FF] text-white'
                        : 'bg-[#f5f6fa] text-slate-600 hover:text-slate-900 dark:bg-[#111318] dark:text-slate-300'
                    }`}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredSections.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-10 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
              No lecture notes match &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            filteredSections.map((sec) => (
              <article
                key={sec.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-[#262a34] dark:bg-[#1b1e24]"
              >
                <div className="mb-3 border-b border-slate-100 pb-3 dark:border-[#262a34]">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <BookOpen className="h-3.5 w-3.5 text-[#0099FF] dark:text-[#38BDF8]" />
                    <span>{sec.subtitle}</span>
                  </div>
                  <h2 className="mt-1 text-base font-bold text-slate-900 sm:text-lg dark:text-slate-100">
                    {sec.title}
                  </h2>
                </div>
                <div className="font-bangla-book">
                  <BookSolutionRenderer blocks={sec.blocks} />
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
