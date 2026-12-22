import React, { useMemo } from 'react';
import {
  ArrowLeft,
  Binary,
  BookOpen,
  BookOpenCheck,
  BookText,
  Calculator,
  CheckSquare,
  ChevronRight,
  Eye,
  FileText,
  Folder,
  Landmark,
  Layers,
  Play,
  Users,
} from 'lucide-react';
import { getTopicConceptSummary } from '../data/coreConceptGroups';
import { BANGLA_BOOK_2012_METADATA, BANGLA_BOOK_2012_SANDHI } from '../data/banglaBook2012';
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
import { GerundLectureViewer } from './GerundLectureViewer';
import { MathLectureViewer } from './MathLectureViewer';
import { McqStudyViewer } from './McqStudyViewer';
import { NativeQuizViewer } from './NativeQuizViewer';
import { NounLectureViewer } from './NounLectureViewer';
import { ProgressRing } from './ProgressRing';
import { QuizViewer } from './QuizViewer';
import { SandhiLectureViewer } from './SandhiLectureViewer';
import { TopicCoreRulesViewer } from './TopicCoreRulesViewer';

export type StudioSubject = 'english' | 'bangla' | 'math' | 'mental';

export interface StudioFolderPath {
  part: string | null;
  topic: string | null;
}

export type StudioActiveViewer =
  | null
  | { kind: 'study'; quizId: QuizId }
  | { kind: 'core'; quizId: QuizId }
  | { kind: 'quiz'; quizId: QuizId }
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
  | { kind: 'book-2012' };

interface StudioWorkspaceProps {
  subject: StudioSubject;
  folderPath: StudioFolderPath;
  onChangeFolder: (next: StudioFolderPath) => void;
  activeViewer: StudioActiveViewer;
  onOpenViewer: (viewer: StudioActiveViewer) => void;
  statsByQuiz: Record<QuizId, QuizProgressStats>;
  onSyncStats: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

interface StudioExplorerEntry {
  id: string;
  kind: 'folder' | 'file';
  icon?: React.ReactNode;
  title: string;
  subtitle: string;
  rightLabel?: string;
  progressPercent?: number;
  highlight?: boolean;
  onClick: () => void;
}

interface StudioBreadcrumbSegment {
  label: string;
  onClick?: () => void;
}

export const StudioWorkspace: React.FC<StudioWorkspaceProps> = ({
  subject,
  folderPath,
  onChangeFolder,
  activeViewer,
  onOpenViewer,
  statsByQuiz,
  onSyncStats,
  isDarkActive,
  onToggleTheme,
}) => {
  const activeBatches = useMemo(
    () =>
      ALL_QUIZ_MODULES.filter((m) => statsByQuiz[m.id].hasActiveBatch).map((m) => ({
        mod: m,
        stats: statsByQuiz[m.id],
      })),
    [statsByQuiz]
  );

  // Build hierarchical PC-folder view data for the active subject & path
  const viewData = useMemo<{
    eyebrow: string;
    heading: string;
    lead: string;
    breadcrumbs: StudioBreadcrumbSegment[];
    onBack?: () => void;
    entries: StudioExplorerEntry[];
    emptyShelf?: { title: string; subtitle: string; body: string };
    topicBanner?: { mod: QuizModuleMeta; stats: QuizProgressStats };
  }>(() => {
    const pctForModules = (mods: QuizModuleMeta[]) => {
      const total = mods.reduce((s, m) => s + m.totalQuestions, 0);
      const ans = mods.reduce((s, m) => s + statsByQuiz[m.id].answered, 0);
      return total > 0 ? Math.round((ans / total) * 100) : 0;
    };

    const buildTopicFiles = (mod: QuizModuleMeta): StudioExplorerEntry[] => {
      const st = statsByQuiz[mod.id];
      const coreCount = getTopicConceptSummary(mod.id).totalConcepts;
      const files: StudioExplorerEntry[] = [];

      if (mod.id === 'gerund-participle') {
        files.push({
          id: 'lecture',
          kind: 'file',
          icon: <BookText className="h-4 w-4" />,
          title: 'Rules & Notes',
          subtitle: '7 positions, infinitive, comparison table & tricks',
          rightLabel: 'Notes',
          onClick: () => onOpenViewer({ kind: 'lecture', quizId: 'gerund-participle' }),
        });
      } else if (mod.id === 'noun-determiner-article-number') {
        files.push({
          id: 'lecture',
          kind: 'file',
          icon: <BookText className="h-4 w-4" />,
          title: 'Rules & Notes',
          subtitle: 'Noun kinds, PAD trick, Determiners, Articles & Number plurals',
          rightLabel: 'Lecture',
          onClick: () => onOpenViewer({ kind: 'lecture', quizId: 'noun-determiner-article-number' }),
        });
      } else if (mod.id === 'sandhi') {
        files.push(
          {
            id: 'lecture',
            kind: 'file',
            icon: <BookText className="h-4 w-4" />,
            title: 'Lecture · লেকচার',
            subtitle: 'স্বর, ব্যঞ্জন, বিসর্গ ও নিপাতনে সিদ্ধ সন্ধি + গুরুত্ব ১–৩',
            rightLabel: 'Lecture',
            onClick: () => onOpenViewer({ kind: 'lecture', quizId: 'sandhi' }),
          },
          {
            id: 'book-2012',
            kind: 'file',
            icon: <BookOpen className="h-4 w-4" />,
            title: `${BANGLA_BOOK_2012_METADATA.partTitle} · বোর্ড বই`,
            subtitle: `${BANGLA_BOOK_2012_METADATA.classAndYear} · ${BANGLA_BOOK_2012_SANDHI.pageRange}`,
            rightLabel: 'বোর্ড বই',
            onClick: () => onOpenViewer({ kind: 'book-2012' }),
          }
        );
      } else if (
        mod.id === 'math-exponent' ||
        mod.id === 'bank-math-exponent' ||
        mod.id === 'math-logarithm'
      ) {
        files.push({
          id: 'lecture',
          kind: 'file',
          icon: <BookText className="h-4 w-4" />,
          title:
            mod.id === 'math-exponent' || mod.id === 'math-logarithm'
              ? 'Lecture · লেকচার'
              : 'Lecture · Working Tools',
          subtitle:
            mod.id === 'math-exponent'
              ? '১৫টি মৌলিক সূত্র, পাওয়ার চার্ট ও সমাধান কৌশল'
              : mod.id === 'math-logarithm'
                ? '৯টি মূল সূত্র, প্রয়োজনীয় শর্তাবলি ও সমাধান কৌশল'
                : 'Index laws, K-method, reciprocal identities & BIBM patterns',
          rightLabel: 'Lecture',
          onClick: () =>
            onOpenViewer({
              kind: 'lecture',
              quizId: mod.id as 'math-exponent' | 'bank-math-exponent' | 'math-logarithm',
            }),
        });
      }

      files.push(
        {
          id: 'study',
          kind: 'file',
          icon: <Eye className="h-4 w-4" />,
          title: `MCQ Study (${mod.totalQuestions} Qs)`,
          subtitle: 'Tap any question to reveal answer, explanation & exam citations',
          rightLabel: 'Study',
          onClick: () => onOpenViewer({ kind: 'study', quizId: mod.id }),
        },
        {
          id: 'core',
          kind: 'file',
          icon: <Layers className="h-4 w-4" />,
          title:
            mod.subject === 'math'
              ? `Core Formulas (${coreCount})`
              : mod.subject === 'mental-ability'
                ? `Core Patterns (${coreCount})`
                : mod.subject === 'bangla'
                  ? `মূল সূত্র (${coreCount})`
                  : `Core Rules (${coreCount})`,
          subtitle: `${mod.totalQuestions} MCQs grouped into ${coreCount} core ${
            mod.subject === 'math' ? 'formulas' : mod.subject === 'mental-ability' ? 'patterns' : 'rules'
          }`,
          rightLabel: 'Core',
          onClick: () => onOpenViewer({ kind: 'core', quizId: mod.id }),
        },
        {
          id: 'quiz',
          kind: 'file',
          icon: <CheckSquare className="h-4 w-4" />,
          title: st.hasActiveBatch
            ? `Resume Practice Quiz (${st.activeBatchPos}/${st.activeBatchTotal})`
            : `Practice Quiz (${mod.totalQuestions} Qs)`,
          subtitle: `${st.answered}/${mod.totalQuestions} answered · ${st.accuracy}% accuracy · ${st.remaining} left`,
          rightLabel: st.hasActiveBatch ? 'Resume' : 'Start Quiz',
          progressPercent: st.completion,
          highlight: true,
          onClick: () => {
            onSyncStats();
            onOpenViewer({ kind: 'quiz', quizId: mod.id });
          },
        }
      );

      return files;
    };

    if (subject === 'english') {
      const part = folderPath.part as null | 'grammar' | 'literature';
      const topic = folderPath.topic;
      if (part === null) {
        return {
          eyebrow: 'SUBJECT 01 · ARCHIVE DESK',
          heading: 'English',
          lead: 'Open a folder in numbered order to browse grammar topics or literature.',
          breadcrumbs: [{ label: 'English' }],
          entries: [
            {
              id: 'grammar',
              kind: 'folder',
              icon: <BookOpenCheck className="h-4 w-4" />,
              title: 'Grammar',
              subtitle: 'Preposition, Sentence Transformation & Gerund and Participle',
              rightLabel: '3 folders',
              progressPercent: pctForModules(ENGLISH_GRAMMAR_MODULES),
              onClick: () => onChangeFolder({ part: 'grammar', topic: null }),
            },
            {
              id: 'literature',
              kind: 'folder',
              icon: <BookText className="h-4 w-4" />,
              title: 'Literature',
              subtitle: 'English Literature periods, authors & works',
              rightLabel: 'Empty',
              onClick: () => onChangeFolder({ part: 'literature', topic: null }),
            },
          ],
        };
      }
      if (part === 'literature') {
        return {
          eyebrow: 'SUBJECT 01 · LITERATURE',
          heading: 'English Literature',
          lead: 'Folder shelf prepared for periods, authors, and literary works.',
          breadcrumbs: [
            { label: 'English', onClick: () => onChangeFolder({ part: null, topic: null }) },
            { label: 'Literature' },
          ],
          onBack: () => onChangeFolder({ part: null, topic: null }),
          entries: [],
          emptyShelf: {
            title: 'Literature Shelf',
            subtitle: '02 · English Literature',
            body: 'No files inside yet. Ready whenever you add English Literature lectures or MCQ decks.',
          },
        };
      }
      if (topic === null) {
        return {
          eyebrow: 'SUBJECT 01 · GRAMMAR',
          heading: 'Grammar',
          lead: 'Select a grammar topic folder to view its files.',
          breadcrumbs: [
            { label: 'English', onClick: () => onChangeFolder({ part: null, topic: null }) },
            { label: 'Grammar' },
          ],
          onBack: () => onChangeFolder({ part: null, topic: null }),
          entries: ENGLISH_GRAMMAR_MODULES.map((m) => ({
            id: m.id,
            kind: 'folder',
            icon:
              m.id === 'gerund-participle' || m.id === 'noun-determiner-article-number' ? (
                <Layers className="h-4 w-4" />
              ) : m.id === 'sentence' ? (
                <FileText className="h-4 w-4" />
              ) : (
                <BookOpenCheck className="h-4 w-4" />
              ),
            title: m.title,
            subtitle: `${m.source} · ${m.totalQuestions} Qs${m.hasLecture ? ' · Notes' : ''}`,
            rightLabel: `${statsByQuiz[m.id].answered}/${m.totalQuestions}`,
            progressPercent: statsByQuiz[m.id].completion,
            onClick: () => onChangeFolder({ part: 'grammar', topic: m.id }),
          })),
        };
      }
      const mod =
        ENGLISH_GRAMMAR_MODULES.find((m) => m.id === topic) ?? ENGLISH_GRAMMAR_MODULES[0];
      return {
        eyebrow: `ENGLISH GRAMMAR · ${mod.source.toUpperCase()}`,
        heading: mod.title,
        lead: mod.subtitle,
        breadcrumbs: [
          { label: 'English', onClick: () => onChangeFolder({ part: null, topic: null }) },
          { label: 'Grammar', onClick: () => onChangeFolder({ part: 'grammar', topic: null }) },
          { label: mod.shortTitle },
        ],
        onBack: () => onChangeFolder({ part: 'grammar', topic: null }),
        topicBanner: { mod, stats: statsByQuiz[mod.id] },
        entries: buildTopicFiles(mod),
      };
    }

    if (subject === 'bangla') {
      const part = folderPath.part as null | 'bekoron' | 'sahitto';
      const topic = folderPath.topic;
      const sandhiMod = BANGLA_BEKORON_MODULES[0];
      if (part === null) {
        return {
          eyebrow: 'SUBJECT 02 · বাংলা ডেস্ক',
          heading: 'Bangla (বাংলা)',
          lead: 'একটি ফোল্ডার খুলুন: বাংলা ব্যাকরণ অথবা বাংলা সাহিত্য।',
          breadcrumbs: [{ label: 'Bangla' }],
          entries: [
            {
              id: 'bekoron',
              kind: 'folder',
              icon: <BookOpen className="h-4 w-4" />,
              title: 'বাংলা ব্যাকরণ (Bangla Bekoron)',
              subtitle: 'সন্ধি লেকচার, নবম-দশম বোর্ড বই (২০১২), মূল সূত্র ও ২১৬ প্রশ্ন',
              rightLabel: '1 folder',
              progressPercent: statsByQuiz.sandhi.completion,
              onClick: () => onChangeFolder({ part: 'bekoron', topic: null }),
            },
            {
              id: 'sahitto',
              kind: 'folder',
              icon: <BookText className="h-4 w-4" />,
              title: 'বাংলা সাহিত্য (Bangla Sahitto)',
              subtitle: 'প্রাচীন, মধ্য ও আধুনিক যুগ',
              rightLabel: 'Empty',
              onClick: () => onChangeFolder({ part: 'sahitto', topic: null }),
            },
          ],
        };
      }
      if (part === 'sahitto') {
        return {
          eyebrow: 'SUBJECT 02 · বাংলা সাহিত্য',
          heading: 'বাংলা সাহিত্য',
          lead: 'সাহিত্য অধ্যায় ও প্রশ্ন যোগ করার জন্য প্রস্তুত।',
          breadcrumbs: [
            { label: 'Bangla', onClick: () => onChangeFolder({ part: null, topic: null }) },
            { label: 'বাংলা সাহিত্য' },
          ],
          onBack: () => onChangeFolder({ part: null, topic: null }),
          entries: [],
          emptyShelf: {
            title: 'বাংলা সাহিত্য শেলফ',
            subtitle: '02 · বাংলা সাহিত্য',
            body: 'এই ফোল্ডারে এখনো কোনো অধ্যায় যোগ করা হয়নি।',
          },
        };
      }
      if (topic === null) {
        return {
          eyebrow: 'SUBJECT 02 · বাংলা ব্যাকরণ',
          heading: 'বাংলা ব্যাকরণ',
          lead: 'অধ্যায় নির্বাচন করুন।',
          breadcrumbs: [
            { label: 'Bangla', onClick: () => onChangeFolder({ part: null, topic: null }) },
            { label: 'বাংলা ব্যাকরণ' },
          ],
          onBack: () => onChangeFolder({ part: null, topic: null }),
          entries: [
            {
              id: sandhiMod.id,
              kind: 'folder',
              icon: <BookOpen className="h-4 w-4" />,
              title: sandhiMod.title,
              subtitle: `${sandhiMod.source} · ${sandhiMod.totalQuestions} Qs + বোর্ড বই`,
              rightLabel: '5 files',
              progressPercent: statsByQuiz.sandhi.completion,
              onClick: () => onChangeFolder({ part: 'bekoron', topic: sandhiMod.id }),
            },
          ],
        };
      }
      return {
        eyebrow: `বাংলা ব্যাকরণ · ${sandhiMod.source}`,
        heading: sandhiMod.title,
        lead: sandhiMod.subtitle,
        breadcrumbs: [
          { label: 'Bangla', onClick: () => onChangeFolder({ part: null, topic: null }) },
          { label: 'বাংলা ব্যাকরণ', onClick: () => onChangeFolder({ part: 'bekoron', topic: null }) },
          { label: 'সন্ধি' },
        ],
        onBack: () => onChangeFolder({ part: 'bekoron', topic: null }),
        topicBanner: { mod: sandhiMod, stats: statsByQuiz[sandhiMod.id] },
        entries: buildTopicFiles(sandhiMod),
      };
    }

    if (subject === 'math') {
      const part = folderPath.part as null | 'math' | 'bank-math';
      const topic = folderPath.topic;
      const mathMod = MATH_MODULES[0];
      const logMod = MATH_MODULES[1];
      const bankMod = BANK_MATH_MODULES[0];
      if (part === null) {
        return {
          eyebrow: 'SUBJECT 03 · QUANTITATIVE DESK',
          heading: 'Math & Bank Math',
          lead: 'Open a folder: General Math or Bank Math.',
          breadcrumbs: [{ label: 'Math' }],
          entries: [
            {
              id: 'math',
              kind: 'folder',
              icon: <Calculator className="h-4 w-4" />,
              title: 'Math (সাধারণ গণিত)',
              subtitle: `সূচক (Exponent) ও লগারিদম (Logarithm) · ${mathMod.totalQuestions + logMod.totalQuestions} Qs`,
              rightLabel: '2 folders',
              progressPercent: pctForModules(MATH_MODULES),
              onClick: () => onChangeFolder({ part: 'math', topic: null }),
            },
            {
              id: 'bank-math',
              kind: 'folder',
              icon: <Landmark className="h-4 w-4" />,
              title: 'Bank Math',
              subtitle: `Exponent Working Tools & Analysis · ${bankMod.totalQuestions} Qs`,
              rightLabel: '1 folder',
              progressPercent: statsByQuiz['bank-math-exponent'].completion,
              onClick: () => onChangeFolder({ part: 'bank-math', topic: null }),
            },
          ],
        };
      }
      const isGeneral = part === 'math';
      const partModules = isGeneral ? MATH_MODULES : BANK_MATH_MODULES;
      const partLabel = isGeneral ? 'সাধারণ গণিত' : 'Bank Math';
      if (topic === null) {
        return {
          eyebrow: `SUBJECT 03 · ${partLabel.toUpperCase()}`,
          heading: partLabel,
          lead: 'Select a chapter folder to open lecture, MCQ study, core formulas, or quiz.',
          breadcrumbs: [
            { label: 'Math', onClick: () => onChangeFolder({ part: null, topic: null }) },
            { label: partLabel },
          ],
          onBack: () => onChangeFolder({ part: null, topic: null }),
          entries: partModules.map((m) => ({
            id: m.id,
            kind: 'folder',
            icon: isGeneral ? (
              <Calculator className="h-4 w-4" />
            ) : (
              <Landmark className="h-4 w-4" />
            ),
            title: m.title,
            subtitle: `${m.source} · ${m.totalQuestions} Qs`,
            rightLabel: '4 files',
            progressPercent: statsByQuiz[m.id].completion,
            onClick: () => onChangeFolder({ part, topic: m.id }),
          })),
        };
      }
      const activeMod = partModules.find((m) => m.id === topic) ?? partModules[0];
      return {
        eyebrow: `${partLabel.toUpperCase()} · ${activeMod.source.toUpperCase()}`,
        heading: activeMod.title,
        lead: activeMod.subtitle,
        breadcrumbs: [
          { label: 'Math', onClick: () => onChangeFolder({ part: null, topic: null }) },
          { label: partLabel, onClick: () => onChangeFolder({ part, topic: null }) },
          { label: activeMod.shortTitle },
        ],
        onBack: () => onChangeFolder({ part, topic: null }),
        topicBanner: { mod: activeMod, stats: statsByQuiz[activeMod.id] },
        entries: buildTopicFiles(activeMod),
      };
    }

    // Mental Ability (Root -> 2 Chapters -> Files)
    const chapterId = folderPath.topic ?? folderPath.part;
    if (!chapterId) {
      return {
        eyebrow: 'SUBJECT 04 · REASONING LAB',
        heading: 'Mental Ability',
        lead: 'Select a chapter folder to browse MCQ study, core patterns, and practice quiz.',
        breadcrumbs: [{ label: 'Mental Ability' }],
        entries: MENTAL_ABILITY_MODULES.map((m) => ({
          id: m.id,
          kind: 'folder',
          icon: m.id === 'mental-coding' ? <Binary className="h-4 w-4" /> : <Users className="h-4 w-4" />,
          title: m.title,
          subtitle: `${m.source} · ${m.totalQuestions} Qs`,
          rightLabel: '3 files',
          progressPercent: statsByQuiz[m.id].completion,
          onClick: () => onChangeFolder({ part: m.id, topic: m.id }),
        })),
      };
    }
    const chapterMod =
      MENTAL_ABILITY_MODULES.find((m) => m.id === chapterId) ?? MENTAL_ABILITY_MODULES[0];
    return {
      eyebrow: `MENTAL ABILITY · ${chapterMod.source.toUpperCase()}`,
      heading: chapterMod.title,
      lead: chapterMod.subtitle,
      breadcrumbs: [
        { label: 'Mental Ability', onClick: () => onChangeFolder({ part: null, topic: null }) },
        { label: chapterMod.shortTitle },
      ],
      onBack: () => onChangeFolder({ part: null, topic: null }),
      topicBanner: { mod: chapterMod, stats: statsByQuiz[chapterMod.id] },
      entries: buildTopicFiles(chapterMod),
    };
  }, [folderPath.part, folderPath.topic, onChangeFolder, onOpenViewer, onSyncStats, statsByQuiz, subject]);

  // Full-page viewer delegation
  if (activeViewer) {
    if (activeViewer.kind === 'book-2012') {
      return (
        <BanglaBook2012Viewer
          onBack={() => {
            onSyncStats();
            onOpenViewer(null);
          }}
          isDarkActive={isDarkActive}
          onToggleTheme={onToggleTheme}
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
            onToggleTheme={onToggleTheme}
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
            onToggleTheme={onToggleTheme}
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
            onToggleTheme={onToggleTheme}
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
          onToggleTheme={onToggleTheme}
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
          onToggleTheme={onToggleTheme}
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
          onToggleTheme={onToggleTheme}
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
          onToggleTheme={onToggleTheme}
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
        onToggleTheme={onToggleTheme}
      />
    );
  }

  return (
    <div className="studio-animate-in mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 lg:py-7">
      {/* Studio Editorial Header */}
      <div className="border-b border-[#d8d3c8] pb-4 dark:border-[#24303a]">
        <div className="font-studio-mono text-[11px] font-semibold tracking-wider text-[#047857] dark:text-[#34d399]">
          {viewData.eyebrow}
        </div>
        <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white [text-wrap:balance]">
              {viewData.heading}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {viewData.lead}
            </p>
          </div>

          {viewData.topicBanner && (
            <div className="studio-surface flex shrink-0 items-center gap-3 self-start rounded-xl px-3.5 py-2.5">
              <ProgressRing
                percent={viewData.topicBanner.stats.completion}
                size={42}
                strokeWidth={4}
              />
              <div>
                <div className="font-studio-mono text-xs font-bold text-slate-900 dark:text-white">
                  {viewData.topicBanner.stats.answered}/
                  {viewData.topicBanner.mod.totalQuestions}
                </div>
                <div className="font-studio-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {viewData.topicBanner.stats.accuracy}% acc ·{' '}
                  {viewData.topicBanner.stats.hardCount} hard
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Studio Breadcrumb Navigation Bar */}
      {viewData.onBack && (
        <div className="studio-surface mt-4 flex flex-wrap items-center gap-2 rounded-xl px-3 py-2">
          <button
            type="button"
            onClick={viewData.onBack}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#d8d3c8] bg-[#f3f1eb] px-2.5 py-1 text-xs font-semibold text-slate-800 transition-colors hover:border-[#047857] hover:text-[#047857] dark:border-[#24303a] dark:bg-[#1a2229] dark:text-slate-200 dark:hover:border-[#34d399] dark:hover:text-[#34d399] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <nav aria-label="Studio folder path" className="flex min-w-0 flex-wrap items-center gap-1 text-xs">
            {viewData.breadcrumbs.map((seg, idx) => {
              const isLast = idx === viewData.breadcrumbs.length - 1;
              return (
                <React.Fragment key={`${seg.label}-${idx}`}>
                  {idx > 0 && (
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500"
                      aria-hidden="true"
                    />
                  )}
                  {seg.onClick && !isLast ? (
                    <button
                      type="button"
                      onClick={seg.onClick}
                      className="font-studio-mono rounded-md px-1.5 py-1 font-medium text-[#047857] transition-colors hover:bg-[#047857]/10 hover:underline dark:text-[#34d399] whitespace-nowrap"
                    >
                      {seg.label}
                    </button>
                  ) : (
                    <span
                      className={`font-studio-mono px-1.5 py-1 whitespace-nowrap ${
                        isLast
                          ? 'font-bold text-slate-900 dark:text-white'
                          : 'text-slate-500 dark:text-slate-400'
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
      )}

      {/* Continue Active Batch Strip */}
      {!viewData.onBack && activeBatches.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#047857]/30 bg-[#047857]/[0.07] px-4 py-3 dark:border-[#34d399]/30 dark:bg-[#10b981]/[0.1]">
          <div className="flex items-center gap-2.5 text-xs font-medium text-slate-800 dark:text-slate-100">
            <Play className="h-4 w-4 shrink-0 text-[#047857] dark:text-[#34d399]" />
            <span>In-progress batches ready to resume:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {activeBatches.map(({ mod, stats }) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => {
                  onSyncStats();
                  onOpenViewer({ kind: 'quiz', quizId: mod.id });
                }}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#047857]/40 bg-[#fffefb] px-3 py-1 text-xs font-semibold text-[#047857] transition-colors hover:bg-[#047857] hover:text-white dark:border-[#34d399]/40 dark:bg-[#12181d] dark:text-[#34d399] dark:hover:bg-[#059669] dark:hover:text-white whitespace-nowrap shrink-0"
              >
                <span>{mod.shortTitle}</span>
                <span className="font-studio-mono text-[11px] opacity-80">
                  {stats.activeBatchPos}/{stats.activeBatchTotal}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Empty Folder Shelf OR Numbered Studio Explorer List */}
      <div className="mt-4">
        {viewData.emptyShelf ? (
          <div className="studio-tactile-card rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">
                <BookText className="h-6 w-6" />
              </div>
              <div>
                <div className="font-studio-mono text-[11px] text-[#047857] dark:text-[#34d399]">
                  {viewData.emptyShelf.subtitle}
                </div>
                <h2 className="font-display mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  {viewData.emptyShelf.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {viewData.emptyShelf.body}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <ol className="studio-surface divide-y divide-[#d8d3c8]/80 overflow-hidden rounded-2xl dark:divide-[#24303a]">
            {viewData.entries.map((entry, idx) => {
              const indexText = String(idx + 1).padStart(2, '0');
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={entry.onClick}
                    className={`flex min-h-[68px] w-full items-center gap-3 px-4 py-3.5 text-left transition-colors sm:gap-4 sm:px-5 ${
                      entry.highlight
                        ? 'bg-[#047857]/[0.07] hover:bg-[#047857]/[0.13] dark:bg-[#10b981]/[0.09] dark:hover:bg-[#10b981]/[0.16]'
                        : 'hover:bg-[#f3f1eb]/85 dark:hover:bg-[#192128]'
                    }`}
                  >
                    <span className="font-studio-mono w-7 shrink-0 text-right text-xs font-semibold text-slate-400 dark:text-slate-500">
                      {indexText}.
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        entry.highlight
                          ? 'bg-gradient-to-br from-[#047857] to-[#0d9488] text-white'
                          : entry.kind === 'folder'
                            ? 'bg-amber-500/12 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300'
                            : 'bg-[#047857]/10 text-[#047857] dark:bg-[#10b981]/15 dark:text-[#34d399]'
                      }`}
                    >
                      {entry.icon ?? <Folder className="h-4 w-4" />}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="text-[15px] font-bold text-slate-900 dark:text-slate-100">
                        {entry.title}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {entry.subtitle}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      {entry.rightLabel && (
                        <span
                          className={`font-studio-mono hidden text-xs font-semibold sm:inline ${
                            entry.highlight
                              ? 'text-[#047857] dark:text-[#34d399]'
                              : 'text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {entry.rightLabel}
                        </span>
                      )}
                      {typeof entry.progressPercent === 'number' && (
                        <ProgressRing percent={entry.progressPercent} size={34} strokeWidth={3.5} />
                      )}
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
};
