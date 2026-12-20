import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  BookText,
  CheckSquare,
  Eye,
  Folder,
  Layers,
  Search,
  X,
} from 'lucide-react';
import { getTopicConceptSummary } from '../data/coreConceptGroups';
import {
  BANGLA_BEKORON_MODULES,
  QuizId,
  QuizProgressStats,
} from '../data/quizzes';
import {
  BANGLA_BOOK_2012_METADATA,
  BANGLA_BOOK_2012_SANDHI,
} from '../data/banglaBook2012';
import { BanglaBook2012Viewer } from './BanglaBook2012Viewer';
import { ExplorerBreadcrumb, ExplorerList, ExplorerRow } from './ExplorerList';
import { McqStudyViewer } from './McqStudyViewer';
import { ProgressRing } from './ProgressRing';
import { QuizViewer } from './QuizViewer';
import { SandhiLectureViewer } from './SandhiLectureViewer';
import { TopicCoreRulesViewer } from './TopicCoreRulesViewer';

export type BanglaPart = 'bekoron' | 'sahitto' | null;
export type BanglaTopicId = 'sandhi' | null;
export type BanglaSubView =
  | 'overview'
  | 'sandhi-lecture'
  | 'sandhi-study'
  | 'sandhi-core'
  | 'sandhi-quiz'
  | 'book-2012-sandhi';

interface BanglaSectionProps {
  part: BanglaPart;
  onChangePart: (part: BanglaPart) => void;
  topic: BanglaTopicId;
  onChangeTopic: (topic: BanglaTopicId) => void;
  subView: BanglaSubView;
  onChangeSubView: (view: BanglaSubView) => void;
  statsByQuiz: Record<QuizId, QuizProgressStats>;
  onSyncStats: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

export const BanglaSection: React.FC<BanglaSectionProps> = ({
  part,
  onChangePart,
  topic,
  onChangeTopic,
  subView,
  onChangeSubView,
  statsByQuiz,
  onSyncStats,
  isDarkActive,
  onToggleTheme,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const sandhiMeta = BANGLA_BEKORON_MODULES[0];
  const sandhiStats = statsByQuiz.sandhi;

  const matchesSearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      sandhiMeta.title.toLowerCase().includes(q) ||
      sandhiMeta.subtitle.toLowerCase().includes(q) ||
      sandhiMeta.source.toLowerCase().includes(q) ||
      BANGLA_BOOK_2012_METADATA.partTitle.toLowerCase().includes(q) ||
      BANGLA_BOOK_2012_METADATA.bengaliBookTitle.toLowerCase().includes(q) ||
      BANGLA_BOOK_2012_SANDHI.title.toLowerCase().includes(q) ||
      'sandhi স্বরসন্ধি ব্যঞ্জনসন্ধি বিসর্গ book 2012 class 9-10 বোর্ড বই অনুশীলনী'.toLowerCase().includes(q)
    );
  }, [sandhiMeta, searchQuery]);

  if (subView === 'sandhi-lecture') {
    return (
      <SandhiLectureViewer
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('sandhi-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'sandhi-study') {
    return (
      <McqStudyViewer
        topic="sandhi"
        title={sandhiMeta.title}
        subtitle={`${sandhiMeta.source} · ${sandhiMeta.totalQuestions} MCQs`}
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('sandhi-quiz');
        }}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'sandhi-core') {
    return (
      <TopicCoreRulesViewer
        topic="sandhi"
        title={sandhiMeta.title}
        subtitle={`${sandhiMeta.source} · ${sandhiMeta.totalQuestions} Qs → মূল সূত্র`}
        modeLabel="মূল সূত্র"
        onBack={() => onChangeSubView('overview')}
        onStartQuiz={() => {
          onSyncStats();
          onChangeSubView('sandhi-quiz');
        }}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'sandhi-quiz') {
    return (
      <QuizViewer
        activeModule={sandhiMeta}
        onBack={() => onChangeSubView('overview')}
        onSyncStats={onSyncStats}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  if (subView === 'book-2012-sandhi') {
    return (
      <BanglaBook2012Viewer
        onBack={() => onChangeSubView('overview')}
        isDarkActive={isDarkActive}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  const sandhiCoreCount = getTopicConceptSummary('sandhi').totalConcepts;

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-4 sm:px-6 lg:py-6">
      {/* Header */}
      <div className="pb-4">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Bangla · 2 parts · বাংলা ব্যাকরণ ({sandhiMeta.totalQuestions} Qs) ও বাংলা সাহিত্য
        </p>
        <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100 [text-wrap:balance]">
          Bangla
        </h1>
      </div>

      {/* Level 1: Root folder list (ONLY 2 parts in list order) */}
      {part === null ? (
        <ExplorerList>
          <ExplorerRow
            index={1}
            kind="folder"
            icon={<Folder className="h-4 w-4" />}
            title="Bangla Bekoron (বাংলা ব্যাকরণ)"
            subtitle={`1 topic · সন্ধি (Sandhi) · ${sandhiMeta.totalQuestions} Qs + বোর্ড বই (২০১২)`}
            rightLabel={`${sandhiMeta.totalQuestions} Qs`}
            progressPercent={sandhiStats.completion}
            onClick={() => {
              onSyncStats();
              onChangeTopic(null);
              onChangePart('bekoron');
            }}
          />
          <ExplorerRow
            index={2}
            kind="folder"
            icon={<Folder className="h-4 w-4" />}
            title="Bangla Sahitto (বাংলা সাহিত্য)"
            subtitle="প্রাচীন, মধ্য ও আধুনিক যুগ · লেকচার ও কুইজের জন্য প্রস্তুত"
            rightLabel="0 items"
            onClick={() => {
              onChangeTopic(null);
              onChangePart('sahitto');
            }}
          />
        </ExplorerList>
      ) : part === 'sahitto' ? (
        <div>
          <ExplorerBreadcrumb
            segments={[
              { label: 'Bangla', onClick: () => onChangePart(null) },
              { label: 'Bangla Sahitto' },
            ]}
            onBack={() => onChangePart(null)}
          />
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-[#262a34] dark:bg-[#1b1e24]">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/12 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300">
                <BookText className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  বাংলা সাহিত্য (Bangla Sahitto)
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  প্রাচীন, মধ্য ও আধুনিক যুগের বাংলা সাহিত্য অংশটি লেকচার ও কুইজ আকারে যুক্ত করার জন্য প্রস্তুত।
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  পরবর্তীতে সাহিত্যের ছবি বা নোট দিলে এখানে লেকচার ও কুইজ যোগ করা হবে।
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : topic === 'sandhi' ? (
        /* Level 3: Inside সন্ধি (5 embedded items in list order) */
        <div>
          <ExplorerBreadcrumb
            segments={[
              {
                label: 'Bangla',
                onClick: () => {
                  onChangeTopic(null);
                  onChangePart(null);
                },
              },
              {
                label: 'Bangla Bekoron',
                onClick: () => onChangeTopic(null),
              },
              { label: sandhiMeta.title },
            ]}
            onBack={() => onChangeTopic(null)}
          />

          <div className="mb-3 flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 sm:px-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
            <div className="min-w-0">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {sandhiMeta.title}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {sandhiMeta.source} ·{' '}
                {sandhiStats.answered > 0
                  ? `${sandhiStats.answered}/${sandhiMeta.totalQuestions} done · ${sandhiStats.accuracy}% accuracy`
                  : `${sandhiMeta.totalQuestions} exam MCQs + বোর্ড বই`}
                {sandhiStats.hardCount > 0 ? ` · ${sandhiStats.hardCount} hard` : ''}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-xs font-semibold tabular-nums text-[#0077CC] dark:text-[#38BDF8]">
                {sandhiStats.remaining} left
              </span>
              <ProgressRing percent={sandhiStats.completion} size={40} strokeWidth={3.5} />
            </div>
          </div>

          <ExplorerList>
            <ExplorerRow
              index={1}
              kind="file"
              icon={<BookText className="h-4 w-4" />}
              title="Lecture · লেকচার"
              subtitle="স্বর, ব্যঞ্জন, বিসর্গ নিয়ম ও গুরুত্ব ১–৩"
              rightLabel="Lecture"
              onClick={() => onChangeSubView('sandhi-lecture')}
            />
            <ExplorerRow
              index={2}
              kind="file"
              icon={<BookOpen className="h-4 w-4" />}
              title={`${BANGLA_BOOK_2012_METADATA.partTitle} · বোর্ড বই`}
              subtitle={`${BANGLA_BOOK_2012_METADATA.classAndYear} · ${BANGLA_BOOK_2012_SANDHI.pageRange}`}
              rightLabel="Book"
              onClick={() => onChangeSubView('book-2012-sandhi')}
            />
            <ExplorerRow
              index={3}
              kind="file"
              icon={<Eye className="h-4 w-4" />}
              title={`MCQ Study (${sandhiMeta.totalQuestions} Qs)`}
              subtitle="উত্তর দেখুন বাটনে ক্লিক করে পড়ুন"
              rightLabel="Study"
              onClick={() => onChangeSubView('sandhi-study')}
            />
            <ExplorerRow
              index={4}
              kind="file"
              icon={<Layers className="h-4 w-4" />}
              title={`Core Rules (${sandhiCoreCount} সূত্র)`}
              subtitle={`${sandhiMeta.totalQuestions} প্রশ্ন → মূল সূত্র ও উদাহরণ`}
              rightLabel={`${sandhiCoreCount} সূত্র`}
              onClick={() => onChangeSubView('sandhi-core')}
            />
            <ExplorerRow
              index={5}
              kind="file"
              icon={<CheckSquare className="h-4 w-4" />}
              title={`Quiz · অনুশীলন (${sandhiMeta.totalQuestions} Qs)`}
              subtitle={
                sandhiStats.hasActiveBatch
                  ? `Resume batch (${sandhiStats.activeBatchPos}/${sandhiStats.activeBatchTotal})`
                  : 'Eminent Bank, BCS 10th–49th & PSC MCQs'
              }
              rightLabel={sandhiStats.hasActiveBatch ? 'Resume' : 'Start Quiz'}
              highlight
              onClick={() => {
                onSyncStats();
                onChangeSubView('sandhi-quiz');
              }}
            />
          </ExplorerList>
        </div>
      ) : (
        /* Level 2: Inside Bangla Bekoron (topic list in order) */
        <div>
          <ExplorerBreadcrumb
            segments={[
              { label: 'Bangla', onClick: () => onChangePart(null) },
              { label: 'Bangla Bekoron' },
            ]}
            onBack={() => onChangePart(null)}
          />

          <div className="relative mb-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search সন্ধি, স্বরসন্ধি, ব্যঞ্জনসন্ধি, বিসর্গ..."
              aria-label="Search Bangla Bekoron topics"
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

          {!matchesSearch ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-8 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
              No Bangla Bekoron topics match &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <ExplorerList>
              <ExplorerRow
                index={1}
                kind="folder"
                icon={<Folder className="h-4 w-4" />}
                title={sandhiMeta.title}
                subtitle={`${sandhiMeta.source} · ${sandhiMeta.totalQuestions} Qs · ${sandhiCoreCount} সূত্র · 5 items inside`}
                rightLabel={`${sandhiStats.remaining} left`}
                progressPercent={sandhiStats.completion}
                onClick={() => {
                  onSyncStats();
                  onChangeTopic('sandhi');
                }}
              />
            </ExplorerList>
          )}
        </div>
      )}
    </section>
  );
};
