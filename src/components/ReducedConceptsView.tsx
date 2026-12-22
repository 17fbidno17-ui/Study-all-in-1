import React, { useCallback, useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Layers,
  Search,
  X,
} from 'lucide-react';
import {
  CoreConceptGroup,
  CoreConceptSubject,
  getSubjectConceptSummary,
  getTopicConceptSummary,
} from '../data/coreConceptGroups';
import { McqTopic, StudyMcqItem } from '../data/mcqBank';
import { getQuizStorageKey } from '../data/quizzes';
import { BookSolutionRenderer } from './BookSolutionRenderer';
import { MathText } from './MathText';

interface ReducedConceptsViewProps {
  subject?: CoreConceptSubject;
  topic?: McqTopic;
  onSyncStats?: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E'];

function readTopicHardMap(topic: McqTopic): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const key = getQuizStorageKey(topic);
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as { hard?: Record<string, boolean> };
    return parsed.hard && typeof parsed.hard === 'object' ? parsed.hard : {};
  } catch {
    return {};
  }
}

function toggleTopicHardFlag(topic: McqTopic, itemNumber: number): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const key = getQuizStorageKey(topic);
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    const hard =
      parsed.hard && typeof parsed.hard === 'object'
        ? { ...(parsed.hard as Record<string, boolean>) }
        : {};
    const idxKey = String(itemNumber - 1);
    const nextVal = !hard[idxKey];
    if (nextVal) {
      hard[idxKey] = true;
    } else {
      delete hard[idxKey];
    }
    parsed.hard = hard;
    window.localStorage.setItem(key, JSON.stringify(parsed));
    return nextVal;
  } catch {
    return false;
  }
}

interface ExampleCardProps {
  item: StudyMcqItem;
  isPrimary?: boolean;
  isRevealed: boolean;
  onToggleReveal: () => void;
  disableIndividualReveal: boolean;
  isHard: boolean;
  onToggleHard: () => void;
  isBangla: boolean;
}

const ExampleMcqBlock: React.FC<ExampleCardProps> = ({
  item,
  isPrimary = false,
  isRevealed,
  onToggleReveal,
  disableIndividualReveal,
  isHard,
  onToggleHard,
  isBangla,
}) => {
  return (
    <div
      className={
        isPrimary
          ? 'rounded-xl border border-slate-200/80 bg-white p-4 dark:border-[#262a34] dark:bg-[#1b1e24]'
          : 'rounded-xl border border-slate-200/70 bg-[#f5f6fa] p-3.5 dark:border-[#262a34] dark:bg-[#111318]'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-[#0099FF] dark:text-[#38BDF8] tabular-nums">
            {isPrimary
              ? isBangla
                ? `মূল উদাহরণ · Q${item.number}`
                : `Main Example · Q${item.number}`
              : `Q${item.number}`}
          </span>
          {item.repeatCount && item.repeatCount >= 2 && (
            <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
              · {isBangla ? `${item.repeatCount}× কমন` : `${item.repeatCount}× Repeated`}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleHard}
            aria-pressed={isHard}
            className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isHard
                ? 'border-amber-500/40 bg-amber-500/12 text-amber-700 dark:border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-300'
                : 'border-slate-200/80 bg-white text-slate-600 hover:border-amber-500/40 hover:text-amber-700 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-300 dark:hover:text-amber-300'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 shrink-0 ${isHard ? 'fill-current' : ''}`} />
            <span>{isHard ? (isBangla ? 'কঠিন' : 'Hard') : isBangla ? 'কঠিন চিহ্ন' : 'Hard'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleReveal}
            disabled={disableIndividualReveal}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isRevealed
                ? 'bg-emerald-500/12 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                : 'bg-[#0099FF]/10 text-[#0077CC] hover:bg-[#0099FF]/18 dark:bg-[#38BDF8]/15 dark:text-[#38BDF8] dark:hover:bg-[#38BDF8]/25'
            } disabled:opacity-60`}
          >
            {isRevealed ? (
              <>
                <EyeOff className="h-3.5 w-3.5 shrink-0" />
                <span>{isBangla ? 'লুকান' : 'Hide'}</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 shrink-0" />
                <span>{isBangla ? 'উত্তর দেখুন' : 'Answer'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {item.exams && item.exams.length > 0 && (
        <div className="mt-1 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
          {item.exams.join(' · ')}
        </div>
      )}

      <div className="mt-2 text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
        <MathText text={item.question} />
      </div>

      <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {item.options.map((opt, oIdx) => {
          const isCorrect = oIdx === item.correctIndex;
          const highlightCorrect = isRevealed && isCorrect;
          return (
            <div
              key={oIdx}
              className={`flex items-start justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs sm:text-[13px] ${
                highlightCorrect
                  ? 'border-emerald-500/40 bg-emerald-500/10 font-semibold text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-200'
                  : 'border-slate-200/70 bg-white text-slate-700 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-200'
              }`}
            >
              <span>
                <span className="mr-1.5 font-bold opacity-75">
                  {OPTION_LABELS[oIdx] ?? oIdx + 1}.
                </span>
                <MathText text={opt} />
              </span>
              {highlightCorrect && (
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
            </div>
          );
        })}
      </div>

      {isRevealed && (item.solutionBlocks || item.explanation) && (
        <div className="mt-2.5 rounded-lg border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs leading-[1.75] text-slate-700 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-200">
          {item.solutionBlocks ? (
            <BookSolutionRenderer blocks={item.solutionBlocks} />
          ) : (
            <div className="whitespace-pre-line">
              <span className="font-bold text-slate-900 dark:text-slate-100">
                {isBangla ? 'ব্যাখ্যা: ' : 'Rule Note: '}
              </span>
              <MathText text={item.explanation ?? ''} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const ReducedConceptsView: React.FC<ReducedConceptsViewProps> = ({
  subject = 'english',
  topic,
  onSyncStats,
}) => {
  const topicSummary = useMemo(
    () => (topic ? getTopicConceptSummary(topic) : null),
    [topic]
  );
  const subjectSummary = useMemo(
    () => (topic ? null : getSubjectConceptSummary(subject)),
    [subject, topic]
  );

  const summaryGroups = topicSummary ? topicSummary.groups : subjectSummary!.groups;
  const subFilters = topicSummary ? topicSummary.subFilters : subjectSummary!.chapters;

  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [revealAll, setRevealAll] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const [hardVersion, setHardVersion] = useState(0);

  const hardByTopic = useMemo(() => {
    void hardVersion;
    const topics: McqTopic[] = topic
      ? [topic]
      : subject === 'english'
        ? ['preposition', 'sentence', 'gerund-participle', 'noun-determiner-article-number']
        : subject === 'bangla'
          ? ['sandhi']
          : subject === 'math'
            ? ['math-exponent', 'bank-math-exponent']
            : ['mental-coding', 'mental-blood'];
    const map: Partial<Record<McqTopic, Record<string, boolean>>> = {};
    for (const t of topics) {
      map[t] = readTopicHardMap(t);
    }
    return map;
  }, [subject, topic, hardVersion]);

  const handleToggleHard = useCallback(
    (item: StudyMcqItem) => {
      toggleTopicHardFlag(item.topic, item.number);
      setHardVersion((v) => v + 1);
      onSyncStats?.();
    },
    [onSyncStats]
  );

  const isItemHard = useCallback(
    (item: StudyMcqItem) => {
      const m = hardByTopic[item.topic];
      return Boolean(m && m[String(item.number - 1)]);
    },
    [hardByTopic]
  );

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const groupsAfterChapter: CoreConceptGroup[] = [];
    for (const group of summaryGroups) {
      if (chapterFilter !== 'all') {
        if (topic === 'sandhi' || (!topic && subject === 'bangla')) {
          if (group.chapterId !== chapterFilter) continue;
        } else if (!topic && subject === 'math') {
          const allItems = [group.primaryItem, ...group.similarItems].filter(
            (it) => it.topic === chapterFilter
          );
          if (allItems.length === 0) continue;
          groupsAfterChapter.push({
            ...group,
            chapterLabel:
              chapterFilter === 'bank-math-exponent'
                ? 'Bank Math · Exponent'
                : 'Math · সূচক',
            primaryItem: allItems[0],
            similarItems: allItems.slice(1),
            totalCount: allItems.length,
          });
          continue;
        } else {
          if (group.chapterId !== chapterFilter) continue;
        }
      }
      groupsAfterChapter.push(group);
    }

    if (!q) return groupsAfterChapter;

    return groupsAfterChapter.filter((group) => {
      const inMeta =
        group.formulaTitle.toLowerCase().includes(q) ||
        group.coreRule.toLowerCase().includes(q) ||
        group.chapterLabel.toLowerCase().includes(q) ||
        (group.shortcutTip && group.shortcutTip.toLowerCase().includes(q));
      if (inMeta) return true;

      const allItems = [group.primaryItem, ...group.similarItems];
      return allItems.some(
        (it) =>
          it.question.toLowerCase().includes(q) ||
          it.options.some((opt) => opt.toLowerCase().includes(q)) ||
          (it.explanation && it.explanation.toLowerCase().includes(q)) ||
          (it.exams && it.exams.some((ex) => ex.toLowerCase().includes(q)))
      );
    });
  }, [chapterFilter, searchQuery, subject, summaryGroups, topic]);

  const displayedQuestionTotal = useMemo(
    () => filteredGroups.reduce((acc, g) => acc + g.totalCount, 0),
    [filteredGroups]
  );

  const isBanglaSubject =
    topic === 'sandhi' ||
    topic === 'math-exponent' ||
    topic === 'mental-coding' ||
    topic === 'mental-blood' ||
    (!topic && subject === 'bangla');

  const toggleGroupExpanded = (groupId: string) => {
    setExpandedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const toggleRevealOne = (itemId: string) => {
    setRevealedIds((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  return (
    <div className="space-y-4">
      {/* Reduction Summary Strip */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#262a34] dark:bg-[#1b1e24]">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0099FF]/12 text-[#0099FF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 sm:text-base dark:text-slate-100 tabular-nums">
              {isBanglaSubject
                ? `${displayedQuestionTotal}টি পুনরাবৃত্ত প্রশ্ন → মাত্র ${filteredGroups.length}টি মূল সূত্রে সংক্ষিপ্ত`
                : `${displayedQuestionTotal} Repetitive MCQs → ${filteredGroups.length} Core Rules & Formulas`}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {isBanglaSubject
                ? 'একই নিয়মের সব প্রশ্ন একত্রিত করে মূল সূত্র ও ১টি উদাহরণ সামনে রাখা হয়েছে; চাইলে একই নিয়মের বাকি উদাহরণও খুলে দেখতে পারবেন।'
                : 'Questions sharing the same formula or grammar rule are grouped into 1 core rule + 1 main example. Expand anytime to practice all similar questions.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setRevealAll((v) => !v);
            setRevealedIds({});
          }}
          className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            revealAll
              ? 'border-[#0099FF]/30 bg-[#0099FF]/10 text-[#0077CC] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]'
              : 'border-slate-200/80 bg-[#f5f6fa] text-slate-700 hover:bg-slate-200/60 dark:border-[#262a34] dark:bg-[#111318] dark:text-slate-200 dark:hover:bg-[#232730]'
          }`}
        >
          {revealAll ? (
            <>
              <EyeOff className="h-4 w-4 shrink-0" />
              <span>{isBanglaSubject ? 'সব উত্তর লুকান' : 'Hide All Answers'}</span>
            </>
          ) : (
            <>
              <Eye className="h-4 w-4 shrink-0" />
              <span>{isBanglaSubject ? 'সব উত্তর দেখুন' : 'Show All Answers'}</span>
            </>
          )}
        </button>
      </div>

      {/* Chapter Filter + Search */}
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
        {subFilters.length > 0 && (
          <div
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/80 bg-white p-1 dark:border-[#262a34] dark:bg-[#1b1e24]"
            role="tablist"
            aria-label="Filter core concepts"
          >
            {subFilters.map((ch) => {
              const active = chapterFilter === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setChapterFilter(ch.id)}
                  className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0099FF] text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {ch.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isBanglaSubject
                ? 'মূল সূত্র, উদাহরণ বা শব্দ খুঁজুন...'
                : 'Search formula, grammar rule, or keyword...'
            }
            aria-label="Search core formulas and concepts"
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
      </div>

      {/* Ordered List of Reduced Core Rule Cards */}
      {filteredGroups.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-8 text-center text-sm text-slate-500 dark:border-[#262a34] dark:bg-[#1b1e24] dark:text-slate-400">
          {isBanglaSubject
            ? `“${searchQuery}” অনুযায়ী কোনো মূল সূত্র পাওয়া যায়নি।`
            : `No core rules match "${searchQuery}".`}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredGroups.map((group, idx) => {
            const isExpanded = Boolean(expandedGroups[group.id]);
            const itemBangla =
              group.primaryItem.topic === 'sandhi' ||
              group.primaryItem.topic === 'math-exponent' ||
              group.primaryItem.topic === 'mental-coding' ||
              group.primaryItem.topic === 'mental-blood';

            return (
              <article
                key={group.id}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 dark:border-[#262a34] dark:bg-[#1b1e24]"
              >
                {/* Header Row: Index, Chapter & Reduction Count */}
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2 text-xs">
                    <span className="font-bold text-[#0099FF] dark:text-[#38BDF8] tabular-nums">
                      Rule {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-slate-400 dark:text-slate-500">·</span>
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      {group.chapterLabel}
                    </span>
                  </div>

                  <span className="text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                    {group.similarItems.length > 0
                      ? isBanglaSubject
                        ? `১টি মূল + ${group.similarItems.length}টি একই নিয়মের প্রশ্ন (মোট ${group.totalCount})`
                        : `1 main + ${group.similarItems.length} similar (${group.totalCount} Qs)`
                      : '1 Q'}
                  </span>
                </div>

                {/* Formula / Rule Title */}
                <h3 className="mt-1.5 text-base font-bold leading-snug text-slate-900 dark:text-slate-100">
                  <MathText text={group.formulaTitle} />
                </h3>

                {/* Core Rule Explanation Box */}
                <div className="mt-2.5 rounded-xl border border-[#0099FF]/20 bg-[#f5f8ff] px-4 py-3 text-xs leading-[1.8] text-slate-800 sm:text-[13px] dark:border-[#38BDF8]/20 dark:bg-[#141923] dark:text-slate-200">
                  <div className="whitespace-pre-line">
                    <MathText text={group.coreRule} />
                  </div>
                  {group.shortcutTip && (
                    <div className="mt-2 border-t border-[#0099FF]/15 pt-2 text-xs text-slate-700 dark:border-[#38BDF8]/15 dark:text-slate-300">
                      <span className="font-bold text-[#0077CC] dark:text-[#38BDF8]">
                        {isBanglaSubject ? 'শর্টকাট ট্রিক: ' : 'Shortcut: '}
                      </span>
                      <MathText text={group.shortcutTip} />
                    </div>
                  )}
                </div>

                {/* Main Representative Example */}
                <div className="mt-3">
                  <ExampleMcqBlock
                    item={group.primaryItem}
                    isPrimary
                    isRevealed={revealAll || Boolean(revealedIds[group.primaryItem.id])}
                    onToggleReveal={() => toggleRevealOne(group.primaryItem.id)}
                    disableIndividualReveal={revealAll}
                    isHard={isItemHard(group.primaryItem)}
                    onToggleHard={() => handleToggleHard(group.primaryItem)}
                    isBangla={itemBangla}
                  />
                </div>

                {/* Collapsible Similar Questions Drawer */}
                {group.similarItems.length > 0 && (
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => toggleGroupExpanded(group.id)}
                      aria-expanded={isExpanded}
                      className="flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-[#f5f6fa] px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0099FF]/50 hover:text-[#0077CC] dark:border-[#262a34] dark:bg-[#111318] dark:text-slate-300 dark:hover:border-[#38BDF8]/50 dark:hover:text-[#38BDF8]"
                    >
                      <span className="tabular-nums">
                        {isExpanded
                          ? isBanglaSubject
                            ? `একই সূত্রের ${group.similarItems.length}টি উদাহরণ লুকান`
                            : `Hide ${group.similarItems.length} similar examples`
                          : isBanglaSubject
                            ? `একই সূত্রের আরও ${group.similarItems.length}টি প্রশ্ন দেখুন`
                            : `Show ${group.similarItems.length} more similar questions using this rule`}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 shrink-0" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="mt-2.5 space-y-2.5 border-t border-slate-100 pt-2.5 dark:border-[#262a34]">
                        {group.similarItems.map((simItem) => {
                          const simBangla =
                            simItem.topic === 'sandhi' ||
                            simItem.topic === 'math-exponent' ||
                            simItem.topic === 'mental-coding' ||
                            simItem.topic === 'mental-blood';
                          return (
                            <ExampleMcqBlock
                              key={simItem.id}
                              item={simItem}
                              isRevealed={revealAll || Boolean(revealedIds[simItem.id])}
                              onToggleReveal={() => toggleRevealOne(simItem.id)}
                              disableIndividualReveal={revealAll}
                              isHard={isItemHard(simItem)}
                              onToggleHard={() => handleToggleHard(simItem)}
                              isBangla={simBangla}
                            />
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
