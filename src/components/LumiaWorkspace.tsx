import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Binary,
  BookOpen,
  BookOpenCheck,
  BookText,
  Brain,
  Calculator,
  CheckSquare,
  ChevronRight,
  ClipboardCheck,
  Eye,
  FileText,
  Home,
  Landmark,
  Layers,
  ListOrdered,
  Moon,
  Play,
  Search,
  SlidersHorizontal,
  Sun,
  Users,
} from 'lucide-react';
import lumiaBanglaArt from '../assets/images/lumia_bangla_1797797116315.jpg';
import lumiaBook2012Art from '../assets/images/lumia_book2012_1797797933580.jpg';
import lumiaEnglishArt from '../assets/images/lumia_english_1797797117740.jpg';
import lumiaMathArt from '../assets/images/lumia_math_1797797117122.jpg';
import lumiaMentalArt from '../assets/images/lumia_mental_1797797115760.jpg';
import lumiaP2aArt from '../assets/images/lumia_p2a_1797797116068.jpg';
import lumiaProgressArt from '../assets/images/lumia_progress_1797797118201.jpg';
import lumiaSearchArt from '../assets/images/lumia_search_1797797931537.jpg';
import lumiaSettingsArt from '../assets/images/lumia_settings_1797797934923.jpg';
import lumiaThemeArt from '../assets/images/lumia_theme_1797797932712.jpg';
import { BANGLA_BOOK_2012_METADATA, BANGLA_BOOK_2012_SANDHI } from '../data/banglaBook2012';
import { getTopicConceptSummary } from '../data/coreConceptGroups';
import { buildModelTestSchedule, readModelTestStore } from '../data/modelTests';
import {
  P2A_SUBJECTS,
  P2A_TOTAL_CONCEPTS,
  P2A_TOTAL_QUESTIONS,
} from '../data/p2aSuggestions';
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
import { ProgressView } from './ProgressView';
import { QuizViewer } from './QuizViewer';
import { SandhiLectureViewer } from './SandhiLectureViewer';
import { StudioActionTarget, StudioCommandPalette } from './StudioCommandPalette';
import { StudioActiveViewer, StudioFolderPath, StudioSubject } from './StudioWorkspace';
import { TopicCoreRulesViewer } from './TopicCoreRulesViewer';

export type LumiaScreen =
  | 'home'
  | 'english'
  | 'bangla'
  | 'math'
  | 'mental'
  | 'exam'
  | 'p2a'
  | 'progress'
  | 'developer';

interface LumiaWorkspaceProps {
  activeScreen: LumiaScreen;
  onChangeScreen: (screen: LumiaScreen) => void;
  folderBySubject: Record<StudioSubject, StudioFolderPath>;
  onChangeFolder: (subject: StudioSubject, next: StudioFolderPath) => void;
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

interface LumiaListItem {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
  progressPercent?: number;
  onClick: () => void;
}

function sumProgress(mods: QuizModuleMeta[], statsByQuiz: Record<QuizId, QuizProgressStats>) {
  const total = mods.reduce((s, m) => s + m.totalQuestions, 0);
  const answered = mods.reduce((s, m) => s + statsByQuiz[m.id].answered, 0);
  const correct = mods.reduce((s, m) => s + statsByQuiz[m.id].correct, 0);
  return {
    total,
    answered,
    remaining: Math.max(0, total - answered),
    completion: total > 0 ? Math.round((answered / total) * 100) : 0,
    accuracy: answered > 0 ? Math.round((correct / answered) * 100) : 0,
  };
}

const TILE_COLORS = {
  english: '#1ba1e2', // Lumia Cyan
  bangla: '#d80073', // Magenta
  math: '#0050ef', // Cobalt
  continue: '#fa6800', // Mango
  mental: '#6a00ff', // Violet
  p2a: '#00aba9', // Teal
  progress: '#60a917', // Lime
  developer: '#647687', // Steel
  search: '#a20025', // Crimson
  theme: '#008a00', // Emerald
  study: '#008299', // Deep Teal
  core: '#825a2c', // Brown
  lecture: '#aa00ff', // Orchid
} as const;

export const LumiaWorkspace: React.FC<LumiaWorkspaceProps> = ({
  activeScreen,
  onChangeScreen,
  folderBySubject,
  onChangeFolder,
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
  const [paletteOpen, setPaletteOpen] = useState(false);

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

  const overallPercent =
    totalQuestions > 0 ? Math.round((totalAnswered / totalQuestions) * 100) : 0;

  const englishStats = useMemo(
    () => sumProgress(ENGLISH_GRAMMAR_MODULES, statsByQuiz),
    [statsByQuiz]
  );
  const banglaStats = useMemo(
    () => sumProgress(BANGLA_BEKORON_MODULES, statsByQuiz),
    [statsByQuiz]
  );
  const mathStats = useMemo(
    () => sumProgress([...MATH_MODULES, ...BANK_MATH_MODULES], statsByQuiz),
    [statsByQuiz]
  );
  const mentalStats = useMemo(
    () => sumProgress(MENTAL_ABILITY_MODULES, statsByQuiz),
    [statsByQuiz]
  );
  const modelTestSummary = useMemo(() => {
    const store = readModelTestStore();
    const sched = buildModelTestSchedule(store);
    return {
      totalTests: sched.entries.length,
      unansweredPool: sched.unallocatedPoolCount,
      completed: sched.completedCount,
    };
  }, [activeScreen, selectedModelTestNumber, totalAnswered]);

  const subjectContent = useMemo<{
    accent: string;
    heading: string;
    subtitle: string;
    breadcrumbs: Array<{ label: string; onClick?: () => void }>;
    onBack?: () => void;
    items: LumiaListItem[];
    topicBanner?: { mod: QuizModuleMeta; stats: QuizProgressStats };
    emptyState?: { title: string; body: string };
  } | null>(() => {
    if (
      activeScreen !== 'english' &&
      activeScreen !== 'bangla' &&
      activeScreen !== 'math' &&
      activeScreen !== 'mental'
    ) {
      return null;
    }

    const folderPath = folderBySubject[activeScreen];

    const buildTopicActions = (
      mod: QuizModuleMeta,
      accent: string,
      includeBook2012 = false
    ): LumiaListItem[] => {
      const s = statsByQuiz[mod.id];
      const coreLabel =
        mod.subject === 'math'
          ? 'core formulas'
          : mod.subject === 'mental-ability'
            ? 'core patterns'
            : mod.subject === 'bangla'
              ? 'মূল সূত্র'
              : 'core rules';
      const coreSummary = getTopicConceptSummary(mod.id);
      const list: LumiaListItem[] = [
        {
          id: `${mod.id}-quiz`,
          title: s.hasActiveBatch ? 'resume quiz' : 'start quiz',
          subtitle: s.hasActiveBatch
            ? `active batch ${s.activeBatchPos}/${s.activeBatchTotal} · ${s.remaining} left`
            : `${s.answered}/${mod.totalQuestions} answered · ${s.accuracy}% accuracy`,
          meta: `${s.completion}%`,
          color: accent,
          icon: Play,
          progressPercent: s.completion,
          onClick: () => {
            onSyncStats();
            onOpenViewer({ kind: 'quiz', quizId: mod.id });
          },
        },
        {
          id: `${mod.id}-study`,
          title: 'study mode',
          subtitle: 'browse all mcqs with answers & explanations',
          meta: `${mod.totalQuestions} qs`,
          color: TILE_COLORS.study,
          icon: Eye,
          onClick: () => {
            onSyncStats();
            onOpenViewer({ kind: 'study', quizId: mod.id });
          },
        },
        {
          id: `${mod.id}-core`,
          title: coreLabel,
          subtitle: `${coreSummary.totalConcepts} high-yield rules & definitions`,
          meta: 'rules',
          color: TILE_COLORS.core,
          icon: Layers,
          onClick: () => {
            onSyncStats();
            onOpenViewer({ kind: 'core', quizId: mod.id });
          },
        },
      ];

      if (
        mod.id === 'gerund-participle' ||
        mod.id === 'noun-determiner-article-number' ||
        mod.id === 'sandhi' ||
        mod.id === 'math-exponent' ||
        mod.id === 'bank-math-exponent' ||
        mod.id === 'math-logarithm'
      ) {
        const lectureQuizId = mod.id;
        list.unshift({
          id: `${mod.id}-lecture`,
          title: 'lecture sheet',
          subtitle:
            mod.id === 'gerund-participle'
              ? 'gerund vs participle structured guide'
              : mod.id === 'noun-determiner-article-number'
                ? 'noun, determiner, article & number guide'
                : mod.id === 'sandhi'
                  ? 'স্বর, ব্যঞ্জন ও বিসর্গ সন্ধি'
                  : mod.id === 'math-logarithm'
                    ? 'লগারিদমের সূত্র ও সমাধান'
                    : mod.id === 'bank-math-exponent'
                      ? 'index laws, k-method & bibm patterns'
                      : 'সূচকের নিয়মাবলি ও কৌশল',
          meta: 'guide',
          color: TILE_COLORS.lecture,
          icon: FileText,
          onClick: () => {
            onSyncStats();
            onOpenViewer({ kind: 'lecture', quizId: lectureQuizId });
          },
        });
      }

      if (includeBook2012) {
        list.push({
          id: 'book-2012',
          title: '2012 board book',
          subtitle: `${BANGLA_BOOK_2012_METADATA.partTitle} · ${BANGLA_BOOK_2012_METADATA.classAndYear}`,
          meta: BANGLA_BOOK_2012_SANDHI.pageRange,
          color: TILE_COLORS.bangla,
          icon: BookText,
          onClick: () => {
            onSyncStats();
            onOpenViewer({ kind: 'book-2012' });
          },
        });
      }

      return list;
    };

    if (activeScreen === 'english') {
      if (!folderPath.part) {
        return {
          accent: TILE_COLORS.english,
          heading: 'english',
          subtitle: `grammar, literature & practice · ${englishStats.total} questions`,
          breadcrumbs: [{ label: 'start', onClick: () => onChangeScreen('home') }, { label: 'english' }],
          onBack: () => onChangeScreen('home'),
          items: [
            {
              id: 'grammar',
              title: 'grammar',
              subtitle: 'preposition, sentence, gerund & noun/det/art/num',
              meta: `${englishStats.completion}%`,
              color: TILE_COLORS.english,
              icon: BookOpenCheck,
              progressPercent: englishStats.completion,
              onClick: () => onChangeFolder('english', { part: 'grammar', topic: null }),
            },
            {
              id: 'literature',
              title: 'literature',
              subtitle: 'literary terms & notable works (coming soon)',
              meta: '0 qs',
              color: TILE_COLORS.developer,
              icon: BookText,
              onClick: () => onChangeFolder('english', { part: 'literature', topic: null }),
            },
          ],
        };
      }

      if (folderPath.part === 'literature') {
        return {
          accent: TILE_COLORS.english,
          heading: 'literature',
          subtitle: 'english literature archive',
          breadcrumbs: [
            { label: 'start', onClick: () => onChangeScreen('home') },
            { label: 'english', onClick: () => onChangeFolder('english', { part: null, topic: null }) },
            { label: 'literature' },
          ],
          onBack: () => onChangeFolder('english', { part: null, topic: null }),
          items: [],
          emptyState: {
            title: 'nothing pinned here yet',
            body: 'english literature modules will appear here as soon as they are added.',
          },
        };
      }

      if (!folderPath.topic) {
        return {
          accent: TILE_COLORS.english,
          heading: 'grammar',
          subtitle: `${ENGLISH_GRAMMAR_MODULES.length} chapters · ${englishStats.total} questions`,
          breadcrumbs: [
            { label: 'start', onClick: () => onChangeScreen('home') },
            { label: 'english', onClick: () => onChangeFolder('english', { part: null, topic: null }) },
            { label: 'grammar' },
          ],
          onBack: () => onChangeFolder('english', { part: null, topic: null }),
          items: ENGLISH_GRAMMAR_MODULES.map((mod) => {
            const s = statsByQuiz[mod.id];
            return {
              id: mod.id,
              title: mod.title.toLowerCase(),
              subtitle: `${mod.source} · ${s.answered}/${mod.totalQuestions} done`,
              meta: `${s.completion}%`,
              color: TILE_COLORS.english,
              icon:
                mod.id === 'gerund-participle' || mod.id === 'noun-determiner-article-number'
                  ? FileText
                  : CheckSquare,
              progressPercent: s.completion,
              onClick: () => onChangeFolder('english', { part: 'grammar', topic: mod.id }),
            };
          }),
        };
      }

      const mod = ENGLISH_GRAMMAR_MODULES.find((m) => m.id === folderPath.topic);
      if (mod) {
        return {
          accent: TILE_COLORS.english,
          heading: mod.shortTitle.toLowerCase(),
          subtitle: `${mod.title} · ${mod.source}`,
          breadcrumbs: [
            { label: 'start', onClick: () => onChangeScreen('home') },
            { label: 'english', onClick: () => onChangeFolder('english', { part: null, topic: null }) },
            { label: 'grammar', onClick: () => onChangeFolder('english', { part: 'grammar', topic: null }) },
            { label: mod.shortTitle.toLowerCase() },
          ],
          onBack: () => onChangeFolder('english', { part: 'grammar', topic: null }),
          topicBanner: { mod, stats: statsByQuiz[mod.id] },
          items: buildTopicActions(mod, TILE_COLORS.english),
        };
      }
    }

    if (activeScreen === 'bangla') {
      if (!folderPath.part) {
        return {
          accent: TILE_COLORS.bangla,
          heading: 'bangla',
          subtitle: `বাংলা ব্যাকরণ ও সাহিত্য · ${banglaStats.total} questions`,
          breadcrumbs: [{ label: 'start', onClick: () => onChangeScreen('home') }, { label: 'bangla' }],
          onBack: () => onChangeScreen('home'),
          items: [
            {
              id: 'bekoron',
              title: 'ব্যাকরণ (bekoron)',
              subtitle: 'সন্ধি, লেকচার ও ২০১২ বোর্ড বই',
              meta: `${banglaStats.completion}%`,
              color: TILE_COLORS.bangla,
              icon: BookOpen,
              progressPercent: banglaStats.completion,
              onClick: () => onChangeFolder('bangla', { part: 'bekoron', topic: null }),
            },
            {
              id: 'sahitto',
              title: 'সাহিত্য (sahitto)',
              subtitle: 'বাংলা সাহিত্য অংশ (শীঘ্রই আসছে)',
              meta: '0 qs',
              color: TILE_COLORS.developer,
              icon: BookText,
              onClick: () => onChangeFolder('bangla', { part: 'sahitto', topic: null }),
            },
          ],
        };
      }

      if (folderPath.part === 'sahitto') {
        return {
          accent: TILE_COLORS.bangla,
          heading: 'সাহিত্য',
          subtitle: 'বাংলা সাহিত্য আর্কাইভ',
          breadcrumbs: [
            { label: 'start', onClick: () => onChangeScreen('home') },
            { label: 'bangla', onClick: () => onChangeFolder('bangla', { part: null, topic: null }) },
            { label: 'সাহিত্য' },
          ],
          onBack: () => onChangeFolder('bangla', { part: null, topic: null }),
          items: [],
          emptyState: {
            title: 'nothing pinned here yet',
            body: 'সাহিত্য বিষয়ের অধ্যায়গুলো শীঘ্রই যুক্ত করা হবে।',
          },
        };
      }

      if (!folderPath.topic) {
        return {
          accent: TILE_COLORS.bangla,
          heading: 'ব্যাকরণ',
          subtitle: `সন্ধি ও বোর্ড বই · ${banglaStats.total} questions`,
          breadcrumbs: [
            { label: 'start', onClick: () => onChangeScreen('home') },
            { label: 'bangla', onClick: () => onChangeFolder('bangla', { part: null, topic: null }) },
            { label: 'ব্যাকরণ' },
          ],
          onBack: () => onChangeFolder('bangla', { part: null, topic: null }),
          items: BANGLA_BEKORON_MODULES.map((mod) => {
            const s = statsByQuiz[mod.id];
            return {
              id: mod.id,
              title: mod.title.toLowerCase(),
              subtitle: `${mod.source} · ${s.answered}/${mod.totalQuestions} done`,
              meta: `${s.completion}%`,
              color: TILE_COLORS.bangla,
              icon: BookOpen,
              progressPercent: s.completion,
              onClick: () => onChangeFolder('bangla', { part: 'bekoron', topic: mod.id }),
            };
          }),
        };
      }

      const mod = BANGLA_BEKORON_MODULES.find((m) => m.id === folderPath.topic);
      if (mod) {
        return {
          accent: TILE_COLORS.bangla,
          heading: mod.shortTitle.toLowerCase(),
          subtitle: `${mod.title} · ${mod.source}`,
          breadcrumbs: [
            { label: 'start', onClick: () => onChangeScreen('home') },
            { label: 'bangla', onClick: () => onChangeFolder('bangla', { part: null, topic: null }) },
            { label: 'ব্যাকরণ', onClick: () => onChangeFolder('bangla', { part: 'bekoron', topic: null }) },
            { label: mod.shortTitle.toLowerCase() },
          ],
          onBack: () => onChangeFolder('bangla', { part: 'bekoron', topic: null }),
          topicBanner: { mod, stats: statsByQuiz[mod.id] },
          items: buildTopicActions(mod, TILE_COLORS.bangla, mod.id === 'sandhi'),
        };
      }
    }

    if (activeScreen === 'math') {
      const stdStats = sumProgress(MATH_MODULES, statsByQuiz);
      const bankStats = sumProgress(BANK_MATH_MODULES, statsByQuiz);

      if (!folderPath.part) {
        return {
          accent: TILE_COLORS.math,
          heading: 'math',
          subtitle: `সাধারণ গণিত ও bank math · ${mathStats.total} questions`,
          breadcrumbs: [{ label: 'start', onClick: () => onChangeScreen('home') }, { label: 'math' }],
          onBack: () => onChangeScreen('home'),
          items: [
            {
              id: 'math',
              title: 'math (সাধারণ গণিত)',
              subtitle: 'সূচক (exponent) & লগারিদম (logarithm)',
              meta: `${stdStats.completion}%`,
              color: TILE_COLORS.math,
              icon: Calculator,
              progressPercent: stdStats.completion,
              onClick: () => onChangeFolder('math', { part: 'math', topic: null }),
            },
            {
              id: 'bank-math',
              title: 'bank math',
              subtitle: 'bank job previous exam exponent mcqs',
              meta: `${bankStats.completion}%`,
              color: TILE_COLORS.p2a,
              icon: Landmark,
              progressPercent: bankStats.completion,
              onClick: () => onChangeFolder('math', { part: 'bank-math', topic: null }),
            },
          ],
        };
      }

      const pool = folderPath.part === 'bank-math' ? BANK_MATH_MODULES : MATH_MODULES;
      const partHeading = folderPath.part === 'bank-math' ? 'bank math' : 'সাধারণ গণিত';

      if (!folderPath.topic) {
        return {
          accent: folderPath.part === 'bank-math' ? TILE_COLORS.p2a : TILE_COLORS.math,
          heading: partHeading,
          subtitle: `${pool.length} chapters · ${pool.reduce((s, m) => s + m.totalQuestions, 0)} questions`,
          breadcrumbs: [
            { label: 'start', onClick: () => onChangeScreen('home') },
            { label: 'math', onClick: () => onChangeFolder('math', { part: null, topic: null }) },
            { label: partHeading },
          ],
          onBack: () => onChangeFolder('math', { part: null, topic: null }),
          items: pool.map((mod) => {
            const s = statsByQuiz[mod.id];
            return {
              id: mod.id,
              title: mod.title.toLowerCase(),
              subtitle: `${mod.source} · ${s.answered}/${mod.totalQuestions} done`,
              meta: `${s.completion}%`,
              color: folderPath.part === 'bank-math' ? TILE_COLORS.p2a : TILE_COLORS.math,
              icon: Calculator,
              progressPercent: s.completion,
              onClick: () => onChangeFolder('math', { part: folderPath.part, topic: mod.id }),
            };
          }),
        };
      }

      const mod = pool.find((m) => m.id === folderPath.topic);
      if (mod) {
        const topicAccent = folderPath.part === 'bank-math' ? TILE_COLORS.p2a : TILE_COLORS.math;
        return {
          accent: topicAccent,
          heading: mod.shortTitle.toLowerCase(),
          subtitle: `${mod.title} · ${mod.source}`,
          breadcrumbs: [
            { label: 'start', onClick: () => onChangeScreen('home') },
            { label: 'math', onClick: () => onChangeFolder('math', { part: null, topic: null }) },
            { label: partHeading, onClick: () => onChangeFolder('math', { part: folderPath.part, topic: null }) },
            { label: mod.shortTitle.toLowerCase() },
          ],
          onBack: () => onChangeFolder('math', { part: folderPath.part, topic: null }),
          topicBanner: { mod, stats: statsByQuiz[mod.id] },
          items: buildTopicActions(mod, topicAccent),
        };
      }
    }

    if (activeScreen === 'mental') {
      if (!folderPath.topic) {
        return {
          accent: TILE_COLORS.mental,
          heading: 'mental',
          subtitle: `reasoning & pattern recognition · ${mentalStats.total} questions`,
          breadcrumbs: [{ label: 'start', onClick: () => onChangeScreen('home') }, { label: 'mental' }],
          onBack: () => onChangeScreen('home'),
          items: MENTAL_ABILITY_MODULES.map((mod) => {
            const s = statsByQuiz[mod.id];
            return {
              id: mod.id,
              title: mod.title.toLowerCase(),
              subtitle: `${mod.source} · ${s.answered}/${mod.totalQuestions} done`,
              meta: `${s.completion}%`,
              color: TILE_COLORS.mental,
              icon: mod.id === 'mental-coding' ? Binary : Users,
              progressPercent: s.completion,
              onClick: () => onChangeFolder('mental', { part: mod.id, topic: mod.id }),
            };
          }),
        };
      }

      const mod = MENTAL_ABILITY_MODULES.find((m) => m.id === folderPath.topic);
      if (mod) {
        return {
          accent: TILE_COLORS.mental,
          heading: mod.shortTitle.toLowerCase(),
          subtitle: `${mod.title} · ${mod.source}`,
          breadcrumbs: [
            { label: 'start', onClick: () => onChangeScreen('home') },
            { label: 'mental', onClick: () => onChangeFolder('mental', { part: null, topic: null }) },
            { label: mod.shortTitle.toLowerCase() },
          ],
          onBack: () => onChangeFolder('mental', { part: null, topic: null }),
          topicBanner: { mod, stats: statsByQuiz[mod.id] },
          items: buildTopicActions(mod, TILE_COLORS.mental),
        };
      }
    }

    return null;
  }, [
    activeScreen,
    banglaStats,
    englishStats,
    folderBySubject,
    mathStats,
    mentalStats,
    onChangeFolder,
    onChangeScreen,
    onOpenViewer,
    onSyncStats,
    statsByQuiz,
  ]);

  // Delegate full-screen deep viewers (styled via [data-ui="lumia"] in index.css)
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

    const mod = ALL_QUIZ_MODULES.find((m) => m.id === activeViewer.quizId);
    if (!mod) return null;

    if (activeViewer.kind === 'lecture') {
      if (mod.id === 'gerund-participle') {
        return (
          <GerundLectureViewer
            onBack={() => {
              onSyncStats();
              onOpenViewer(null);
            }}
            onOpenStudy={() => {
              onSyncStats();
              onOpenViewer({ kind: 'study', quizId: 'gerund-participle' });
            }}
            onStartQuiz={() => {
              onSyncStats();
              onOpenViewer({ kind: 'quiz', quizId: 'gerund-participle' });
            }}
            isDarkActive={isDarkActive}
            onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
          />
        );
      }
      if (mod.id === 'noun-determiner-article-number') {
        return (
          <NounLectureViewer
            onBack={() => {
              onSyncStats();
              onOpenViewer(null);
            }}
            onOpenStudy={() => {
              onSyncStats();
              onOpenViewer({ kind: 'study', quizId: 'noun-determiner-article-number' });
            }}
            onStartQuiz={() => {
              onSyncStats();
              onOpenViewer({ kind: 'quiz', quizId: 'noun-determiner-article-number' });
            }}
            isDarkActive={isDarkActive}
            onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
          />
        );
      }
      if (mod.id === 'sandhi') {
        return (
          <SandhiLectureViewer
            onBack={() => {
              onSyncStats();
              onOpenViewer(null);
            }}
            onStartQuiz={() => {
              onSyncStats();
              onOpenViewer({ kind: 'quiz', quizId: 'sandhi' });
            }}
            isDarkActive={isDarkActive}
            onToggleTheme={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
          />
        );
      }
      if (
        mod.id === 'math-exponent' ||
        mod.id === 'math-logarithm' ||
        mod.id === 'bank-math-exponent'
      ) {
        return (
          <MathLectureViewer
            variant={
              mod.id === 'math-exponent'
                ? 'math'
                : mod.id === 'math-logarithm'
                  ? 'logarithm'
                  : 'bank-math'
            }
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
    }

    if (activeViewer.kind === 'study') {
      return (
        <McqStudyViewer
          topic={mod.id}
          title={mod.title}
          subtitle={`${mod.source} · ${mod.totalQuestions} Qs → Study Mode`}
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

  const pivotTabs: { id: LumiaScreen; label: string }[] = [
    { id: 'home', label: 'start' },
    { id: 'english', label: 'english' },
    { id: 'bangla', label: 'bangla' },
    { id: 'math', label: 'math' },
    { id: 'mental', label: 'mental' },
    { id: 'exam', label: 'model test' },
    { id: 'p2a', label: 'p2a' },
    { id: 'progress', label: 'progress' },
    { id: 'developer', label: 'settings' },
  ];

  const handleScreenTap = (next: LumiaScreen) => {
    onSyncStats();
    if (next === 'exam' && activeScreen === 'exam') {
      onSelectModelTestNumber(null);
    } else if (next === 'p2a' && activeScreen === 'p2a') {
      onSelectP2ASubject(null);
    } else if (
      next === activeScreen &&
      (next === 'english' || next === 'bangla' || next === 'math' || next === 'mental')
    ) {
      onChangeFolder(next, { part: null, topic: null });
    }
    onChangeScreen(next);
  };

  const handleAppBarBack = () => {
    onSyncStats();
    if (subjectContent?.onBack) {
      subjectContent.onBack();
    } else if (activeScreen !== 'home') {
      onChangeScreen('home');
    }
  };

  return (
    <div className="flex min-h-dvh w-full flex-col bg-[var(--lumia-bg)] text-[var(--lumia-ink)] pt-safe px-safe">
      {/* Main Panorama Canvas */}
      <div
        className={`mx-auto flex w-full max-w-[1180px] flex-1 flex-col ${
          isInsideDeep ? '' : 'px-4 pt-4 pb-24 sm:px-6 sm:pt-6'
        }`}
      >
        {/* Minimal Metro Status Kicker + Peeking Pivot Bar */}
        {!isInsideDeep && (
          <header className="mb-5 sm:mb-6">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--lumia-muted)]">
              <button
                type="button"
                onClick={() => handleScreenTap('home')}
                className="hover:text-[var(--lumia-ink)] whitespace-nowrap"
              >
                STUDY ALL IN 1
              </button>
              <span className="tabular-nums">
                {totalAnswered} / {totalQuestions} · {overallPercent}%
              </span>
            </div>

            {/* Sweeping Thin Lowercase Panorama Title */}
            {activeScreen === 'home' && (
              <h1 className="lumia-panorama-title mt-1 text-[var(--lumia-ink)]">study</h1>
            )}

            {/* Authentic Windows Phone Peeking Horizontal Pivot Tabs */}
            <nav
              aria-label="Lumia pivot navigation"
              className="no-scrollbar mt-2 flex items-baseline gap-5 overflow-x-auto pb-1"
            >
              {pivotTabs.map((tab) => {
                const active = activeScreen === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleScreenTap(tab.id)}
                    className={`lumia-pivot-tab shrink-0 whitespace-nowrap text-[22px] sm:text-[26px] ${
                      active
                        ? 'text-[var(--lumia-ink)] font-light'
                        : 'text-[var(--lumia-muted)] opacity-60 hover:opacity-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </header>
        )}

        {/* Active Metro Stage */}
        <main className="flex flex-1 flex-col">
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
            <div className="lumia-enter">
              <ProgressView statsByQuiz={statsByQuiz} onJumpToQuiz={onJumpToQuiz} />
            </div>
          ) : activeScreen === 'developer' ? (
            <div className="lumia-enter">
              <DeveloperView
                themeMode={themeMode}
                onChangeTheme={onChangeTheme}
                uiMode={uiMode}
                onChangeUiMode={onChangeUiMode}
                totalAnswered={totalAnswered}
                totalQuestions={totalQuestions}
              />
            </div>
          ) : activeScreen === 'home' ? (
            /* AUTHENTIC WINDOWS PHONE 8.1 ILLUSTRATED LIVE TILE START SCREEN
               Full-bleed custom Metro artwork on every subject/hub tile with 3D flips */
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3 md:grid-cols-8">
              {/* MEDIUM FLIPPING LIVE TILE: English (Lumia Cyan) */}
              <button
                type="button"
                onClick={() => handleScreenTap('english')}
                style={{ animationDelay: '0ms' }}
                className="lumia-flip-scene lumia-stagger group col-span-2 min-h-[168px] text-left text-white sm:min-h-[192px] md:min-h-[214px]"
              >
                <div
                  className="lumia-flip-inner lumia-flip-auto"
                  style={
                    { '--flip-dur': '8.4s', '--flip-delay': '2.4s' } as React.CSSProperties
                  }
                >
                  <div
                    style={{ backgroundColor: TILE_COLORS.english }}
                    className="lumia-flip-face p-3.5"
                  >
                    <img
                      src={lumiaEnglishArt}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#004f7a]/90 via-[#004f7a]/25 to-[#004f7a]/45"
                    />
                    <div className="relative z-10 flex w-full items-start justify-between">
                      <BookOpenCheck className="h-6 w-6 stroke-[2]" />
                      <span className="text-3xl font-extralight leading-none tabular-nums">
                        {englishStats.completion}
                        <span className="text-sm">%</span>
                      </span>
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-lg font-medium leading-tight">english</div>
                      <div className="mt-0.5 text-[11px] text-white/90 tabular-nums">
                        {englishStats.answered}/{englishStats.total} qs
                      </div>
                    </div>
                  </div>
                  <div
                    style={{ backgroundColor: '#0f86c2' }}
                    className="lumia-flip-face lumia-flip-back p-3.5"
                  >
                    <img
                      src={lumiaEnglishArt}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full [transform:scaleX(-1.28)_scaleY(1.28)] object-cover object-right opacity-90"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#003457]/92 via-[#003457]/45 to-[#0069a3]/55"
                    />
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 120 120"
                      className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 text-white/20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <circle cx="60" cy="60" r="46" />
                      <circle cx="60" cy="60" r="30" />
                      <circle cx="60" cy="60" r="14" />
                      <line x1="60" y1="6" x2="60" y2="114" />
                      <line x1="6" y1="60" x2="114" y2="60" />
                    </svg>
                    <div className="relative z-10 flex w-full items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/90">
                        accuracy
                      </span>
                      <BookOpenCheck className="h-5 w-5 text-white/85 stroke-[2]" />
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-3xl font-extralight leading-none tabular-nums">
                        {englishStats.accuracy}%
                      </div>
                      <div className="mt-1 text-[11px] text-white/90">
                        preposition · gerund · noun · sentence
                      </div>
                    </div>
                  </div>
                </div>
              </button>

              {/* MEDIUM FLIPPING LIVE TILE: Bangla (Magenta) */}
              <button
                type="button"
                onClick={() => handleScreenTap('bangla')}
                style={{ animationDelay: '55ms' }}
                className="lumia-flip-scene lumia-stagger group col-span-2 min-h-[168px] text-left text-white sm:min-h-[192px] md:min-h-[214px]"
              >
                <div
                  className="lumia-flip-inner lumia-flip-auto"
                  style={
                    { '--flip-dur': '10.2s', '--flip-delay': '4.4s' } as React.CSSProperties
                  }
                >
                  <div
                    style={{ backgroundColor: TILE_COLORS.bangla }}
                    className="lumia-flip-face p-3.5"
                  >
                    <img
                      src={lumiaBanglaArt}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#6b0039]/90 via-[#6b0039]/25 to-[#6b0039]/40"
                    />
                    <div className="relative z-10 flex w-full items-start justify-between">
                      <BookOpen className="h-6 w-6 stroke-[2]" />
                      <span className="text-3xl font-extralight leading-none tabular-nums">
                        {banglaStats.completion}
                        <span className="text-sm">%</span>
                      </span>
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-lg font-medium leading-tight">bangla</div>
                      <div className="mt-0.5 text-[11px] text-white/90 tabular-nums">
                        {banglaStats.answered}/{banglaStats.total} qs
                      </div>
                    </div>
                  </div>
                  <div
                    style={{ backgroundColor: '#b3005e' }}
                    className="lumia-flip-face lumia-flip-back p-3.5"
                  >
                    <img
                      src={lumiaBanglaArt}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full [transform:scaleX(-1.28)_scaleY(1.28)] object-cover object-left opacity-90"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4f002b]/92 via-[#4f002b]/45 to-[#8f004c]/55"
                    />
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 120 120"
                      className="pointer-events-none absolute -right-5 -top-3 h-28 w-28 text-white/20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <polygon points="60,8 92,60 60,112 28,60" />
                      <polygon points="12,60 60,32 108,60 60,88" />
                      <circle cx="60" cy="60" r="10" />
                    </svg>
                    <div className="relative z-10 flex w-full items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/90">
                        বাংলা ব্যাকরণ
                      </span>
                      <BookOpen className="h-5 w-5 text-white/85 stroke-[2]" />
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-3xl font-extralight leading-none tabular-nums">
                        {banglaStats.remaining}
                      </div>
                      <div className="mt-1 text-[11px] text-white/90">
                        qs left · সন্ধি ও ২০১২ বই
                      </div>
                    </div>
                  </div>
                </div>
              </button>

              {/* MEDIUM FLIPPING LIVE TILE: Math (Cobalt) */}
              <button
                type="button"
                onClick={() => handleScreenTap('math')}
                style={{ animationDelay: '110ms' }}
                className="lumia-flip-scene lumia-stagger group col-span-2 min-h-[168px] text-left text-white sm:min-h-[192px] md:min-h-[214px]"
              >
                <div
                  className="lumia-flip-inner lumia-flip-auto"
                  style={
                    { '--flip-dur': '9.1s', '--flip-delay': '1.6s' } as React.CSSProperties
                  }
                >
                  <div
                    style={{ backgroundColor: TILE_COLORS.math }}
                    className="lumia-flip-face p-3.5"
                  >
                    <img
                      src={lumiaMathArt}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#00237a]/90 via-[#00237a]/25 to-[#00237a]/45"
                    />
                    <div className="relative z-10 flex w-full items-start justify-between">
                      <Calculator className="h-6 w-6 stroke-[2]" />
                      <span className="text-3xl font-extralight leading-none tabular-nums">
                        {mathStats.completion}
                        <span className="text-sm">%</span>
                      </span>
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-lg font-medium leading-tight">math</div>
                      <div className="mt-0.5 text-[11px] text-white/90 tabular-nums">
                        {mathStats.answered}/{mathStats.total} qs
                      </div>
                    </div>
                  </div>
                  <div
                    style={{ backgroundColor: '#003ec2' }}
                    className="lumia-flip-face lumia-flip-back p-3.5"
                  >
                    <img
                      src={lumiaMathArt}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full [transform:scaleX(-1.28)_scaleY(1.28)] object-cover object-top opacity-90"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#001963]/92 via-[#001963]/45 to-[#0038ad]/55"
                    />
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 120 120"
                      className="pointer-events-none absolute -right-2 -top-2 h-28 w-28 text-white/20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path d="M12 96 H108 M24 12 V108" />
                      <path d="M24 92 Q56 84 68 54 T106 18" strokeWidth="3" />
                      <line x1="24" y1="68" x2="108" y2="68" strokeDasharray="4 4" />
                      <line x1="24" y1="40" x2="108" y2="40" strokeDasharray="4 4" />
                    </svg>
                    <div className="relative z-10 flex w-full items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/90">
                        chapters
                      </span>
                      <Calculator className="h-5 w-5 text-white/85 stroke-[2]" />
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-2xl font-light leading-tight">সূচক · লগ</div>
                      <div className="mt-1 text-[11px] text-white/90 tabular-nums">
                        {mathStats.accuracy}% accuracy · bank
                      </div>
                    </div>
                  </div>
                </div>
              </button>

              {/* MEDIUM FLIPPING LIVE TILE: Mental Ability (Violet) */}
              <button
                type="button"
                onClick={() => handleScreenTap('mental')}
                style={{ animationDelay: '165ms' }}
                className="lumia-flip-scene lumia-stagger group col-span-2 min-h-[168px] text-left text-white sm:min-h-[192px] md:min-h-[214px]"
              >
                <div
                  className="lumia-flip-inner lumia-flip-auto"
                  style={
                    { '--flip-dur': '11.0s', '--flip-delay': '5.8s' } as React.CSSProperties
                  }
                >
                  <div
                    style={{ backgroundColor: TILE_COLORS.mental }}
                    className="lumia-flip-face p-3.5"
                  >
                    <img
                      src={lumiaMentalArt}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2d0073]/92 via-[#2d0073]/28 to-[#2d0073]/48"
                    />
                    <div className="relative z-10 flex w-full items-start justify-between">
                      <Brain className="h-6 w-6 stroke-[2]" />
                      <span className="text-3xl font-extralight leading-none tabular-nums">
                        {mentalStats.completion}
                        <span className="text-sm">%</span>
                      </span>
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-lg font-medium leading-tight">mental</div>
                      <div className="mt-0.5 text-[11px] text-white/90 tabular-nums">
                        {mentalStats.answered}/{mentalStats.total} qs
                      </div>
                    </div>
                  </div>
                  <div
                    style={{ backgroundColor: '#5200cc' }}
                    className="lumia-flip-face lumia-flip-back p-3.5"
                  >
                    <img
                      src={lumiaMentalArt}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full [transform:scaleX(1.28)_scaleY(-1.28)] object-cover object-center opacity-90"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#200059]/92 via-[#200059]/45 to-[#4700b3]/55"
                    />
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 120 120"
                      className="pointer-events-none absolute -right-3 -top-3 h-28 w-28 text-white/22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <line x1="22" y1="30" x2="62" y2="52" />
                      <line x1="62" y1="52" x2="98" y2="26" />
                      <line x1="62" y1="52" x2="96" y2="82" />
                      <line x1="28" y1="88" x2="62" y2="52" />
                      <circle cx="22" cy="30" r="6" />
                      <circle cx="62" cy="52" r="9" />
                      <circle cx="98" cy="26" r="6" />
                      <circle cx="96" cy="82" r="6" />
                      <circle cx="28" cy="88" r="6" />
                    </svg>
                    <div className="relative z-10 flex w-full items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/90">
                        reasoning
                      </span>
                      <Brain className="h-5 w-5 text-white/85 stroke-[2]" />
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-3xl font-extralight leading-none tabular-nums">
                        {mentalStats.accuracy}%
                      </div>
                      <div className="mt-1 text-[11px] text-white/90">
                        coding · blood relation
                      </div>
                    </div>
                  </div>
                </div>
              </button>

              {/* WIDE FLIPPING LIVE TILE: P2A Suggestion (Teal) */}
              <button
                type="button"
                onClick={() => handleScreenTap('p2a')}
                style={{ animationDelay: '220ms' }}
                className="lumia-flip-scene lumia-stagger group col-span-4 min-h-[156px] text-left text-white md:col-span-3 md:min-h-[186px]"
              >
                <div
                  className="lumia-flip-inner lumia-flip-auto"
                  style={
                    { '--flip-dur': '10.6s', '--flip-delay': '3.4s' } as React.CSSProperties
                  }
                >
                  <div
                    style={{ backgroundColor: TILE_COLORS.p2a }}
                    className="lumia-flip-face p-4"
                  >
                    <img
                      src={lumiaP2aArt}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#004d4c]/92 via-[#004d4c]/25 to-[#004d4c]/40"
                    />
                    <div className="relative z-10 flex w-full items-start justify-between">
                      <ListOrdered className="h-6 w-6 stroke-[2]" />
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                        200 marks
                      </span>
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-2xl font-light tracking-tight leading-tight">
                        p2a last minute
                      </div>
                      <div className="mt-1 text-xs text-white/90 tabular-nums">
                        {P2A_SUBJECTS.length} subjects · {P2A_TOTAL_CONCEPTS} concepts · {P2A_TOTAL_QUESTIONS} qs
                      </div>
                    </div>
                  </div>
                  <div
                    style={{ backgroundColor: '#008785' }}
                    className="lumia-flip-face lumia-flip-back p-4"
                  >
                    <img
                      src={lumiaP2aArt}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full [transform:scaleX(-1.28)_scaleY(1.28)] object-cover object-bottom opacity-90"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#003b3a]/92 via-[#003b3a]/42 to-[#00706e]/55"
                    />
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 180 120"
                      className="pointer-events-none absolute right-2 top-1/2 h-28 w-40 -translate-y-1/2 text-white/22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                    >
                      <polyline points="20,24 62,60 20,96" />
                      <polyline points="68,24 110,60 68,96" />
                      <polyline points="116,24 158,60 116,96" />
                    </svg>
                    <div className="relative z-10 flex w-full items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/90">
                        exam sprint
                      </span>
                      <ListOrdered className="h-5 w-5 text-white/85 stroke-[2]" />
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-3xl font-extralight leading-none tabular-nums">
                        {P2A_TOTAL_CONCEPTS} concepts
                      </div>
                      <div className="mt-1.5 text-xs text-white/90">
                        tap to review curated last-minute guide
                      </div>
                    </div>
                  </div>
                </div>
              </button>

              {/* FLIPPING MODEL TEST TILE: Mango */}
              <button
                type="button"
                onClick={() => handleScreenTap('exam')}
                style={{ animationDelay: '245ms' }}
                className="lumia-flip-scene lumia-stagger group col-span-2 min-h-[152px] text-left text-white md:col-span-3 md:min-h-[186px]"
              >
                <div
                  className="lumia-flip-inner lumia-flip-auto"
                  style={
                    { '--flip-dur': '9.6s', '--flip-delay': '6.2s' } as React.CSSProperties
                  }
                >
                  <div
                    style={{
                      backgroundColor: TILE_COLORS.continue,
                      backgroundImage: 'linear-gradient(135deg, #fa6800 0%, #e04d00 55%, #b83a00 100%)',
                    }}
                    className="lumia-flip-face p-3.5 md:p-4"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 140 140"
                      className="pointer-events-none absolute -right-5 -bottom-5 h-36 w-36 text-white/18 transition-transform duration-500 ease-out group-hover:scale-110"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <circle cx="70" cy="70" r="54" />
                      <circle cx="70" cy="70" r="36" strokeDasharray="6 4" />
                      <circle cx="70" cy="70" r="18" />
                      <polyline points="54,70 66,82 88,58" strokeWidth="4" />
                    </svg>
                    <div className="relative z-10 flex w-full items-start justify-between">
                      <ClipboardCheck className="h-6 w-6 stroke-[2]" />
                      <span className="text-3xl font-extralight leading-none tabular-nums md:text-4xl">
                        100<span className="text-sm">M</span>
                      </span>
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-lg font-medium leading-tight">model test</div>
                      <div className="mt-0.5 text-[11px] text-white/90 tabular-nums">
                        {modelTestSummary.totalTests} sets · shuffled · no repeat
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: '#cf4c00',
                      backgroundImage: 'linear-gradient(135deg, #cf4c00 0%, #993200 100%)',
                    }}
                    className="lumia-flip-face lumia-flip-back p-3.5 md:p-4"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 120 120"
                      className="pointer-events-none absolute right-2 top-2 h-24 w-24 text-white/20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                    >
                      <rect x="16" y="16" width="88" height="88" rx="4" />
                      <line x1="30" y1="40" x2="90" y2="40" />
                      <line x1="30" y1="60" x2="90" y2="60" />
                      <line x1="30" y1="80" x2="72" y2="80" />
                    </svg>
                    <div className="relative z-10 flex w-full items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/90">
                        pool ready
                      </span>
                      <ClipboardCheck className="h-5 w-5 text-white/85 stroke-[2]" />
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-3xl font-extralight leading-none tabular-nums md:text-4xl">
                        {modelTestSummary.unansweredPool}
                      </div>
                      <div className="mt-1 text-[11px] text-white/90 tabular-nums">
                        unanswered qs · {modelTestSummary.completed} finished
                      </div>
                    </div>
                  </div>
                </div>
              </button>

              {/* FLIPPING PROGRESS TILE: Lime */}
              <button
                type="button"
                onClick={() => handleScreenTap('progress')}
                style={{ animationDelay: '275ms' }}
                className="lumia-flip-scene lumia-stagger group col-span-2 min-h-[152px] text-left text-white md:col-span-2 md:min-h-[186px]"
              >
                <div
                  className="lumia-flip-inner lumia-flip-auto"
                  style={
                    { '--flip-dur': '8.8s', '--flip-delay': '5.1s' } as React.CSSProperties
                  }
                >
                  <div
                    style={{ backgroundColor: TILE_COLORS.progress }}
                    className="lumia-flip-face p-3.5 md:p-4"
                  >
                    <img
                      src={lumiaProgressArt}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#244706]/92 via-[#244706]/25 to-[#244706]/40"
                    />
                    <div className="relative z-10 flex w-full items-start justify-between">
                      <BarChart3 className="h-6 w-6 stroke-[2]" />
                      <span className="text-4xl font-extralight leading-none tabular-nums md:text-5xl">
                        {overallPercent}
                        <span className="text-lg">%</span>
                      </span>
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-lg font-medium leading-tight">progress</div>
                      <div className="mt-0.5 text-[11px] text-white/90 tabular-nums">
                        {totalAnswered} of {totalQuestions} completed
                      </div>
                    </div>
                  </div>
                  <div
                    style={{ backgroundColor: '#4c8811' }}
                    className="lumia-flip-face lumia-flip-back p-3.5 md:p-4"
                  >
                    <img
                      src={lumiaProgressArt}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 h-full w-full [transform:scaleX(-1.28)_scaleY(1.28)] object-cover object-top opacity-90"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1b3804]/92 via-[#1b3804]/45 to-[#3d6e0d]/55"
                    />
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 120 120"
                      className="pointer-events-none absolute right-2 top-2 h-24 w-24 text-white/22"
                      fill="currentColor"
                    >
                      <rect x="14" y="76" width="16" height="32" />
                      <rect x="40" y="56" width="16" height="52" />
                      <rect x="66" y="36" width="16" height="72" />
                      <rect x="92" y="14" width="16" height="94" />
                    </svg>
                    <div className="relative z-10 flex w-full items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/90">
                        remaining
                      </span>
                      <BarChart3 className="h-5 w-5 text-white/85 stroke-[2]" />
                    </div>
                    <div className="relative z-10 w-full">
                      <div className="text-3xl font-extralight leading-none tabular-nums md:text-4xl">
                        {Math.max(0, totalQuestions - totalAnswered)}
                      </div>
                      <div className="mt-1 text-[11px] text-white/90">
                        questions to finish
                      </div>
                    </div>
                  </div>
                </div>
              </button>

              {/* 4 COMPACT ILLUSTRATED METRO UTILITY TILES (4x1 full-width mobile & desktop strip) */}
              <div className="col-span-4 grid grid-cols-4 gap-2.5 sm:gap-3 md:col-span-8">
                <button
                  type="button"
                  onClick={() => setPaletteOpen(true)}
                  style={{ backgroundColor: TILE_COLORS.search, animationDelay: '320ms' }}
                  aria-label="Quick search"
                  className="lumia-tile lumia-stagger group flex min-h-[70px] flex-col items-start justify-between p-2.5 text-left text-white md:min-h-[88px] md:p-3.5"
                >
                  <img
                    src={lumiaSearchArt}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-[1.55] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.65]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#5c0015]/90 via-[#5c0015]/32 to-[#7a001c]/42"
                  />
                  <Search className="relative z-10 h-5 w-5 md:h-6 md:w-6" />
                  <span className="relative z-10 text-[11px] font-medium leading-none md:text-sm">
                    search
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
                  style={{ backgroundColor: TILE_COLORS.theme, animationDelay: '355ms' }}
                  aria-label="Toggle light or dark theme"
                  className="lumia-tile lumia-stagger group flex min-h-[70px] flex-col items-start justify-between p-2.5 text-left text-white md:min-h-[88px] md:p-3.5"
                >
                  <img
                    src={lumiaThemeArt}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-[1.55] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.65]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#004200]/90 via-[#004200]/30 to-[#005c00]/40"
                  />
                  {isDarkActive ? (
                    <Sun className="relative z-10 h-5 w-5 md:h-6 md:w-6" />
                  ) : (
                    <Moon className="relative z-10 h-5 w-5 md:h-6 md:w-6" />
                  )}
                  <span className="relative z-10 text-[11px] font-medium leading-none md:text-sm">
                    {isDarkActive ? 'light' : 'dark'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleScreenTap('developer')}
                  style={{ backgroundColor: TILE_COLORS.developer, animationDelay: '390ms' }}
                  aria-label="Settings and developer options"
                  className="lumia-tile lumia-stagger group flex min-h-[70px] flex-col items-start justify-between p-2.5 text-left text-white md:min-h-[88px] md:p-3.5"
                >
                  <img
                    src={lumiaSettingsArt}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-[1.32] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.42]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a343d]/90 via-[#2a343d]/32 to-[#3d4a57]/42"
                  />
                  <SlidersHorizontal className="relative z-10 h-5 w-5 md:h-6 md:w-6" />
                  <span className="relative z-10 text-[11px] font-medium leading-none md:text-sm">
                    settings
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSyncStats();
                    onOpenViewer({ kind: 'book-2012' });
                  }}
                  style={{ backgroundColor: TILE_COLORS.core, animationDelay: '425ms' }}
                  aria-label="Open 2012 Bangla Board Book"
                  className="lumia-tile lumia-stagger group flex min-h-[70px] flex-col items-start justify-between p-2.5 text-left text-white md:min-h-[88px] md:p-3.5"
                >
                  <img
                    src={lumiaBook2012Art}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-[1.55] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.65]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#452d12]/90 via-[#452d12]/30 to-[#5e3f1b]/40"
                  />
                  <BookText className="relative z-10 h-5 w-5 md:h-6 md:w-6" />
                  <span className="relative z-10 text-[11px] font-medium leading-none md:text-sm">
                    ২০১২ বই
                  </span>
                </button>
              </div>
            </div>
          ) : subjectContent ? (
            /* INSIDE SUBJECT / PART / TOPIC: AUTHENTIC WINDOWS PHONE PIVOT LIST */
            <div className="lumia-enter space-y-6">
              {/* Thin Lowercase Pivot Header + Breadcrumb */}
              <div>
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--lumia-muted)]">
                  {subjectContent.breadcrumbs.map((seg, idx) => {
                    const isLast = idx === subjectContent.breadcrumbs.length - 1;
                    return (
                      <React.Fragment key={`${seg.label}-${idx}`}>
                        {idx > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" />}
                        {seg.onClick && !isLast ? (
                          <button
                            type="button"
                            onClick={seg.onClick}
                            style={{ color: subjectContent.accent }}
                            className="hover:underline"
                          >
                            {seg.label}
                          </button>
                        ) : (
                          <span className={isLast ? 'text-[var(--lumia-ink)]' : ''}>{seg.label}</span>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                <h1 className="lumia-panorama-title mt-1 text-[var(--lumia-ink)]">
                  {subjectContent.heading}
                </h1>
                <p className="mt-2 text-sm text-[var(--lumia-muted)]">{subjectContent.subtitle}</p>
              </div>

              {/* Topic Progress Summary Strip (flat sharp Metro accent block) */}
              {subjectContent.topicBanner && (
                <div
                  style={{ backgroundColor: subjectContent.accent }}
                  className="p-4 text-white sm:p-5"
                >
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/85">
                        {subjectContent.topicBanner.mod.source}
                      </div>
                      <div className="mt-1 text-2xl font-light tracking-tight">
                        {subjectContent.topicBanner.mod.title}
                      </div>
                    </div>
                    <div className="flex items-end gap-5 tabular-nums">
                      <div>
                        <div className="text-3xl font-extralight leading-none">
                          {subjectContent.topicBanner.stats.answered}/
                          {subjectContent.topicBanner.mod.totalQuestions}
                        </div>
                        <div className="mt-1 text-[11px] uppercase tracking-wider text-white/85">
                          answered
                        </div>
                      </div>
                      <div>
                        <div className="text-3xl font-extralight leading-none">
                          {subjectContent.topicBanner.stats.accuracy}%
                        </div>
                        <div className="mt-1 text-[11px] uppercase tracking-wider text-white/85">
                          accuracy
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 h-[3px] w-full bg-white/30">
                    <div
                      className="h-full bg-white transition-all"
                      style={{ width: `${subjectContent.topicBanner.stats.completion}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Empty State */}
              {subjectContent.emptyState ? (
                <div className="border-l-4 border-[var(--lumia-border)] bg-[var(--lumia-surface)] p-6">
                  <div className="text-xl font-light text-[var(--lumia-ink)]">
                    {subjectContent.emptyState.title}
                  </div>
                  <p className="mt-1 text-sm text-[var(--lumia-muted)]">
                    {subjectContent.emptyState.body}
                  </p>
                </div>
              ) : (
                /* Authentic Windows Phone Square-Badge List / Tile Grid */
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {subjectContent.items.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.onClick}
                        style={{ animationDelay: `${Math.min(idx * 55, 330)}ms` }}
                        className="lumia-tile lumia-stagger group flex min-h-[78px] w-full items-center gap-4 bg-[var(--lumia-surface)] pr-4 text-left transition-colors hover:bg-[var(--lumia-surface-alt)]"
                      >
                        <span
                          style={{ backgroundColor: item.color }}
                          className="flex h-[78px] w-[78px] shrink-0 items-center justify-center text-white"
                        >
                          <Icon className="h-7 w-7 stroke-[1.75]" />
                        </span>
                        <div className="min-w-0 flex-1 py-2">
                          <div className="truncate text-lg font-normal leading-tight text-[var(--lumia-ink)]">
                            {item.title}
                          </div>
                          <div className="mt-0.5 truncate text-xs text-[var(--lumia-muted)]">
                            {item.subtitle}
                          </div>
                          {typeof item.progressPercent === 'number' && (
                            <div className="mt-2 h-[3px] w-full bg-[var(--lumia-border)]">
                              <div
                                className="h-full transition-all"
                                style={{
                                  width: `${item.progressPercent}%`,
                                  backgroundColor: item.color,
                                }}
                              />
                            </div>
                          )}
                        </div>
                        <span className="shrink-0 text-xl font-extralight tabular-nums text-[var(--lumia-ink)]">
                          {item.meta}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : null}
        </main>
      </div>

      {/* Authentic Windows Phone Flat Bottom Application Bar */}
      {!isInsideDeep && (
        <footer
          aria-label="Lumia application bar"
          className="fixed bottom-0 left-0 right-0 z-40 border-t-2 border-[var(--lumia-border)] bg-[var(--lumia-appbar)] pb-safe"
        >
          <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-around px-2">
            <button
              type="button"
              onClick={handleAppBarBack}
              aria-label={activeScreen === 'home' ? 'Start screen' : 'Back'}
              className="flex flex-col items-center gap-1 text-[var(--lumia-ink)]"
            >
              <span className="lumia-appbar-btn flex h-9 w-9 items-center justify-center">
                {activeScreen === 'home' ? (
                  <Home className="h-4 w-4" />
                ) : (
                  <ArrowLeft className="h-4 w-4" />
                )}
              </span>
              <span className="text-[10px] font-medium lowercase leading-none">
                {activeScreen === 'home' ? 'start' : 'back'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search"
              className="flex flex-col items-center gap-1 text-[var(--lumia-ink)]"
            >
              <span className="lumia-appbar-btn flex h-9 w-9 items-center justify-center">
                <Search className="h-4 w-4" />
              </span>
              <span className="text-[10px] font-medium lowercase leading-none">search</span>
            </button>

            <button
              type="button"
              onClick={() => handleScreenTap('progress')}
              aria-label="Progress"
              className="flex flex-col items-center gap-1 text-[var(--lumia-ink)]"
            >
              <span
                className="lumia-appbar-btn flex h-9 w-9 items-center justify-center"
                style={
                  activeScreen === 'progress'
                    ? { backgroundColor: TILE_COLORS.progress, borderColor: TILE_COLORS.progress, color: '#fff' }
                    : undefined
                }
              >
                <BarChart3 className="h-4 w-4" />
              </span>
              <span className="text-[10px] font-medium lowercase leading-none">progress</span>
            </button>

            <button
              type="button"
              onClick={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
              aria-label={isDarkActive ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex flex-col items-center gap-1 text-[var(--lumia-ink)]"
            >
              <span className="lumia-appbar-btn flex h-9 w-9 items-center justify-center">
                {isDarkActive ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </span>
              <span className="text-[10px] font-medium lowercase leading-none">
                {isDarkActive ? 'light' : 'dark'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleScreenTap('developer')}
              aria-label="Settings and developer options"
              className="flex flex-col items-center gap-1 text-[var(--lumia-ink)]"
            >
              <span
                className="lumia-appbar-btn flex h-9 w-9 items-center justify-center"
                style={
                  activeScreen === 'developer'
                    ? { backgroundColor: TILE_COLORS.developer, borderColor: TILE_COLORS.developer, color: '#fff' }
                    : undefined
                }
              >
                <SlidersHorizontal className="h-4 w-4" />
              </span>
              <span className="text-[10px] font-medium lowercase leading-none">settings</span>
            </button>
          </div>
        </footer>
      )}

      {/* Command Palette (Quick Jump Search) */}
      <StudioCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onExecute={onQuickJump}
      />
    </div>
  );
};
