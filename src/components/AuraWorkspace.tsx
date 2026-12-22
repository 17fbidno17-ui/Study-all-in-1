import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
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
  Sun,
  Trophy,
  User,
  Users,
} from 'lucide-react';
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
import { ProgressRing } from './ProgressRing';
import { ProgressView } from './ProgressView';
import { QuizViewer } from './QuizViewer';
import { SandhiLectureViewer } from './SandhiLectureViewer';
import { StudioActionTarget, StudioCommandPalette } from './StudioCommandPalette';
import { StudioActiveViewer, StudioFolderPath, StudioSubject } from './StudioWorkspace';
import { TopicCoreRulesViewer } from './TopicCoreRulesViewer';

export type AuraScreen =
  | 'home'
  | 'english'
  | 'bangla'
  | 'math'
  | 'mental'
  | 'exam'
  | 'p2a'
  | 'progress'
  | 'developer';

interface AuraWorkspaceProps {
  activeScreen: AuraScreen;
  onChangeScreen: (screen: AuraScreen) => void;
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

interface AuraFolderCard {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  meta: string;
  washClass: string;
  icon: React.ComponentType<{ className?: string }>;
  progressPercent?: number;
  highlight?: boolean;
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

export const AuraWorkspace: React.FC<AuraWorkspaceProps> = ({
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

  // Determine the resume card module (active batch if present, else next incomplete module)
  const continueModule = useMemo(() => {
    const activeBatch = ALL_QUIZ_MODULES.find((m) => statsByQuiz[m.id].hasActiveBatch);
    if (activeBatch) return { mod: activeBatch, stats: statsByQuiz[activeBatch.id], isBatch: true };
    const nextIncomplete =
      ALL_QUIZ_MODULES.find((m) => statsByQuiz[m.id].remaining > 0) ?? ALL_QUIZ_MODULES[0];
    return { mod: nextIncomplete, stats: statsByQuiz[nextIncomplete.id], isBatch: false };
  }, [statsByQuiz]);

  // Subject folder contents builder (unique Aura Glass cards — no ExplorerList/Studio/PS5)
  const subjectContent = useMemo<{
    kicker: string;
    heading: string;
    lead: string;
    washClass: string;
    breadcrumbs: Array<{ label: string; onClick?: () => void }>;
    onBack?: () => void;
    cards: AuraFolderCard[];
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

    const buildTopicActionCards = (mod: QuizModuleMeta, washClass: string): AuraFolderCard[] => {
      const st = statsByQuiz[mod.id];
      const coreCount = getTopicConceptSummary(mod.id).totalConcepts;
      const cards: AuraFolderCard[] = [];

      if (mod.id === 'gerund-participle') {
        cards.push({
          id: 'lecture',
          kicker: 'Study Notes',
          title: 'Rules & Notes',
          subtitle: '7 positions, infinitive, comparison table & tricks',
          meta: 'Lecture',
          washClass,
          icon: BookText,
          onClick: () => onOpenViewer({ kind: 'lecture', quizId: 'gerund-participle' }),
        });
      } else if (mod.id === 'noun-determiner-article-number') {
        cards.push({
          id: 'lecture',
          kicker: 'Study Notes',
          title: 'Rules & Notes',
          subtitle: 'Noun kinds, PAD trick, Determiners, Articles & Number plurals',
          meta: 'Lecture',
          washClass,
          icon: BookText,
          onClick: () => onOpenViewer({ kind: 'lecture', quizId: 'noun-determiner-article-number' }),
        });
      } else if (mod.id === 'sandhi') {
        cards.push(
          {
            id: 'lecture',
            kicker: 'পূর্ণাঙ্গ লেকচার',
            title: 'Lecture · লেকচার',
            subtitle: 'স্বর, ব্যঞ্জন, বিসর্গ ও নিপাতনে সিদ্ধ সন্ধি + গুরুত্ব ১–৩',
            meta: 'Lecture',
            washClass,
            icon: BookText,
            onClick: () => onOpenViewer({ kind: 'lecture', quizId: 'sandhi' }),
          },
          {
            id: 'book-2012',
            kicker: BANGLA_BOOK_2012_METADATA.classAndYear,
            title: `${BANGLA_BOOK_2012_METADATA.partTitle} · বোর্ড বই`,
            subtitle: `${BANGLA_BOOK_2012_SANDHI.pageRange}`,
            meta: 'বোর্ড বই',
            washClass: 'aura-wash-p2a',
            icon: BookOpen,
            onClick: () => onOpenViewer({ kind: 'book-2012' }),
          }
        );
      } else if (
        mod.id === 'math-exponent' ||
        mod.id === 'bank-math-exponent' ||
        mod.id === 'math-logarithm'
      ) {
        cards.push({
          id: 'lecture',
          kicker: mod.id === 'bank-math-exponent' ? 'Working Tools' : 'সমন্বিত লেকচার',
          title:
            mod.id === 'bank-math-exponent' ? 'Lecture · Working Tools' : 'Lecture · লেকচার',
          subtitle:
            mod.id === 'math-exponent'
              ? '১৫টি মৌলিক সূত্র, পাওয়ার চার্ট ও সমাধান কৌশল'
              : mod.id === 'math-logarithm'
                ? '৯টি মূল সূত্র, প্রয়োজনীয় শর্তাবলি ও সমাধান কৌশল'
                : 'Index laws, K-method, reciprocal identities & BIBM patterns',
          meta: 'Lecture',
          washClass,
          icon: BookText,
          onClick: () =>
            onOpenViewer({
              kind: 'lecture',
              quizId: mod.id as 'math-exponent' | 'bank-math-exponent' | 'math-logarithm',
            }),
        });
      }

      cards.push(
        {
          id: 'study',
          kicker: 'Reveal & Learn',
          title: `MCQ Study (${mod.totalQuestions} Qs)`,
          subtitle: 'Tap any question to inspect answer, explanation & exam tags',
          meta: 'Study',
          washClass,
          icon: Eye,
          onClick: () => onOpenViewer({ kind: 'study', quizId: mod.id }),
        },
        {
          id: 'core',
          kicker: 'Pattern Summary',
          title:
            mod.subject === 'math'
              ? `Core Formulas (${coreCount})`
              : mod.subject === 'mental-ability'
                ? `Core Patterns (${coreCount})`
                : mod.subject === 'bangla'
                  ? `মূল সূত্র (${coreCount})`
                  : `Core Rules (${coreCount})`,
          subtitle: `${mod.totalQuestions} MCQs distilled into ${coreCount} core concepts`,
          meta: `${coreCount} groups`,
          washClass,
          icon: Layers,
          onClick: () => onOpenViewer({ kind: 'core', quizId: mod.id }),
        },
        {
          id: 'quiz',
          kicker: st.hasActiveBatch ? 'Resume Session' : 'Interactive Test',
          title: st.hasActiveBatch
            ? `Resume Quiz (${st.activeBatchPos}/${st.activeBatchTotal})`
            : `Practice Quiz (${mod.totalQuestions} Qs)`,
          subtitle: `${st.answered}/${mod.totalQuestions} done · ${st.accuracy}% accuracy · ${st.remaining} left`,
          meta: st.hasActiveBatch ? 'Resume' : 'Start Quiz',
          washClass,
          icon: CheckSquare,
          progressPercent: st.completion,
          highlight: true,
          onClick: () => {
            onSyncStats();
            onOpenViewer({ kind: 'quiz', quizId: mod.id });
          },
        }
      );

      return cards;
    };

    if (activeScreen === 'english') {
      const { part, topic } = folderPath;
      if (part === null) {
        return {
          kicker: 'English Collection',
          heading: 'English Studies',
          lead: 'Explore grammar modules and your literature space in luminous liquid glass.',
          washClass: 'aura-wash-english',
          breadcrumbs: [{ label: 'Home', onClick: () => onChangeScreen('home') }, { label: 'English' }],
          onBack: () => onChangeScreen('home'),
          cards: [
            {
              id: 'grammar',
              kicker: '3 Chapters',
              title: 'Grammar',
              subtitle: 'Preposition, Sentence Transformation & Gerund and Participle',
              meta: `${englishStats.total} Qs`,
              washClass: 'aura-wash-english',
              icon: BookOpenCheck,
              progressPercent: englishStats.completion,
              onClick: () => onChangeFolder('english', { part: 'grammar', topic: null }),
            },
            {
              id: 'literature',
              kicker: 'Shelf Ready',
              title: 'Literature',
              subtitle: 'English Literature periods, authors & major works',
              meta: 'Empty',
              washClass: 'aura-wash-mental',
              icon: BookText,
              onClick: () => onChangeFolder('english', { part: 'literature', topic: null }),
            },
          ],
        };
      }
      if (part === 'literature') {
        return {
          kicker: 'English · Literature',
          heading: 'English Literature',
          lead: 'A quiet glass shelf ready for literary eras, poets, and novels.',
          washClass: 'aura-wash-mental',
          breadcrumbs: [
            { label: 'Home', onClick: () => onChangeScreen('home') },
            { label: 'English', onClick: () => onChangeFolder('english', { part: null, topic: null }) },
            { label: 'Literature' },
          ],
          onBack: () => onChangeFolder('english', { part: null, topic: null }),
          cards: [],
          emptyState: {
            title: 'Literature Shelf is Empty',
            body: 'No chapters have been added to English Literature yet. Your grammar modules are ready whenever you want to practice.',
          },
        };
      }
      if (topic === null) {
        return {
          kicker: 'English · Grammar',
          heading: 'Grammar',
          lead: 'Choose a chapter to open study notes, MCQ practice, core rules, or quiz.',
          washClass: 'aura-wash-english',
          breadcrumbs: [
            { label: 'Home', onClick: () => onChangeScreen('home') },
            { label: 'English', onClick: () => onChangeFolder('english', { part: null, topic: null }) },
            { label: 'Grammar' },
          ],
          onBack: () => onChangeFolder('english', { part: null, topic: null }),
          cards: ENGLISH_GRAMMAR_MODULES.map((m) => ({
            id: m.id,
            kicker: m.source,
            title: m.title,
            subtitle: m.subtitle,
            meta: `${statsByQuiz[m.id].answered}/${m.totalQuestions} Qs`,
            washClass: 'aura-wash-english',
            icon:
              m.id === 'gerund-participle' || m.id === 'noun-determiner-article-number'
                ? Layers
                : m.id === 'sentence'
                  ? FileText
                  : BookOpenCheck,
            progressPercent: statsByQuiz[m.id].completion,
            onClick: () => onChangeFolder('english', { part: 'grammar', topic: m.id }),
          })),
        };
      }
      const mod =
        ENGLISH_GRAMMAR_MODULES.find((m) => m.id === topic) ?? ENGLISH_GRAMMAR_MODULES[0];
      return {
        kicker: `English · ${mod.source}`,
        heading: mod.title,
        lead: mod.subtitle,
        washClass: 'aura-wash-english',
        breadcrumbs: [
          { label: 'Home', onClick: () => onChangeScreen('home') },
          { label: 'English', onClick: () => onChangeFolder('english', { part: null, topic: null }) },
          { label: 'Grammar', onClick: () => onChangeFolder('english', { part: 'grammar', topic: null }) },
          { label: mod.shortTitle },
        ],
        onBack: () => onChangeFolder('english', { part: 'grammar', topic: null }),
        topicBanner: { mod, stats: statsByQuiz[mod.id] },
        cards: buildTopicActionCards(mod, 'aura-wash-english'),
      };
    }

    if (activeScreen === 'bangla') {
      const { part, topic } = folderPath;
      const sandhiMod = BANGLA_BEKORON_MODULES[0];
      if (part === null) {
        return {
          kicker: 'বাংলা সংগ্রহ',
          heading: 'Bangla (বাংলা)',
          lead: 'ব্যাকরণ বা সাহিত্য নির্বাচন করে পড়াশোনা শুরু করুন।',
          washClass: 'aura-wash-bangla',
          breadcrumbs: [{ label: 'Home', onClick: () => onChangeScreen('home') }, { label: 'Bangla' }],
          onBack: () => onChangeScreen('home'),
          cards: [
            {
              id: 'bekoron',
              kicker: '1 Chapter + বোর্ড বই',
              title: 'বাংলা ব্যাকরণ (Bekoron)',
              subtitle: 'সন্ধি পূর্ণাঙ্গ লেকচার, নবম-দশম বোর্ড বই (২০১২), মূল সূত্র ও ২১৬ প্রশ্ন',
              meta: `${sandhiMod.totalQuestions} Qs`,
              washClass: 'aura-wash-bangla',
              icon: BookOpen,
              progressPercent: banglaStats.completion,
              onClick: () => onChangeFolder('bangla', { part: 'bekoron', topic: null }),
            },
            {
              id: 'sahitto',
              kicker: 'প্রস্তুত শেলফ',
              title: 'বাংলা সাহিত্য (Sahitto)',
              subtitle: 'প্রাচীন, মধ্য ও আধুনিক যুগ',
              meta: 'Empty',
              washClass: 'aura-wash-mental',
              icon: BookText,
              onClick: () => onChangeFolder('bangla', { part: 'sahitto', topic: null }),
            },
          ],
        };
      }
      if (part === 'sahitto') {
        return {
          kicker: 'বাংলা · সাহিত্য',
          heading: 'বাংলা সাহিত্য',
          lead: 'নতুন সাহিত্য অধ্যায় যোগ করার জন্য প্রস্তুত।',
          washClass: 'aura-wash-mental',
          breadcrumbs: [
            { label: 'Home', onClick: () => onChangeScreen('home') },
            { label: 'Bangla', onClick: () => onChangeFolder('bangla', { part: null, topic: null }) },
            { label: 'বাংলা সাহিত্য' },
          ],
          onBack: () => onChangeFolder('bangla', { part: null, topic: null }),
          cards: [],
          emptyState: {
            title: 'বাংলা সাহিত্য শেলফ ফাঁকা',
            body: 'এই ফোল্ডারে এখনো কোনো অধ্যায় যোগ করা হয়নি। বাংলা ব্যাকরণে সন্ধি ও বোর্ড বই প্রস্তুত আছে।',
          },
        };
      }
      if (topic === null) {
        return {
          kicker: 'বাংলা · ব্যাকরণ',
          heading: 'বাংলা ব্যাকরণ',
          lead: 'অধ্যায় বেছে নিন।',
          washClass: 'aura-wash-bangla',
          breadcrumbs: [
            { label: 'Home', onClick: () => onChangeScreen('home') },
            { label: 'Bangla', onClick: () => onChangeFolder('bangla', { part: null, topic: null }) },
            { label: 'বাংলা ব্যাকরণ' },
          ],
          onBack: () => onChangeFolder('bangla', { part: null, topic: null }),
          cards: [
            {
              id: sandhiMod.id,
              kicker: sandhiMod.source,
              title: sandhiMod.title,
              subtitle: sandhiMod.subtitle,
              meta: `${statsByQuiz.sandhi.answered}/${sandhiMod.totalQuestions} Qs`,
              washClass: 'aura-wash-bangla',
              icon: BookOpen,
              progressPercent: statsByQuiz.sandhi.completion,
              onClick: () => onChangeFolder('bangla', { part: 'bekoron', topic: sandhiMod.id }),
            },
          ],
        };
      }
      return {
        kicker: `বাংলা ব্যাকরণ · ${sandhiMod.source}`,
        heading: sandhiMod.title,
        lead: sandhiMod.subtitle,
        washClass: 'aura-wash-bangla',
        breadcrumbs: [
          { label: 'Home', onClick: () => onChangeScreen('home') },
          { label: 'Bangla', onClick: () => onChangeFolder('bangla', { part: null, topic: null }) },
          { label: 'বাংলা ব্যাকরণ', onClick: () => onChangeFolder('bangla', { part: 'bekoron', topic: null }) },
          { label: 'সন্ধি' },
        ],
        onBack: () => onChangeFolder('bangla', { part: 'bekoron', topic: null }),
        topicBanner: { mod: sandhiMod, stats: statsByQuiz[sandhiMod.id] },
        cards: buildTopicActionCards(sandhiMod, 'aura-wash-bangla'),
      };
    }

    if (activeScreen === 'math') {
      const { part, topic } = folderPath;
      const generalStats = sumProgress(MATH_MODULES, statsByQuiz);
      const bankMod = BANK_MATH_MODULES[0];
      if (part === null) {
        return {
          kicker: 'Quantitative Collection',
          heading: 'Math & Bank Math',
          lead: 'Browse General Math (সূচক ও লগারিদম) or Bank Math working tools.',
          washClass: 'aura-wash-math',
          breadcrumbs: [{ label: 'Home', onClick: () => onChangeScreen('home') }, { label: 'Math' }],
          onBack: () => onChangeScreen('home'),
          cards: [
            {
              id: 'math',
              kicker: '2 Chapters',
              title: 'Math (সাধারণ গণিত)',
              subtitle: 'সূচক (Exponent) ও লগারিদম (Logarithm) — সূত্র, MCQ ও কুইজ',
              meta: `${generalStats.total} Qs`,
              washClass: 'aura-wash-math',
              icon: Calculator,
              progressPercent: generalStats.completion,
              onClick: () => onChangeFolder('math', { part: 'math', topic: null }),
            },
            {
              id: 'bank-math',
              kicker: '1 Chapter',
              title: 'Bank Math',
              subtitle: 'Exponent Working Tools, IBA, BIBM, FBS & Arts Faculty analysis',
              meta: `${bankMod.totalQuestions} Qs`,
              washClass: 'aura-wash-bangla',
              icon: Landmark,
              progressPercent: statsByQuiz['bank-math-exponent'].completion,
              onClick: () => onChangeFolder('math', { part: 'bank-math', topic: null }),
            },
          ],
        };
      }
      const isGeneral = part === 'math';
      const partModules = isGeneral ? MATH_MODULES : BANK_MATH_MODULES;
      const partLabel = isGeneral ? 'Math (সাধারণ গণিত)' : 'Bank Math';
      const partWash = isGeneral ? 'aura-wash-math' : 'aura-wash-bangla';

      if (topic === null) {
        return {
          kicker: `Math · ${partLabel}`,
          heading: partLabel,
          lead: 'Select a chapter to open its lecture, MCQ study, core formulas, or quiz.',
          washClass: partWash,
          breadcrumbs: [
            { label: 'Home', onClick: () => onChangeScreen('home') },
            { label: 'Math', onClick: () => onChangeFolder('math', { part: null, topic: null }) },
            { label: partLabel },
          ],
          onBack: () => onChangeFolder('math', { part: null, topic: null }),
          cards: partModules.map((m) => ({
            id: m.id,
            kicker: m.source,
            title: m.title,
            subtitle: m.subtitle,
            meta: `${statsByQuiz[m.id].answered}/${m.totalQuestions} Qs`,
            washClass: partWash,
            icon: isGeneral ? Calculator : Landmark,
            progressPercent: statsByQuiz[m.id].completion,
            onClick: () => onChangeFolder('math', { part, topic: m.id }),
          })),
        };
      }
      const activeMod = partModules.find((m) => m.id === topic) ?? partModules[0];
      return {
        kicker: `${partLabel} · ${activeMod.source}`,
        heading: activeMod.title,
        lead: activeMod.subtitle,
        washClass: partWash,
        breadcrumbs: [
          { label: 'Home', onClick: () => onChangeScreen('home') },
          { label: 'Math', onClick: () => onChangeFolder('math', { part: null, topic: null }) },
          { label: partLabel, onClick: () => onChangeFolder('math', { part, topic: null }) },
          { label: activeMod.shortTitle },
        ],
        onBack: () => onChangeFolder('math', { part, topic: null }),
        topicBanner: { mod: activeMod, stats: statsByQuiz[activeMod.id] },
        cards: buildTopicActionCards(activeMod, partWash),
      };
    }

    // Mental Ability
    const chapterId = folderPath.topic ?? folderPath.part;
    if (!chapterId) {
      return {
        kicker: 'Reasoning Collection',
        heading: 'Mental Ability',
        lead: 'Practice cipher patterns and family-tree deductions in calm liquid glass.',
        washClass: 'aura-wash-mental',
        breadcrumbs: [
          { label: 'Home', onClick: () => onChangeScreen('home') },
          { label: 'Mental Ability' },
        ],
        onBack: () => onChangeScreen('home'),
        cards: MENTAL_ABILITY_MODULES.map((m) => ({
          id: m.id,
          kicker: m.source,
          title: m.title,
          subtitle: m.subtitle,
          meta: `${statsByQuiz[m.id].answered}/${m.totalQuestions} Qs`,
          washClass: 'aura-wash-mental',
          icon: m.id === 'mental-coding' ? Binary : Users,
          progressPercent: statsByQuiz[m.id].completion,
          onClick: () => onChangeFolder('mental', { part: m.id, topic: m.id }),
        })),
      };
    }
    const chapterMod =
      MENTAL_ABILITY_MODULES.find((m) => m.id === chapterId) ?? MENTAL_ABILITY_MODULES[0];
    return {
      kicker: `Mental Ability · ${chapterMod.source}`,
      heading: chapterMod.title,
      lead: chapterMod.subtitle,
      washClass: 'aura-wash-mental',
      breadcrumbs: [
        { label: 'Home', onClick: () => onChangeScreen('home') },
        { label: 'Mental Ability', onClick: () => onChangeFolder('mental', { part: null, topic: null }) },
        { label: chapterMod.shortTitle },
      ],
      onBack: () => onChangeFolder('mental', { part: null, topic: null }),
      topicBanner: { mod: chapterMod, stats: statsByQuiz[chapterMod.id] },
      cards: buildTopicActionCards(chapterMod, 'aura-wash-mental'),
    };
  }, [
    activeScreen,
    banglaStats.completion,
    englishStats.completion,
    englishStats.total,
    folderBySubject,
    onChangeFolder,
    onChangeScreen,
    onOpenViewer,
    onSyncStats,
    statsByQuiz,
  ]);

  // Full-page deep viewers (automatically skinned with global Aura Liquid Glass CSS + iframe skin)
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

  const sidebarGeneral: {
    id: AuraScreen;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: 'Dashboard', icon: Home },
    { id: 'english', label: 'English', icon: BookOpenCheck },
    { id: 'bangla', label: 'Bangla', icon: BookOpen },
    { id: 'math', label: 'Math', icon: Calculator },
    { id: 'mental', label: 'Mental Ability', icon: Brain },
  ];

  const sidebarOthers: {
    id: AuraScreen;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'exam', label: 'Model Test 100', icon: ClipboardCheck },
    { id: 'p2a', label: 'P2A Suggestion', icon: ListOrdered },
    { id: 'progress', label: 'Progress', icon: BarChart3 },
    { id: 'developer', label: 'Developer', icon: User },
  ];

  const topPills: { id: AuraScreen; label: string }[] = [
    { id: 'home', label: 'All' },
    { id: 'english', label: 'English' },
    { id: 'bangla', label: 'Bangla' },
    { id: 'math', label: 'Math' },
    { id: 'mental', label: 'Mental' },
    { id: 'exam', label: 'Model 100' },
  ];

  const mobileDockItems: {
    id: AuraScreen;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'english', label: 'Eng', icon: BookOpenCheck },
    { id: 'bangla', label: 'Ban', icon: BookOpen },
    { id: 'math', label: 'Math', icon: Calculator },
    { id: 'mental', label: 'IQ', icon: Brain },
    { id: 'exam', label: 'Exam', icon: ClipboardCheck },
    { id: 'p2a', label: 'P2A', icon: ListOrdered },
    { id: 'progress', label: 'Stats', icon: BarChart3 },
    { id: 'developer', label: 'Dev', icon: User },
  ];

  const handleScreenTap = (next: AuraScreen) => {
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

  return (
    <div className="relative flex min-h-dvh w-full overflow-x-hidden pt-safe px-safe text-[#1e1d26] dark:text-[#f4f2f8]">
      {/* Ethereal Floating Pastel Aurora Backdrop Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="aura-aurora-blob absolute -bottom-24 -left-16 h-[460px] w-[460px] rounded-full blur-[95px]"
          style={{
            background: isDarkActive
              ? 'rgba(204, 102, 76, 0.3)'
              : 'rgba(255, 174, 140, 0.62)',
          }}
        />
        <div
          className="aura-aurora-blob absolute -bottom-28 right-[-4%] h-[500px] w-[500px] rounded-full blur-[110px]"
          style={{
            animationDelay: '4s',
            background: isDarkActive
              ? 'rgba(130, 82, 206, 0.32)'
              : 'rgba(196, 152, 246, 0.56)',
          }}
        />
        <div
          className="aura-aurora-blob absolute left-[34%] -top-28 h-[380px] w-[380px] rounded-full blur-[100px]"
          style={{
            animationDelay: '8s',
            background: isDarkActive
              ? 'rgba(56, 128, 176, 0.2)'
              : 'rgba(255, 255, 255, 0.85)',
          }}
        />
      </div>

      {/* Main Layout Shell: Floating Glass Rail (Desktop) + Airy Workspace */}
      <div
        className={`relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 gap-5 ${
          isInsideDeep ? '' : 'px-3.5 py-3.5 sm:px-6 sm:py-5 lg:px-7 lg:py-6'
        }`}
      >
        {/* Desktop Floating Frosted Glass Sidebar Rail (Sense UI Signature) */}
        {!isInsideDeep && (
          <aside className="hidden lg:flex lg:w-[248px] lg:shrink-0 lg:flex-col">
            <div className="aura-glass sticky top-6 flex flex-1 max-h-[calc(100dvh-3rem)] flex-col justify-between rounded-[30px] p-5">
              <div className="space-y-6">
                {/* Glowing Coral-Pearl Orb Brand Mark */}
                <button
                  type="button"
                  onClick={() => handleScreenTap('home')}
                  className="flex w-full items-center gap-3 rounded-2xl px-1 py-1 text-left transition-transform hover:scale-[1.01]"
                >
                  <span className="aura-orb h-9 w-9 shrink-0 rounded-full" aria-hidden="true" />
                  <span className="text-[17px] font-bold tracking-tight text-[#1e1d26] dark:text-white whitespace-nowrap truncate">
                    Study All in 1
                  </span>
                </button>

                {/* General Navigation Group */}
                <nav aria-label="Aura primary navigation" className="space-y-1.5">
                  <div className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-[#7a7688] dark:text-[#9c97b0]">
                    GENERAL
                  </div>
                  {sidebarGeneral.map((item) => {
                    const Icon = item.icon;
                    const active = activeScreen === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleScreenTap(item.id)}
                        className={`flex min-h-[44px] w-full items-center gap-3 rounded-full px-3.5 py-2.5 text-sm transition-all whitespace-nowrap ${
                          active
                            ? 'aura-glass-strong font-bold text-[#1e1d26] dark:text-white'
                            : 'font-medium text-[#524f60] hover:bg-white/45 hover:text-[#1e1d26] dark:text-[#b7b3c9] dark:hover:bg-white/10 dark:hover:text-white'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active
                              ? 'text-[#f1724d] dark:text-[#ff9a7a]'
                              : 'text-[#6c687c] dark:text-[#9c97b0]'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Bottom Others Group */}
              <div className="mt-6 border-t border-white/60 pt-5 dark:border-white/12">
                <div className="px-3 pb-1.5 text-[11px] font-semibold tracking-wider text-[#7a7688] dark:text-[#9c97b0]">
                  OTHERS
                </div>
                <div className="space-y-1">
                  {sidebarOthers.map((item) => {
                    const Icon = item.icon;
                    const active = activeScreen === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleScreenTap(item.id)}
                        className={`flex min-h-[42px] w-full items-center gap-3 rounded-full px-3.5 py-2 text-sm transition-all whitespace-nowrap ${
                          active
                            ? 'aura-glass-strong font-bold text-[#1e1d26] dark:text-white'
                            : 'font-medium text-[#524f60] hover:bg-white/45 hover:text-[#1e1d26] dark:text-[#b7b3c9] dark:hover:bg-white/10 dark:hover:text-white'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active
                              ? 'text-[#f1724d] dark:text-[#ff9a7a]'
                              : 'text-[#6c687c] dark:text-[#9c97b0]'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>
        )}

        {/* Right Main Content Column */}
        <div className={`flex min-w-0 flex-1 flex-col ${isInsideDeep ? '' : 'pb-24 lg:pb-6'}`}>
          {/* Top Floating Liquid Glass Pill Tabs & Controls */}
          {!isInsideDeep && (
            <header className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-5">
              {/* Mobile Orb Brand + Scrollable Liquid Glass Pill Tabs */}
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleScreenTap('home')}
                  aria-label="Go to Aura Dashboard"
                  className="aura-orb h-9 w-9 shrink-0 rounded-full lg:hidden"
                />

                <div
                  role="tablist"
                  aria-label="Subject switcher"
                  className="aura-glass-dock no-scrollbar flex min-w-0 items-center gap-1 overflow-x-auto rounded-full p-1"
                >
                  {topPills.map((pill) => {
                    const active = activeScreen === pill.id;
                    return (
                      <button
                        key={pill.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleScreenTap(pill.id)}
                        className={`min-h-[36px] shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap sm:px-4 sm:text-[13px] ${
                          active
                            ? 'bg-[#121629] text-white shadow-sm dark:bg-white dark:text-[#121629]'
                            : 'text-[#444253] hover:text-[#1e1d26] dark:text-[#cfcce0] dark:hover:text-white'
                        }`}
                      >
                        {pill.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Utility Capsules: Search + Trophy Progress + Theme */}
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPaletteOpen(true)}
                  aria-label="Search study materials"
                  className="aura-glass flex min-h-[40px] items-center gap-2 rounded-full px-3 text-xs font-medium text-[#524f60] transition-transform hover:scale-[1.03] dark:text-[#cfcce0] sm:w-[190px] sm:px-4"
                >
                  <Search className="h-4 w-4 shrink-0" />
                  <span className="hidden sm:inline truncate">Search...</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleScreenTap(activeScreen === 'progress' ? 'home' : 'progress')}
                  aria-label="Study progress"
                  className={`flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-xs font-bold tabular-nums transition-transform hover:scale-[1.03] whitespace-nowrap shrink-0 ${
                    activeScreen === 'progress'
                      ? 'aura-liquid-pill-active'
                      : 'aura-glass text-[#1e1d26] dark:text-white'
                  }`}
                >
                  <Trophy
                    className={`h-3.5 w-3.5 shrink-0 ${
                      activeScreen === 'progress' ? 'text-white' : 'text-[#f1724d]'
                    }`}
                  />
                  <span>{overallPercent}%</span>
                </button>

                <button
                  type="button"
                  onClick={() => onChangeTheme(isDarkActive ? 'light' : 'dark')}
                  aria-label={isDarkActive ? 'Switch to light mode' : 'Switch to dark mode'}
                  className="aura-glass flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#1e1d26] transition-transform hover:scale-[1.05] dark:text-white"
                >
                  {isDarkActive ? (
                    <Sun className="h-4 w-4 text-amber-300" />
                  ) : (
                    <Moon className="h-4 w-4 text-[#5d5488]" />
                  )}
                </button>
              </div>
            </header>
          )}

          {/* Active Screen Stage */}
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
              <div className="aura-enter">
                <ProgressView statsByQuiz={statsByQuiz} onJumpToQuiz={onJumpToQuiz} />
              </div>
            ) : activeScreen === 'developer' ? (
              <div className="aura-enter">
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
              /* SENSE-INSPIRED LIQUID GLASS BENTO DASHBOARD */
              <div className="aura-enter grid flex-1 grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
                {/* Floating Resume Player Capsule (Top Full Width) */}
                <button
                  type="button"
                  onClick={() => {
                    onSyncStats();
                    onOpenViewer({ kind: 'quiz', quizId: continueModule.mod.id });
                  }}
                  className="aura-glass aura-liquid-shimmer aura-liquid-delay-1 flex items-center gap-3.5 rounded-full p-2.5 pr-3.5 text-left md:col-span-12"
                >
                  <span className="aura-wash-math flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-white/85">
                    <BookOpenCheck className="h-5 w-5 text-[#22243a]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-bold text-[#1e1d26] dark:text-white">
                      {continueModule.mod.title}
                    </div>
                    <div className="truncate text-xs text-[#5d5b6c] dark:text-[#b0acc2] tabular-nums">
                      {continueModule.isBatch
                        ? `Active Batch · ${continueModule.stats.activeBatchPos}/${continueModule.stats.activeBatchTotal}`
                        : `${continueModule.stats.answered}/${continueModule.mod.totalQuestions} Qs · ${continueModule.stats.remaining} left`}
                    </div>
                  </div>
                  <span className="aura-glass-strong flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#f1724d]">
                    <Play className="h-4 w-4 fill-current" />
                  </span>
                </button>

                {/* Primary Pair: English & Bangla Painted Aurora Cards */}
                <button
                  type="button"
                  onClick={() => handleScreenTap('english')}
                  className="aura-media-frame aura-wash-english aura-liquid-delay-2 group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[28px] p-5 text-left sm:p-6 md:col-span-6"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-[#312645]/80 tabular-nums">
                      3 Chapters · {englishStats.total} Qs
                    </span>
                    <ProgressRing percent={englishStats.completion} size={36} strokeWidth={3.5} />
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <div className="text-2xl font-bold tracking-tight text-[#1e1829]">
                        English
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#3b2f52]/80">
                        Grammar, Preposition &amp; Gerund
                      </div>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/85 text-[#f1724d] shadow-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleScreenTap('bangla')}
                  className="aura-media-frame aura-wash-bangla aura-liquid-delay-3 group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[28px] p-5 text-left sm:p-6 md:col-span-6"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-[#233b30]/80 tabular-nums">
                      সন্ধি + বোর্ড বই · {banglaStats.total} Qs
                    </span>
                    <ProgressRing percent={banglaStats.completion} size={36} strokeWidth={3.5} />
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <div className="text-2xl font-bold tracking-tight text-[#1b2e26]">
                        Bangla
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#2d4a3d]/80">
                        বাংলা ব্যাকরণ ও সাহিত্য
                      </div>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/85 text-[#0f766e] shadow-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                {/* Bottom Balanced Trio: Math / Mental / P2A Guide */}
                <button
                  type="button"
                  onClick={() => handleScreenTap('math')}
                  className="aura-media-frame aura-wash-math aura-liquid-delay-4 group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[28px] p-5 text-left md:col-span-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-[#1e2748]/80 tabular-nums">
                      {mathStats.total} Qs
                    </span>
                    <ProgressRing percent={mathStats.completion} size={34} strokeWidth={3.5} />
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <div className="text-xl font-bold tracking-tight text-[#18203c]">
                        Math
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#2c3861]/80">
                        সূচক, লগারিদম &amp; Bank
                      </div>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/85 text-[#4338ca] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleScreenTap('mental')}
                  className="aura-media-frame aura-wash-mental aura-liquid-delay-5 group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[28px] p-5 text-left md:col-span-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-[#333c32]/80 tabular-nums">
                      {mentalStats.total} Qs
                    </span>
                    <ProgressRing percent={mentalStats.completion} size={34} strokeWidth={3.5} />
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <div className="text-xl font-bold tracking-tight text-[#212a22]">
                        Mental Ability
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#3b483b]/80">
                        {mentalStats.completion}% done
                      </div>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/85 text-[#2d4a3d] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleScreenTap('p2a')}
                  className="aura-media-frame aura-wash-p2a aura-liquid-delay-1 group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[28px] p-5 text-left md:col-span-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-[#472235]/80 tabular-nums">
                      {P2A_SUBJECTS.length} Subjects · 200 Marks
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/80 text-[#b45309]">
                      <ListOrdered className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <div className="text-xl font-bold tracking-tight text-[#2d1724]">
                        P2A Guide
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#4c283b]/80 tabular-nums">
                        {P2A_TOTAL_CONCEPTS} concepts · {P2A_TOTAL_QUESTIONS} Qs
                      </div>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/85 text-[#be123c] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                {/* Full-Width Model Test 100 Marks Showcase Card */}
                <button
                  type="button"
                  onClick={() => handleScreenTap('exam')}
                  className="aura-glass aura-liquid-shimmer aura-liquid-delay-2 group flex flex-col justify-between gap-4 rounded-[28px] p-5 text-left sm:flex-row sm:items-center sm:p-6 md:col-span-12"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="aura-wash-math flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-white/85 text-[#d95b3d]">
                      <ClipboardCheck className="h-6 w-6" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#d95b3d] dark:text-[#ff9a7a] tabular-nums">
                        FULL SYLLABUS · {modelTestSummary.totalTests} MODEL TESTS · SHUFFLED
                      </div>
                      <div className="mt-0.5 text-xl font-bold tracking-tight text-[#1e1d26] dark:text-white">
                        100 Marks Model Test Series (Model Test 1, 2, 3...)
                      </div>
                      <p className="mt-0.5 text-xs text-[#5d5b6c] dark:text-[#b7b3c9] tabular-nums">
                        Every topic included · Non-repeating unanswered Qs · {modelTestSummary.unansweredPool} unanswered in pool · {modelTestSummary.completed} completed
                      </p>
                    </div>
                  </div>
                  <span className="aura-glass-strong inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full px-4 text-xs font-bold text-[#1e1d26] transition-transform group-hover:translate-x-0.5 dark:text-white sm:self-auto">
                    <span>Open Tests</span>
                    <ArrowUpRight className="h-4 w-4 text-[#f1724d]" />
                  </span>
                </button>
              </div>
            ) : subjectContent ? (
              /* INSIDE SUBJECT / PART / TOPIC: BESPOKE AURA LIQUID GLASS GALLERY */
              <div className="aura-enter space-y-5">
                {/* Floating Glass Breadcrumb Bar */}
                <div className="aura-glass flex flex-wrap items-center gap-2 rounded-full px-3 py-2">
                  {subjectContent.onBack && (
                    <button
                      type="button"
                      onClick={subjectContent.onBack}
                      className="aura-glass-strong inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-[#1e1d26] transition-transform hover:scale-[1.03] dark:text-white whitespace-nowrap shrink-0"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Back</span>
                    </button>
                  )}
                  <nav aria-label="Aura folder path" className="flex flex-wrap items-center gap-1 text-xs">
                    {subjectContent.breadcrumbs.map((seg, idx) => {
                      const isLast = idx === subjectContent.breadcrumbs.length - 1;
                      return (
                        <React.Fragment key={`${seg.label}-${idx}`}>
                          {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#878399]" />}
                          {seg.onClick && !isLast ? (
                            <button
                              type="button"
                              onClick={seg.onClick}
                              className="rounded-full px-2 py-1 font-medium text-[#d95b3d] hover:underline dark:text-[#ff9a7a] whitespace-nowrap"
                            >
                              {seg.label}
                            </button>
                          ) : (
                            <span
                              className={`px-2 py-1 whitespace-nowrap ${
                                isLast
                                  ? 'font-bold text-[#1e1d26] dark:text-white'
                                  : 'text-[#6c687c] dark:text-[#a8a3bb]'
                              }`}
                            >
                              {seg.label}
                            </span>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </nav>
                </div>

                {/* Subject / Topic Aura Hero Strip */}
                <div className="aura-glass aura-dot-grid flex flex-col gap-4 rounded-[28px] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#d95b3d] dark:text-[#ff9a7a]">
                      {subjectContent.kicker}
                    </div>
                    <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#1e1d26] sm:text-3xl dark:text-white [text-wrap:balance]">
                      {subjectContent.heading}
                    </h1>
                    <p className="mt-1.5 max-w-2xl text-sm text-[#5d5b6c] dark:text-[#b7b3c9]">
                      {subjectContent.lead}
                    </p>
                  </div>

                  {subjectContent.topicBanner && (
                    <div className="aura-glass-strong flex shrink-0 items-center gap-3.5 self-start rounded-full px-4 py-2.5 sm:self-auto">
                      <ProgressRing
                        percent={subjectContent.topicBanner.stats.completion}
                        size={44}
                        strokeWidth={4}
                      />
                      <div className="pr-1">
                        <div className="text-sm font-bold tabular-nums text-[#1e1d26] dark:text-white">
                          {subjectContent.topicBanner.stats.answered}/
                          {subjectContent.topicBanner.mod.totalQuestions}
                        </div>
                        <div className="text-[11px] font-medium tabular-nums text-[#5d5b6c] dark:text-[#b0acc2]">
                          {subjectContent.topicBanner.stats.accuracy}% acc ·{' '}
                          {subjectContent.topicBanner.stats.remaining} left
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Empty Shelf OR Aura Glass Card Grid */}
                {subjectContent.emptyState ? (
                  <div className="aura-glass rounded-[28px] p-8 text-center">
                    <div className="aura-orb mx-auto mb-4 h-12 w-12 rounded-full" aria-hidden="true" />
                    <h2 className="text-lg font-bold text-[#1e1d26] dark:text-white">
                      {subjectContent.emptyState.title}
                    </h2>
                    <p className="mx-auto mt-1.5 max-w-md text-sm text-[#5d5b6c] dark:text-[#b7b3c9]">
                      {subjectContent.emptyState.body}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
                    {subjectContent.cards.map((card, idx) => {
                      const Icon = card.icon;
                      const delayClass = `aura-liquid-delay-${(idx % 5) + 1}`;
                      return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={card.onClick}
                          className={`group flex flex-col justify-between gap-5 rounded-[28px] p-5 text-left ${delayClass} ${
                            card.highlight
                              ? `aura-media-frame ${card.washClass}`
                              : 'aura-glass aura-liquid-shimmer hover:-translate-y-1'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span
                              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                                card.highlight
                                  ? 'bg-white/85 text-[#f1724d]'
                                  : `${card.washClass} border-2 border-white/85 text-[#1e1d26]`
                              }`}
                            >
                              <Icon className="h-5 w-5" />
                            </span>

                            <div className="flex items-center gap-2">
                              {typeof card.progressPercent === 'number' && (
                                <ProgressRing
                                  percent={card.progressPercent}
                                  size={34}
                                  strokeWidth={3.5}
                                />
                              )}
                              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/75 text-[#1e1d26] shadow-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:bg-white/15 dark:text-white">
                                <ArrowUpRight className="h-4 w-4" />
                              </span>
                            </div>
                          </div>

                          <div>
                            <div
                              className={`text-xs font-semibold ${
                                card.highlight
                                  ? 'text-[#2b223b]/80'
                                  : 'text-[#d95b3d] dark:text-[#ff9a7a]'
                              }`}
                            >
                              {card.kicker} · {card.meta}
                            </div>
                            <h2
                              className={`mt-1 text-lg font-bold tracking-tight ${
                                card.highlight
                                  ? 'text-[#1c1627]'
                                  : 'text-[#1e1d26] dark:text-white'
                              }`}
                            >
                              {card.title}
                            </h2>
                            <p
                              className={`mt-1 text-xs leading-relaxed ${
                                card.highlight
                                  ? 'text-[#312645]/85'
                                  : 'text-[#5d5b6c] dark:text-[#b7b3c9]'
                              }`}
                            >
                              {card.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : null}
          </main>
        </div>
      </div>

      {/* Mobile Floating Liquid Glass Bottom Pill Dock (exact reference aesthetic) */}
      {!isInsideDeep && (
        <nav
          aria-label="Aura mobile dock"
          className="fixed bottom-3 left-3 right-3 z-40 mx-auto max-w-lg pb-safe lg:hidden"
        >
          <div className="aura-glass-dock no-scrollbar flex items-center justify-between gap-0.5 overflow-x-auto rounded-full p-1.5">
            {mobileDockItems.map((item) => {
              const Icon = item.icon;
              const active = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleScreenTap(item.id)}
                  aria-label={item.label}
                  className={`flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full px-2.5 transition-all whitespace-nowrap ${
                    active
                      ? 'aura-liquid-pill-active px-3.5 text-xs font-bold'
                      : 'text-[#3a3c4e] hover:bg-white/40 dark:text-[#cbc8dc]'
                  }`}
                >
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  {active && <span>{item.label}</span>}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      <StudioCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onExecute={onQuickJump}
      />
    </div>
  );
};
