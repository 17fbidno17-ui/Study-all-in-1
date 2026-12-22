import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Binary,
  BookOpen,
  BookOpenCheck,
  BookText,
  Brain,
  Calculator,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Eye,
  FileText,
  Gamepad2,
  Landmark,
  Layers,
  ListOrdered,
  Moon,
  Play,
  Search,
  Sun,
  Trophy,
  Users,
} from 'lucide-react';
import { getTopicConceptSummary } from '../data/coreConceptGroups';
import { buildModelTestSchedule, readModelTestStore } from '../data/modelTests';
import { P2A_SUBJECTS, P2A_TOTAL_CONCEPTS, P2A_TOTAL_QUESTIONS } from '../data/p2aSuggestions';
import {
  ALL_QUIZ_MODULES,
  BANK_MATH_MODULES,
  BANGLA_BEKORON_MODULES,
  ENGLISH_GRAMMAR_MODULES,
  MATH_MODULES,
  MENTAL_ABILITY_MODULES,
  QuizId,
  QuizModuleMeta,
  QuizProgressStats,
} from '../data/quizzes';
import { BanglaBook2012Viewer } from './BanglaBook2012Viewer';
import { DeveloperView, ThemeMode, UiMode } from './DeveloperView';
import { GerundLectureViewer } from './GerundLectureViewer';
import { MathLectureViewer } from './MathLectureViewer';
import { McqStudyViewer } from './McqStudyViewer';
import { ModelTestSection } from './ModelTestSection';
import { NativeQuizViewer } from './NativeQuizViewer';
import { NounLectureViewer } from './NounLectureViewer';
import { P2ASuggestionSection } from './P2ASuggestionSection';
import { ProgressRing } from './ProgressRing';
import { ProgressView } from './ProgressView';
import { QuizViewer } from './QuizViewer';
import { SandhiLectureViewer } from './SandhiLectureViewer';
import { StudioActionTarget, StudioCommandPalette } from './StudioCommandPalette';
import { StudioActiveViewer, StudioSubject } from './StudioWorkspace';
import { TopicCoreRulesViewer } from './TopicCoreRulesViewer';

export type PS5Screen = 'hub' | 'exam' | 'p2a' | 'progress' | 'developer';
export type PS5SubjectId = StudioSubject | 'exam' | 'p2a';

interface PS5SubjectCircleItem {
  id: PS5SubjectId;
  badge: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  metaLabel: string;
  accentFrom: string;
  accentTo: string;
  spotlightColor: string;
  icon: React.ComponentType<{ className?: string }>;
  modules: QuizModuleMeta[];
}

interface PS5ModuleTileItem {
  id: QuizId;
  subject: StudioSubject;
  badge: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  accentFrom: string;
  accentTo: string;
  spotlightColor: string;
  icon: React.ComponentType<{ className?: string }>;
  moduleMeta: QuizModuleMeta;
}

interface PS5WorkspaceProps {
  activeScreen: PS5Screen;
  onChangeScreen: (screen: PS5Screen) => void;
  selectedSubject: StudioSubject | null;
  onSelectSubject: (subject: StudioSubject | null) => void;
  activeViewer: StudioActiveViewer;
  onOpenViewer: (viewer: StudioActiveViewer) => void;
  p2aSubjectId: string | null;
  onSelectP2ASubject: (id: string | null) => void;
  selectedModelTestNumber: number | null;
  onSelectModelTestNumber: (testNumber: number | null) => void;
  statsByQuiz: Record<QuizId, QuizProgressStats>;
  onSyncStats: () => void;
  onJumpToQuiz: (id: QuizId) => void;
  onQuickJump: (target: StudioActionTarget) => void;
  themeMode: ThemeMode;
  onChangeTheme: (mode: ThemeMode) => void;
  uiMode: UiMode;
  onChangeUiMode: (mode: UiMode) => void;
  isDarkActive: boolean;
  totalAnswered: number;
  totalQuestions: number;
}

export const PS5Workspace: React.FC<PS5WorkspaceProps> = ({
  activeScreen,
  onChangeScreen,
  selectedSubject,
  onSelectSubject,
  activeViewer,
  onOpenViewer,
  p2aSubjectId,
  onSelectP2ASubject,
  selectedModelTestNumber,
  onSelectModelTestNumber,
  statsByQuiz,
  onSyncStats,
  onJumpToQuiz,
  onQuickJump,
  themeMode,
  onChangeTheme,
  uiMode,
  onChangeUiMode,
  isDarkActive,
  totalAnswered,
  totalQuestions,
}) => {
  const [focusedSubjectId, setFocusedSubjectId] = useState<PS5SubjectId>('english');
  const [focusedModuleId, setFocusedModuleId] = useState<QuizId>('preposition');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [clockText, setClockText] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );

  const subjectButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const moduleButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const updateClock = () => {
      setClockText(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 20000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const modelTestSummary = useMemo(() => {
    const store = readModelTestStore();
    const sched = buildModelTestSchedule(store);
    return {
      totalTests: sched.entries.length,
      unansweredPool: sched.unallocatedPoolCount,
      completed: sched.completedCount,
    };
  }, [activeScreen, selectedModelTestNumber, totalAnswered]);

  const subjectCircles = useMemo<PS5SubjectCircleItem[]>(
    () => [
      {
        id: 'english',
        badge: 'SUBJECT 01 · GRAMMAR & LITERATURE',
        shortLabel: 'English',
        title: 'English Studies',
        subtitle:
          'Preposition, Sentence Transformation, and Gerund & Participle with Core Rules, MCQ Study & interactive batches.',
        metaLabel: `${ENGLISH_GRAMMAR_MODULES.length} Modules · ${ENGLISH_GRAMMAR_MODULES.reduce(
          (s, m) => s + m.totalQuestions,
          0
        )} Qs`,
        accentFrom: '#0057d9',
        accentTo: '#00b4ff',
        spotlightColor: 'rgba(0, 140, 255, 0.28)',
        icon: BookOpenCheck,
        modules: ENGLISH_GRAMMAR_MODULES,
      },
      {
        id: 'bangla',
        badge: 'SUBJECT 02 · বাংলা ব্যাকরণ ও সাহিত্য',
        shortLabel: 'Bangla',
        title: 'Bangla (বাংলা)',
        subtitle:
          'সন্ধি পূর্ণাঙ্গ লেকচার, নবম-দশম বোর্ড বই (২০১২), ১২ মূল সূত্র ও ২১৬টি প্রশ্নোত্তর কুইজ।',
        metaLabel: `${BANGLA_BEKORON_MODULES.length} Topic · ${BANGLA_BEKORON_MODULES[0].totalQuestions} Qs`,
        accentFrom: '#be123c',
        accentTo: '#f59e0b',
        spotlightColor: 'rgba(244, 63, 94, 0.25)',
        icon: BookOpen,
        modules: BANGLA_BEKORON_MODULES,
      },
      {
        id: 'math',
        badge: 'SUBJECT 03 · GENERAL & BANK MATH',
        shortLabel: 'Math',
        title: 'Mathematics & Bank Math',
        subtitle:
          'সূচকের ১৫টি মৌলিক সূত্র, লগারিদম (Logarithm), Bank Math working tools এবং ধাপে ধাপে সমাধান।',
        metaLabel: `${MATH_MODULES.length + BANK_MATH_MODULES.length} Modules · ${[
          ...MATH_MODULES,
          ...BANK_MATH_MODULES,
        ].reduce((s, m) => s + m.totalQuestions, 0)} Qs`,
        accentFrom: '#4338ca',
        accentTo: '#0ea5e9',
        spotlightColor: 'rgba(99, 102, 241, 0.28)',
        icon: Calculator,
        modules: [...MATH_MODULES, ...BANK_MATH_MODULES],
      },
      {
        id: 'mental',
        badge: 'SUBJECT 04 · REASONING LAB',
        shortLabel: 'Mental',
        title: 'Mental Ability',
        subtitle:
          'Coding & Decoding ciphers and Blood Relation family-tree deductions with pattern breakdowns.',
        metaLabel: `${MENTAL_ABILITY_MODULES.length} Chapters · ${MENTAL_ABILITY_MODULES.reduce(
          (s, m) => s + m.totalQuestions,
          0
        )} Qs`,
        accentFrom: '#6d28d9',
        accentTo: '#ec4899',
        spotlightColor: 'rgba(168, 85, 247, 0.26)',
        icon: Brain,
        modules: MENTAL_ABILITY_MODULES,
      },
      {
        id: 'exam',
        badge: 'FULL SYLLABUS · 100 MARKS',
        shortLabel: 'Model Test',
        title: '100 Marks Model Tests',
        subtitle:
          'Numbered Model Test 1, 2, 3... drawing shuffled MCQs from every subject & chapter without repeating answered questions.',
        metaLabel: `${modelTestSummary.totalTests} Tests · ${modelTestSummary.unansweredPool} Pool Qs`,
        accentFrom: '#ea580c',
        accentTo: '#f59e0b',
        spotlightColor: 'rgba(249, 115, 22, 0.28)',
        icon: ClipboardCheck,
        modules: [],
      },
      {
        id: 'p2a',
        badge: '35TH–50TH BCS · 200 MARKS',
        shortLabel: 'P2A',
        title: 'P2A Last Minute Suggestion',
        subtitle: `${P2A_SUBJECTS.length} BCS subjects, ${P2A_TOTAL_CONCEPTS} high-yield core concepts & ${P2A_TOTAL_QUESTIONS} analyzed questions.`,
        metaLabel: `${P2A_SUBJECTS.length} Subjects · ${P2A_TOTAL_QUESTIONS} Qs`,
        accentFrom: '#b45309',
        accentTo: '#f59e0b',
        spotlightColor: 'rgba(245, 158, 11, 0.25)',
        icon: ListOrdered,
        modules: [],
      },
    ],
    [modelTestSummary]
  );

  const allModuleTiles = useMemo<PS5ModuleTileItem[]>(
    () =>
      ALL_QUIZ_MODULES.map((m) => {
        if (m.id === 'preposition') {
          return {
            id: m.id,
            subject: 'english',
            badge: 'ENGLISH GRAMMAR',
            shortLabel: 'Preposition',
            title: m.title,
            subtitle: m.subtitle,
            accentFrom: '#0057d9',
            accentTo: '#00b4ff',
            spotlightColor: 'rgba(0, 140, 255, 0.28)',
            icon: BookOpenCheck,
            moduleMeta: m,
          };
        }
        if (m.id === 'sentence') {
          return {
            id: m.id,
            subject: 'english',
            badge: 'ENGLISH GRAMMAR',
            shortLabel: 'Sentences',
            title: m.title,
            subtitle: m.subtitle,
            accentFrom: '#2563eb',
            accentTo: '#38bdf8',
            spotlightColor: 'rgba(56, 189, 248, 0.26)',
            icon: FileText,
            moduleMeta: m,
          };
        }
        if (m.id === 'gerund-participle') {
          return {
            id: m.id,
            subject: 'english',
            badge: 'ENGLISH GRAMMAR',
            shortLabel: 'Gerund & Participle',
            title: m.title,
            subtitle: m.subtitle,
            accentFrom: '#0284c7',
            accentTo: '#06b6d4',
            spotlightColor: 'rgba(6, 182, 212, 0.28)',
            icon: Layers,
            moduleMeta: m,
          };
        }
        if (m.id === 'noun-determiner-article-number') {
          return {
            id: m.id,
            subject: 'english',
            badge: 'ENGLISH GRAMMAR',
            shortLabel: 'Noun & Det.',
            title: m.title,
            subtitle: m.subtitle,
            accentFrom: '#0369a1',
            accentTo: '#0ea5e9',
            spotlightColor: 'rgba(14, 165, 233, 0.28)',
            icon: BookText,
            moduleMeta: m,
          };
        }
        if (m.id === 'sandhi') {
          return {
            id: m.id,
            subject: 'bangla',
            badge: 'বাংলা ব্যাকরণ · বোর্ড বই',
            shortLabel: 'সন্ধি (Sandhi)',
            title: m.title,
            subtitle: m.subtitle,
            accentFrom: '#be123c',
            accentTo: '#f59e0b',
            spotlightColor: 'rgba(244, 63, 94, 0.25)',
            icon: BookOpen,
            moduleMeta: m,
          };
        }
        if (m.id === 'math-exponent') {
          return {
            id: m.id,
            subject: 'math',
            badge: 'MATHEMATICS · সূচক',
            shortLabel: 'সূচক (Math)',
            title: m.title,
            subtitle: m.subtitle,
            accentFrom: '#4338ca',
            accentTo: '#0ea5e9',
            spotlightColor: 'rgba(99, 102, 241, 0.28)',
            icon: Calculator,
            moduleMeta: m,
          };
        }
        if (m.id === 'bank-math-exponent') {
          return {
            id: m.id,
            subject: 'math',
            badge: 'BANK MATH · WORKING TOOLS',
            shortLabel: 'Bank Math',
            title: m.title,
            subtitle: m.subtitle,
            accentFrom: '#0f766e',
            accentTo: '#14b8a6',
            spotlightColor: 'rgba(20, 184, 166, 0.26)',
            icon: Landmark,
            moduleMeta: m,
          };
        }
        if (m.id === 'math-logarithm') {
          return {
            id: m.id,
            subject: 'math',
            badge: 'MATHEMATICS · লগারিদম',
            shortLabel: 'লগারিদম (Log)',
            title: m.title,
            subtitle: m.subtitle,
            accentFrom: '#6366f1',
            accentTo: '#06b6d4',
            spotlightColor: 'rgba(6, 182, 212, 0.28)',
            icon: Calculator,
            moduleMeta: m,
          };
        }
        if (m.id === 'mental-coding') {
          return {
            id: m.id,
            subject: 'mental',
            badge: 'MENTAL ABILITY · CIPHER',
            shortLabel: 'Coding & Decoding',
            title: m.title,
            subtitle: m.subtitle,
            accentFrom: '#6d28d9',
            accentTo: '#ec4899',
            spotlightColor: 'rgba(168, 85, 247, 0.26)',
            icon: Binary,
            moduleMeta: m,
          };
        }
        return {
          id: m.id,
          subject: 'mental',
          badge: 'MENTAL ABILITY · TREE',
          shortLabel: 'Blood Relation',
          title: m.title,
          subtitle: m.subtitle,
          accentFrom: '#7e22ce',
          accentTo: '#3b82f6',
          spotlightColor: 'rgba(147, 51, 234, 0.25)',
          icon: Users,
          moduleMeta: m,
        };
      }),
    []
  );

  const subjectModules = useMemo(
    () =>
      selectedSubject
        ? allModuleTiles.filter((t) => t.subject === selectedSubject)
        : [],
    [allModuleTiles, selectedSubject]
  );

  const focusedSubject = useMemo(
    () =>
      subjectCircles.find((s) => s.id === focusedSubjectId) ?? subjectCircles[0],
    [focusedSubjectId, subjectCircles]
  );

  const focusedModule = useMemo(
    () =>
      subjectModules.find((m) => m.id === focusedModuleId) ??
      subjectModules[0] ??
      allModuleTiles[0],
    [allModuleTiles, focusedModuleId, subjectModules]
  );

  useEffect(() => {
    if (
      selectedSubject &&
      subjectModules.length > 0 &&
      !subjectModules.some((m) => m.id === focusedModuleId)
    ) {
      setFocusedModuleId(subjectModules[0].id);
    }
  }, [focusedModuleId, selectedSubject, subjectModules]);

  useEffect(() => {
    if (activeScreen !== 'hub' || selectedSubject !== null) return;
    const btn = subjectButtonRefs.current[focusedSubject.id];
    if (btn) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeScreen, focusedSubject.id, selectedSubject]);

  useEffect(() => {
    if (activeScreen !== 'hub' || selectedSubject === null) return;
    const btn = moduleButtonRefs.current[focusedModule.id];
    if (btn) {
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeScreen, focusedModule.id, selectedSubject]);

  const enterSubject = (subId: PS5SubjectId) => {
    if (subId === 'exam') {
      onSelectModelTestNumber(null);
      onChangeScreen('exam');
      return;
    }
    if (subId === 'p2a') {
      onSelectP2ASubject(null);
      onChangeScreen('p2a');
      return;
    }
    onSelectSubject(subId);
  };

  useEffect(() => {
    if (activeScreen !== 'hub' || activeViewer !== null || paletteOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedSubject === null) {
        const idx = subjectCircles.findIndex((s) => s.id === focusedSubject.id);
        if (e.key === 'ArrowRight' && idx >= 0 && idx < subjectCircles.length - 1) {
          e.preventDefault();
          setFocusedSubjectId(subjectCircles[idx + 1].id);
        } else if (e.key === 'ArrowLeft' && idx > 0) {
          e.preventDefault();
          setFocusedSubjectId(subjectCircles[idx - 1].id);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          enterSubject(focusedSubject.id);
        }
      } else {
        const idx = subjectModules.findIndex((m) => m.id === focusedModule.id);
        if (e.key === 'ArrowRight' && idx >= 0 && idx < subjectModules.length - 1) {
          e.preventDefault();
          setFocusedModuleId(subjectModules[idx + 1].id);
        } else if (e.key === 'ArrowLeft' && idx > 0) {
          e.preventDefault();
          setFocusedModuleId(subjectModules[idx - 1].id);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const overallPercent =
    totalQuestions > 0 ? Math.round((totalAnswered / totalQuestions) * 100) : 0;

  // Full-page deep viewers (identical functionality across all UIs)
  if (activeViewer) {
    if (activeViewer.kind === 'book-2012') {
      return (
        <BanglaBook2012Viewer
          onBack={() => {
            onSyncStats();
            onOpenViewer(null);
          }}
          isDarkActive={isDarkActive}
          onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
        />
      );
    }

    if (activeViewer.kind === 'lecture') {
      if (activeViewer.quizId === 'gerund-participle') {
        return (
          <GerundLectureViewer
            onBack={() => onOpenViewer(null)}
            onOpenStudy={() => onOpenViewer({ kind: 'study', quizId: 'gerund-participle' })}
            onStartQuiz={() => {
              onSyncStats();
              onOpenViewer({ kind: 'quiz', quizId: 'gerund-participle' });
            }}
            isDarkActive={isDarkActive}
            onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
          />
        );
      }
      if (activeViewer.quizId === 'noun-determiner-article-number') {
        return (
          <NounLectureViewer
            onBack={() => onOpenViewer(null)}
            onOpenStudy={() =>
              onOpenViewer({ kind: 'study', quizId: 'noun-determiner-article-number' })
            }
            onStartQuiz={() => {
              onSyncStats();
              onOpenViewer({ kind: 'quiz', quizId: 'noun-determiner-article-number' });
            }}
            isDarkActive={isDarkActive}
            onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
          />
        );
      }
      if (activeViewer.quizId === 'sandhi') {
        return (
          <SandhiLectureViewer
            onBack={() => onOpenViewer(null)}
            onStartQuiz={() => {
              onSyncStats();
              onOpenViewer({ kind: 'quiz', quizId: 'sandhi' });
            }}
            isDarkActive={isDarkActive}
            onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
          />
        );
      }
      return (
        <MathLectureViewer
          variant={
            activeViewer.quizId === 'math-exponent'
              ? 'math'
              : activeViewer.quizId === 'math-logarithm'
                ? 'logarithm'
                : 'bank-math'
          }
          onBack={() => onOpenViewer(null)}
          onStartQuiz={() => {
            onSyncStats();
            onOpenViewer({ kind: 'quiz', quizId: activeViewer.quizId });
          }}
          isDarkActive={isDarkActive}
          onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
        />
      );
    }

    const mod = ALL_QUIZ_MODULES.find((m) => m.id === activeViewer.quizId)!;

    if (activeViewer.kind === 'study') {
      return (
        <McqStudyViewer
          topic={mod.id}
          title={mod.title}
          subtitle={`${mod.source} · ${mod.totalQuestions} MCQs`}
          onBack={() => {
            onSyncStats();
            onOpenViewer(null);
          }}
          onStartQuiz={() => {
            onSyncStats();
            onOpenViewer({ kind: 'quiz', quizId: mod.id });
          }}
          isDarkActive={isDarkActive}
          onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
        />
      );
    }

    if (activeViewer.kind === 'core') {
      const modeLabel =
        mod.subject === 'math'
          ? 'Core Formulas'
          : mod.subject === 'mental-ability'
            ? 'Core Patterns'
            : mod.subject === 'bangla'
              ? 'মূল সূত্র'
              : 'Core Rules';
      return (
        <TopicCoreRulesViewer
          topic={mod.id}
          title={mod.title}
          subtitle={`${mod.source} · ${mod.totalQuestions} Qs → ${modeLabel}`}
          modeLabel={modeLabel}
          onBack={() => {
            onSyncStats();
            onOpenViewer(null);
          }}
          onStartQuiz={() => {
            onSyncStats();
            onOpenViewer({ kind: 'quiz', quizId: mod.id });
          }}
          onSyncStats={onSyncStats}
          isDarkActive={isDarkActive}
          onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
        />
      );
    }

    if (mod.id === 'preposition' || mod.id === 'sentence' || mod.id === 'sandhi') {
      return (
        <QuizViewer
          activeModule={mod}
          onBack={() => {
            onSyncStats();
            onOpenViewer(null);
          }}
          onSyncStats={onSyncStats}
          isDarkActive={isDarkActive}
          onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
        />
      );
    }

    return (
      <NativeQuizViewer
        activeModule={mod}
        topic={mod.id}
        onBack={() => {
          onSyncStats();
          onOpenViewer(null);
        }}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
      />
    );
  }

  const isInsideDeep =
    (activeScreen === 'p2a' && p2aSubjectId !== null) ||
    (activeScreen === 'exam' && selectedModelTestNumber !== null);
  const activeSpotlight =
    activeScreen !== 'hub'
      ? 'rgba(0, 128, 255, 0.22)'
      : selectedSubject === null
        ? focusedSubject.spotlightColor
        : focusedModule.spotlightColor;

  const focusedModuleIdx = subjectModules.findIndex((m) => m.id === focusedModule.id);
  const focusedSubjectIdx = subjectCircles.findIndex((s) => s.id === focusedSubject.id);

  const focusedModMeta = focusedModule.moduleMeta;
  const focusedModStats = statsByQuiz[focusedModMeta.id];
  const focusedModCoreCount = getTopicConceptSummary(focusedModMeta.id).totalConcepts;
  const focusedModHasLecture =
    focusedModMeta.id === 'gerund-participle' ||
    focusedModMeta.id === 'noun-determiner-article-number' ||
    focusedModMeta.id === 'sandhi' ||
    focusedModMeta.id === 'math-exponent' ||
    focusedModMeta.id === 'bank-math-exponent' ||
    focusedModMeta.id === 'math-logarithm';

  const focusedSubTotalQ = focusedSubject.modules.reduce((s, m) => s + m.totalQuestions, 0);
  const focusedSubAnswered = focusedSubject.modules.reduce(
    (s, m) => s + statsByQuiz[m.id].answered,
    0
  );
  const focusedSubCorrect = focusedSubject.modules.reduce(
    (s, m) => s + statsByQuiz[m.id].correct,
    0
  );
  const focusedSubPercent =
    focusedSubTotalQ > 0 ? Math.round((focusedSubAnswered / focusedSubTotalQ) * 100) : 0;
  const focusedSubAccuracy =
    focusedSubAnswered > 0 ? Math.round((focusedSubCorrect / focusedSubAnswered) * 100) : 0;

  return (
    <div className="relative flex min-h-dvh w-full flex-col overflow-x-hidden bg-[#ecf1f8] pt-safe px-safe text-slate-900 dark:bg-[#050811] dark:text-slate-100">
      {/* Dynamic Ambient Spotlight & PlayStation Bokeh Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden transition-all duration-500"
      >
        <div
          className="absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full blur-[110px] transition-colors duration-500"
          style={{ background: activeSpotlight }}
        />
        <div
          className="absolute bottom-[-18%] left-[-8%] h-[420px] w-[420px] rounded-full blur-[120px]"
          style={{
            background: isDarkActive
              ? 'rgba(0, 112, 209, 0.16)'
              : 'rgba(56, 189, 248, 0.22)',
          }}
        />
        <svg
          className="ps5-float-symbol absolute right-[12%] top-[22%] h-16 w-16 text-[#0070d1]/10 dark:text-white/[0.04]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <polygon points="12 3 21 19 3 19" />
        </svg>
        <svg
          className="ps5-float-symbol absolute left-[8%] bottom-[26%] h-14 w-14 text-[#0070d1]/10 dark:text-white/[0.04]"
          style={{ animationDelay: '2.5s' }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="12" cy="12" r="9" />
        </svg>
      </div>

      {/* Minimal PS5 Top Corner Bar */}
      {!isInsideDeep && (
        <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 pt-4 pb-2 sm:px-8">
          {/* Left Zone: Brand on Root OR Clean Back Pill inside a Subject / Screen */}
          <div className="flex min-w-0 items-center gap-3">
            {activeScreen !== 'hub' ? (
              <button
                type="button"
                onClick={() => onChangeScreen('hub')}
                className="ps5-glass inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 text-xs font-bold text-[#0070d1] transition-transform hover:scale-105 dark:text-[#38BDF8] whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span>Subjects</span>
              </button>
            ) : selectedSubject !== null ? (
              <button
                type="button"
                onClick={() => onSelectSubject(null)}
                className="ps5-glass inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 text-xs font-bold text-[#0070d1] transition-transform hover:scale-105 dark:text-[#38BDF8] whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span>All Subjects</span>
              </button>
            ) : (
              <div className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0">
                Study All in 1
              </div>
            )}
          </div>

          {/* Right Zone: Minimal Circular Icon Controls + Clock */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Quick search"
              title="Quick Jump (Ctrl+K)"
              className="ps5-glass flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-transform hover:scale-105 dark:text-slate-200"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                onChangeScreen(activeScreen === 'progress' ? 'hub' : 'progress')
              }
              aria-label="Trophies & Progress"
              title="View Trophies & Progress"
              className={`inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-bold tabular-nums transition-transform hover:scale-105 whitespace-nowrap shrink-0 ${
                activeScreen === 'progress'
                  ? 'bg-[#0070d1] text-white dark:bg-[#00a2ff]'
                  : 'ps5-glass text-slate-800 dark:text-slate-100'
              }`}
            >
              <Trophy
                className={`h-3.5 w-3.5 ${
                  activeScreen === 'progress' ? 'text-white' : 'text-amber-500'
                }`}
              />
              <span>{overallPercent}%</span>
            </button>

            <button
              type="button"
              onClick={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
              aria-label="Toggle Light/Dark theme"
              className="ps5-glass flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-transform hover:scale-105 dark:text-slate-200"
            >
              {isDarkActive ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-[#0070d1]" />
              )}
            </button>

            <span className="hidden lg:inline-block pl-1 text-sm font-semibold tabular-nums text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0">
              {clockText}
            </span>
          </div>
        </header>
      )}

      {/* Main PS5 Console Stage */}
      <main className={`relative z-10 flex flex-1 flex-col ${isInsideDeep ? '' : 'pb-20'}`}>
        {activeScreen === 'exam' ? (
          <ModelTestSection
            selectedTestNumber={selectedModelTestNumber}
            onSelectTestNumber={onSelectModelTestNumber}
            onSyncStats={onSyncStats}
            isDarkActive={isDarkActive}
            onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
          />
        ) : activeScreen === 'p2a' ? (
          <P2ASuggestionSection
            selectedSubjectId={p2aSubjectId}
            onSelectSubject={onSelectP2ASubject}
            isDarkActive={isDarkActive}
            onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
          />
        ) : activeScreen === 'progress' ? (
          <ProgressView statsByQuiz={statsByQuiz} onJumpToQuiz={onJumpToQuiz} />
        ) : activeScreen === 'developer' ? (
          <DeveloperView
            themeMode={themeMode}
            onChangeTheme={onChangeTheme}
            uiMode={uiMode}
            onChangeUiMode={onChangeUiMode}
            totalAnswered={totalAnswered}
            totalQuestions={totalQuestions}
          />
        ) : selectedSubject === null ? (
          /* FIRST PAGE: ONLY Specific Subject Circles (PS5 Circle Carousel + Hero Spotlight) */
          <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center gap-6 px-4 py-4 sm:gap-9 sm:px-8">
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
                SELECT SUBJECT · {subjectCircles.length} SUBJECTS
              </div>

              <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    if (focusedSubjectIdx > 0) {
                      setFocusedSubjectId(subjectCircles[focusedSubjectIdx - 1].id);
                    }
                  }}
                  disabled={focusedSubjectIdx <= 0}
                  aria-label="Previous subject"
                  className="ps5-glass flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition-opacity disabled:opacity-35 dark:text-slate-200"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (focusedSubjectIdx < subjectCircles.length - 1) {
                      setFocusedSubjectId(subjectCircles[focusedSubjectIdx + 1].id);
                    }
                  }}
                  disabled={focusedSubjectIdx >= subjectCircles.length - 1}
                  aria-label="Next subject"
                  className="ps5-glass flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition-opacity disabled:opacity-35 dark:text-slate-200"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* PS5 Horizontal Sliding Subject Circles Row */}
            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto px-6 py-4 sm:-mx-2 sm:gap-8 sm:px-4">
              {subjectCircles.map((sub) => {
                const Icon = sub.icon;
                const isFocused = sub.id === focusedSubject.id;
                const subTotal = sub.modules.reduce((s, m) => s + m.totalQuestions, 0);
                const subAns = sub.modules.reduce(
                  (s, m) => s + statsByQuiz[m.id].answered,
                  0
                );
                const pct = subTotal > 0 ? Math.round((subAns / subTotal) * 100) : null;

                return (
                  <div
                    key={sub.id}
                    className="flex shrink-0 snap-center flex-col items-center gap-2.5"
                  >
                    <button
                      ref={(el) => {
                        subjectButtonRefs.current[sub.id] = el;
                      }}
                      type="button"
                      onClick={() => {
                        if (isFocused) {
                          enterSubject(sub.id);
                        } else {
                          setFocusedSubjectId(sub.id);
                        }
                      }}
                      aria-label={`Select ${sub.shortLabel}`}
                      className={`group relative flex h-[102px] w-[102px] items-center justify-center rounded-full text-white transition-all duration-200 sm:h-[122px] sm:w-[122px] ${
                        isFocused
                          ? 'ps5-tile-active scale-105'
                          : 'opacity-80 hover:opacity-100 hover:scale-[1.03]'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${sub.accentFrom}, ${sub.accentTo})`,
                      }}
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-xs sm:h-14 sm:w-14">
                        <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                      </span>
                    </button>

                    <div className="text-center">
                      <div
                        className={`text-xs font-bold sm:text-sm ${
                          isFocused
                            ? 'text-slate-950 dark:text-white'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {sub.shortLabel}
                      </div>
                      <div className="text-[11px] font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                        {pct !== null
                          ? `${pct}%`
                          : sub.id === 'exam'
                            ? `${modelTestSummary.totalTests} tests`
                            : `${P2A_SUBJECTS.length} sub`}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Dynamic PS5 Subject Spotlight */}
            <div
              key={focusedSubject.id}
              className="ps5-hero-enter grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-8">
                <div className="text-xs font-bold tracking-wider text-[#0070d1] dark:text-[#38BDF8]">
                  {focusedSubject.badge}
                </div>
                <h1 className="font-display mt-1.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white [text-wrap:balance]">
                  {focusedSubject.title}
                </h1>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {focusedSubject.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => enterSubject(focusedSubject.id)}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-slate-950 px-7 py-2.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98] dark:bg-white dark:text-slate-950 whitespace-nowrap shrink-0"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>Open {focusedSubject.shortLabel}</span>
                  </button>
                  <span className="ps5-glass inline-flex min-h-[40px] items-center rounded-full px-4 text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                    {focusedSubject.metaLabel}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4">
                {focusedSubject.id === 'exam' ? (
                  <div className="ps5-glass flex items-center gap-4 rounded-3xl p-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-600 dark:text-orange-400">
                      <ClipboardCheck className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold tracking-wider text-slate-500 dark:text-slate-400">
                        FULL SYLLABUS SERIES
                      </div>
                      <div className="mt-0.5 text-xl font-bold tabular-nums text-slate-950 dark:text-white">
                        {modelTestSummary.totalTests} Model Tests
                      </div>
                      <div className="mt-1 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                        {modelTestSummary.unansweredPool} unanswered Qs · {modelTestSummary.completed} done
                      </div>
                    </div>
                  </div>
                ) : focusedSubject.id === 'p2a' ? (
                  <div className="ps5-glass flex items-center gap-4 rounded-3xl p-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                      <Trophy className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold tracking-wider text-slate-500 dark:text-slate-400">
                        EXAM BLUEPRINT
                      </div>
                      <div className="mt-0.5 text-xl font-bold tabular-nums text-slate-950 dark:text-white">
                        {P2A_SUBJECTS.length} Subjects · 200 Marks
                      </div>
                      <div className="mt-1 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                        {P2A_TOTAL_CONCEPTS} core concepts · {P2A_TOTAL_QUESTIONS} MCQs
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="ps5-glass flex items-center gap-4 rounded-3xl p-5">
                    <ProgressRing percent={focusedSubPercent} size={64} strokeWidth={5} />
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-bold tracking-wider text-slate-500 dark:text-slate-400">
                        SUBJECT PROGRESS
                      </div>
                      <div className="mt-0.5 text-xl font-bold tabular-nums text-slate-950 dark:text-white">
                        {focusedSubAnswered} / {focusedSubTotalQ} Qs
                      </div>
                      <div className="mt-1 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                        {focusedSubAccuracy}% accuracy · {focusedSubject.modules.length}{' '}
                        {focusedSubject.modules.length === 1 ? 'topic' : 'topics'}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* INSIDE AN ENTERED SUBJECT: Keeps exact same PS5 module carousel + hero stage */
          <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-5 px-4 pt-2 sm:gap-7 sm:px-8 sm:pt-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
                {focusedModule.badge} · {subjectModules.length}{' '}
                {subjectModules.length === 1 ? 'MODULE' : 'MODULES'}
              </div>

              {subjectModules.length > 1 && (
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      if (focusedModuleIdx > 0) {
                        setFocusedModuleId(subjectModules[focusedModuleIdx - 1].id);
                      }
                    }}
                    disabled={focusedModuleIdx <= 0}
                    aria-label="Previous module"
                    className="ps5-glass flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition-opacity disabled:opacity-35 dark:text-slate-200"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (focusedModuleIdx < subjectModules.length - 1) {
                        setFocusedModuleId(subjectModules[focusedModuleIdx + 1].id);
                      }
                    }}
                    disabled={focusedModuleIdx >= subjectModules.length - 1}
                    aria-label="Next module"
                    className="ps5-glass flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition-opacity disabled:opacity-35 dark:text-slate-200"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* PS5 Horizontal Sliding Module Tile Row */}
            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory items-center gap-4 overflow-x-auto px-4 py-4 sm:-mx-2 sm:px-2">
              {subjectModules.map((tile, idx) => {
                const Icon = tile.icon;
                const isFocused = tile.id === focusedModule.id;
                const st = statsByQuiz[tile.moduleMeta.id];
                const pct = st.completion;

                return (
                  <button
                    key={tile.id}
                    ref={(el) => {
                      moduleButtonRefs.current[tile.id] = el;
                    }}
                    type="button"
                    onClick={() => setFocusedModuleId(tile.id)}
                    className={`group relative flex h-[116px] w-[144px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-2xl p-3.5 text-left text-white transition-all duration-200 sm:h-[128px] sm:w-[168px] ${
                      isFocused
                        ? 'ps5-tile-active scale-[1.05]'
                        : 'opacity-80 hover:opacity-100 hover:scale-[1.02]'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${tile.accentFrom}, ${tile.accentTo})`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 backdrop-blur-xs">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-[11px] font-bold tabular-nums text-white/80">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div>
                      <div className="truncate text-xs font-bold sm:text-sm">
                        {tile.shortLabel}
                      </div>
                      <div className="mt-0.5 flex items-center justify-between text-[10px] font-medium text-white/85 tabular-nums">
                        <span>{tile.moduleMeta.totalQuestions} Qs</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/25">
                        <div
                          className="h-full rounded-full bg-white transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic PS5 Hero Spotlight Stage */}
            <div
              key={focusedModule.id}
              className="ps5-hero-enter mt-2 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-8">
                <div className="text-xs font-bold tracking-wider text-[#0070d1] dark:text-[#38BDF8]">
                  {focusedModule.badge}
                </div>
                <h1 className="font-display mt-1.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white [text-wrap:balance]">
                  {focusedModule.title}
                </h1>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {focusedModule.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onSyncStats();
                      onOpenViewer({ kind: 'quiz', quizId: focusedModMeta.id });
                    }}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-slate-950 px-6 py-2.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98] dark:bg-white dark:text-slate-950 whitespace-nowrap shrink-0"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>
                      {focusedModStats.hasActiveBatch
                        ? `Resume (${focusedModStats.activeBatchPos}/${focusedModStats.activeBatchTotal})`
                        : 'Play Quiz'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenViewer({ kind: 'study', quizId: focusedModMeta.id })
                    }
                    className="ps5-glass inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-slate-800 transition-transform hover:scale-[1.03] dark:text-white whitespace-nowrap shrink-0"
                  >
                    <Eye className="h-4 w-4" />
                    <span>MCQ Study</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenViewer({ kind: 'core', quizId: focusedModMeta.id })
                    }
                    className="ps5-glass inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-slate-800 transition-transform hover:scale-[1.03] dark:text-white whitespace-nowrap shrink-0"
                  >
                    <Layers className="h-4 w-4" />
                    <span>Core ({focusedModCoreCount})</span>
                  </button>

                  {focusedModHasLecture && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenViewer({
                          kind: 'lecture',
                          quizId: focusedModMeta.id as
                            | 'gerund-participle'
                            | 'noun-determiner-article-number'
                            | 'sandhi'
                            | 'math-exponent'
                            | 'bank-math-exponent'
                            | 'math-logarithm',
                        })
                      }
                      className="ps5-glass inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-slate-800 transition-transform hover:scale-[1.03] dark:text-white whitespace-nowrap shrink-0"
                    >
                      <BookText className="h-4 w-4" />
                      <span>
                        {focusedModMeta.id === 'gerund-participle' ||
                        focusedModMeta.id === 'noun-determiner-article-number'
                          ? 'Rules & Notes'
                          : 'Lecture'}
                      </span>
                    </button>
                  )}

                  {focusedModMeta.id === 'sandhi' && (
                    <button
                      type="button"
                      onClick={() => onOpenViewer({ kind: 'book-2012' })}
                      className="ps5-glass inline-flex min-h-[46px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-slate-800 transition-transform hover:scale-[1.03] dark:text-white whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>Book 2012</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="ps5-glass flex items-center gap-4 rounded-3xl p-5">
                  <ProgressRing
                    percent={focusedModStats.completion}
                    size={64}
                    strokeWidth={5}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold tracking-wider text-slate-500 dark:text-slate-400">
                      MODULE TROPHIES
                    </div>
                    <div className="mt-0.5 text-xl font-bold tabular-nums text-slate-950 dark:text-white">
                      {focusedModStats.answered} / {focusedModMeta.totalQuestions} Qs
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                      <span>{focusedModStats.accuracy}% accuracy</span>
                      <span aria-hidden="true">·</span>
                      <span>{focusedModStats.remaining} left</span>
                      {focusedModStats.hardCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-amber-600 dark:text-amber-400 font-semibold">
                            {focusedModStats.hardCount} hard
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Corner Floating Circular Developer / UI Switcher Button */}
      {!isInsideDeep && (
        <button
          type="button"
          onClick={() =>
            onChangeScreen(activeScreen === 'developer' ? 'hub' : 'developer')
          }
          aria-label="Developer & UI Switcher"
          title="Developer Options & Switch UI"
          className={`fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full shadow-xl transition-transform hover:scale-110 active:scale-95 pb-safe ${
            activeScreen === 'developer'
              ? 'bg-[#0070d1] text-white ring-2 ring-white/80 dark:bg-[#00a2ff]'
              : 'ps5-glass text-slate-800 dark:text-white'
          }`}
        >
          <Gamepad2 className="h-5 w-5" />
        </button>
      )}

      <StudioCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onExecute={onQuickJump}
      />
    </div>
  );
};
