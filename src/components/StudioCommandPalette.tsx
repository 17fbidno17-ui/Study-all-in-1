import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BookText,
  CheckSquare,
  ClipboardCheck,
  Eye,
  Layers,
  ListOrdered,
  Search,
  X,
} from 'lucide-react';
import {
  ALL_QUIZ_MODULES,
  QuizId,
} from '../data/quizzes';
import { P2A_SUBJECTS } from '../data/p2aSuggestions';
import { getTopicConceptSummary } from '../data/coreConceptGroups';

export type StudioActionTarget =
  | { kind: 'quiz-study'; quizId: QuizId }
  | { kind: 'quiz-core'; quizId: QuizId }
  | { kind: 'quiz-start'; quizId: QuizId }
  | {
      kind: 'lecture';
      quizId:
        | 'gerund-participle'
        | 'noun-determiner-article-number'
        | 'sandhi'
        | 'math-exponent'
        | 'bank-math-exponent'
        | 'math-logarithm';
    }
  | { kind: 'book-2012' }
  | { kind: 'p2a-subject'; subjectId: string }
  | { kind: 'model-exam' };

interface PaletteEntry {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  keywords: string;
  icon: 'study' | 'core' | 'quiz' | 'lecture' | 'book' | 'p2a' | 'exam';
  target: StudioActionTarget;
}

interface StudioCommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onExecute: (target: StudioActionTarget) => void;
}

export const StudioCommandPalette: React.FC<StudioCommandPaletteProps> = ({
  open,
  onClose,
  onExecute,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      const t = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const allEntries = useMemo<PaletteEntry[]>(() => {
    const items: PaletteEntry[] = [
      {
        id: 'model-test-100',
        group: 'Model Test Series',
        title: '100 Marks Model Tests — Model Test 1, 2, 3...',
        subtitle: 'Full-syllabus shuffled exams · Unanswered questions only (no repeat)',
        keywords: 'model test exam 100 marks mock full syllabus shuffled non repeating',
        icon: 'exam',
        target: { kind: 'model-exam' },
      },
    ];

    for (const mod of ALL_QUIZ_MODULES) {
      const topicSummary = getTopicConceptSummary(mod.id);
      const groupLabel =
        mod.subject === 'english'
          ? 'English Grammar'
          : mod.subject === 'bangla'
            ? 'Bangla Bekoron'
            : mod.subject === 'math'
              ? mod.subSection === 'bank-math'
                ? 'Bank Math'
                : 'Math'
              : 'Mental Ability';

      if (
        mod.id === 'gerund-participle' ||
        mod.id === 'noun-determiner-article-number' ||
        mod.id === 'sandhi' ||
        mod.id === 'math-exponent' ||
        mod.id === 'bank-math-exponent' ||
        mod.id === 'math-logarithm'
      ) {
        items.push({
          id: `${mod.id}-lecture`,
          group: groupLabel,
          title: `${mod.title} — Lecture & Rules`,
          subtitle: mod.source,
          keywords: `${mod.title} ${mod.subtitle} lecture rules notes ${groupLabel}`,
          icon: 'lecture',
          target: { kind: 'lecture', quizId: mod.id },
        });
      }

      if (mod.id === 'sandhi') {
        items.push({
          id: 'sandhi-book-2012',
          group: groupLabel,
          title: 'সন্ধি — Board Book 2012 (নবম-দশম শ্রেণি)',
          subtitle: 'NCTB Class 9-10 (2012) · পৃষ্ঠা ২৩–৩৩',
          keywords: 'bangla book 2012 sandhi বোর্ড বই সন্ধি অনুশীলনী',
          icon: 'book',
          target: { kind: 'book-2012' },
        });
      }

      items.push({
        id: `${mod.id}-study`,
        group: groupLabel,
        title: `${mod.title} — MCQ Study (${mod.totalQuestions} Qs)`,
        subtitle: `Reveal answers & exam tags · ${mod.source}`,
        keywords: `${mod.title} ${mod.shortTitle} mcq study ${groupLabel}`,
        icon: 'study',
        target: { kind: 'quiz-study', quizId: mod.id },
      });

      items.push({
        id: `${mod.id}-core`,
        group: groupLabel,
        title: `${mod.title} — Core Rules (${topicSummary.totalConcepts})`,
        subtitle: `${mod.totalQuestions} Qs reduced to ${topicSummary.totalConcepts} core patterns`,
        keywords: `${mod.title} core rules formulas patterns ${groupLabel}`,
        icon: 'core',
        target: { kind: 'quiz-core', quizId: mod.id },
      });

      items.push({
        id: `${mod.id}-quiz`,
        group: groupLabel,
        title: `${mod.title} — Start Quiz (${mod.totalQuestions} Qs)`,
        subtitle: `Interactive batch quiz · ${mod.source}`,
        keywords: `${mod.title} quiz test practice ${groupLabel}`,
        icon: 'quiz',
        target: { kind: 'quiz-start', quizId: mod.id },
      });
    }

    for (const sub of P2A_SUBJECTS) {
      items.push({
        id: `p2a-${sub.id}`,
        group: 'P2A Last Minute',
        title: `${sub.banglaTitle} (${sub.title})`,
        subtitle: `${sub.marksInfo} · ${sub.concepts.length} concepts · ${sub.totalQuestions} Qs`,
        keywords: `p2a suggestion ${sub.banglaTitle} ${sub.title} ${sub.marksInfo}`,
        icon: 'p2a',
        target: { kind: 'p2a-subject', subjectId: sub.id },
      });
    }

    return items;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 14);
    return allEntries
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.subtitle.toLowerCase().includes(q) ||
          e.group.toLowerCase().includes(q) ||
          e.keywords.toLowerCase().includes(q)
      )
      .slice(0, 20);
  }, [allEntries, query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        onExecute(filtered[activeIndex].target);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, onClose, onExecute, open]);

  if (!open) return null;

  const renderIcon = (kind: PaletteEntry['icon']) => {
    switch (kind) {
      case 'lecture':
        return <BookText className="h-4 w-4" />;
      case 'book':
        return <BookOpen className="h-4 w-4" />;
      case 'study':
        return <Eye className="h-4 w-4" />;
      case 'core':
        return <Layers className="h-4 w-4" />;
      case 'quiz':
        return <CheckSquare className="h-4 w-4" />;
      case 'p2a':
        return <ListOrdered className="h-4 w-4" />;
      case 'exam':
        return <ClipboardCheck className="h-4 w-4" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-12 backdrop-blur-xs sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Studio Quick Jump"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-[#1e2623] bg-[#fffefb] shadow-2xl dark:border-[#2e3d49] dark:bg-[#12181d]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#d8d3c8] px-4 py-3 dark:border-[#24303a]">
          <Search className="h-4 w-4 shrink-0 text-[#047857] dark:text-[#34d399]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to any topic, Core Rules, Lecture, Book 2012, Quiz, or P2A subject..."
            className="min-h-[36px] w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#1e272f] dark:hover:text-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#e8e3d9] dark:divide-[#1f2932]">
          {filtered.length === 0 ? (
            <div className="px-5 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching study modules for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((entry, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onExecute(entry.target);
                    onClose();
                  }}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#047857]/10 dark:bg-[#10b981]/15'
                      : 'hover:bg-[#f3f1eb] dark:hover:bg-[#182026]'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      entry.icon === 'quiz'
                        ? 'bg-[#047857] text-white dark:bg-[#059669]'
                        : 'bg-[#ebe7dd] text-[#1e2623] dark:bg-[#1d262e] dark:text-[#34d399]'
                    }`}
                  >
                    {renderIcon(entry.icon)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[11px] font-studio-mono text-[#047857] dark:text-[#34d399]">
                      <span>{entry.group}</span>
                    </div>
                    <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                      {entry.title}
                    </div>
                    <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {entry.subtitle}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#d8d3c8] bg-[#f8f6f0] px-4 py-2 text-[11px] font-studio-mono text-slate-500 dark:border-[#24303a] dark:bg-[#0e1317] dark:text-slate-400">
          <span>↑↓ Navigate · ↵ Open</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
};
