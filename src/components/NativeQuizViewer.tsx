import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Moon,
  RotateCw,
  Sun,
} from 'lucide-react';
import { MCQ_STUDY_BANK, McqTopic, StudyMcqItem } from '../data/mcqBank';
import { QuizModuleMeta, QuizSessionRecord } from '../data/quizzes';
import { BookSolutionRenderer } from './BookSolutionRenderer';
import { MathText } from './MathText';
import { tryAutoFullscreen } from './QuizViewer';

interface NativeQuizViewerProps {
  activeModule: QuizModuleMeta;
  topic: McqTopic;
  onBack: () => void;
  onSyncStats: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

interface StoredBatch {
  ids: number[];
  pos: number;
  results: { i: number; orig: number; ok: boolean }[];
  label: string;
  instant: boolean;
}

interface StoredQuizState {
  answers: Record<string, number>;
  hard: Record<string, boolean>;
  batch: StoredBatch | null;
  history: QuizSessionRecord[];
  shuffle: boolean;
  shuffleQ: boolean;
}

function readStoredState(storageKey: string): StoredQuizState {
  if (typeof window === 'undefined') {
    return { answers: {}, hard: {}, batch: null, history: [], shuffle: false, shuffleQ: false };
  }
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) {
      return { answers: {}, hard: {}, batch: null, history: [], shuffle: false, shuffleQ: false };
    }
    const d = JSON.parse(raw) as Partial<StoredQuizState>;
    return {
      answers: d.answers ?? {},
      hard: d.hard && typeof d.hard === 'object' ? d.hard : {},
      batch: d.batch ?? null,
      history: Array.isArray(d.history) ? d.history : [],
      shuffle: Boolean(d.shuffle),
      shuffleQ: Boolean(d.shuffleQ),
    };
  } catch {
    return { answers: {}, hard: {}, batch: null, history: [], shuffle: false, shuffleQ: false };
  }
}

function saveStoredState(storageKey: string, state: StoredQuizState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues
  }
}

function shuffleArr<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function impLabel(lvl: 1 | 2 | 3, isBengali: boolean): string {
  if (isBengali) {
    if (lvl === 3) return 'গুরুত্ব ৩ (★★★)';
    if (lvl === 2) return 'গুরুত্ব ২ (★★☆)';
    return 'গুরুত্ব ১ (★☆☆)';
  }
  if (lvl === 3) return 'Importance 3 (★★★)';
  if (lvl === 2) return 'Importance 2 (★★☆)';
  return 'Importance 1 (★☆☆)';
}

function msgFor(pct: number, topic: McqTopic): string {
  if (topic === 'mental-coding') {
    if (pct >= 90) return 'অসাধারণ প্রস্তুতি! Coding & Decoding অধ্যায়ে তোমার দখল দারুণ।';
    if (pct >= 75) return 'খুব ভালো হয়েছে! ভুল প্রশ্নের ব্যাখ্যাগুলো দেখে নিলে আরও নিখুঁত হবে।';
    if (pct >= 50) return 'ভালো চেষ্টা! MCQ Study থেকে বর্ণক্রম ও কোডিং নিয়মগুলো একবার ঝালিয়ে নাও।';
    return 'আরও অনুশীলন প্রয়োজন—MCQ Study অংশ থেকে সমাধানগুলো পড়ে আবার চেষ্টা করো।';
  }
  if (topic === 'mental-blood') {
    if (pct >= 90) return 'চমৎকার প্রস্তুতি! Blood Relation (রক্তের সম্পর্ক) অধ্যায়ে তোমার দক্ষতা দারুণ।';
    if (pct >= 75) return 'খুব ভালো হয়েছে! প্রজন্ম ও পারিবারিক সম্পর্কের ব্যাখ্যাগুলো একবার দেখে নাও।';
    if (pct >= 50) return 'ভালো চেষ্টা! ভুল হওয়া প্রশ্নগুলোর ধাপ আরেকবার MCQ Study থেকে দেখে নাও।';
    return 'আরও অনুশীলন প্রয়োজন—MCQ Study অংশ থেকে সম্পর্কের ধাপগুলো পড়ে আবার চেষ্টা করো।';
  }
  if (topic === 'math-exponent') {
    if (pct >= 90) return 'অসাধারণ প্রস্তুতি! সূচক অধ্যায়ে তোমার দখল দারুণ।';
    if (pct >= 75) return 'খুব ভালো হয়েছে! ভুলগুলোর সমাধান একবার দেখে নিলেই একদম পাকা হবে।';
    if (pct >= 50) return 'ভালো চেষ্টা! সূত্রগুলো আরেকবার লেকচার অংশ থেকে দেখে নাও।';
    return 'আরও অনুশীলন প্রয়োজন—লেকচার ও সমাধানগুলো পড়ে আবার চেষ্টা করো।';
  }
  if (topic === 'gerund-participle') {
    if (pct >= 90) return 'Excellent mastery of Gerund, Participle, Verbal Noun & Infinitive!';
    if (pct >= 75) return 'Great score! Review any missed explanations in MCQ Study to lock it in.';
    if (pct >= 50) return 'Good effort! Check the 2 Golden Identification Tricks in Rules & Notes.';
    return 'Keep practicing — revise the Gerund vs Participle comparison table and try again.';
  }
  if (topic === 'noun-determiner-article-number') {
    if (pct >= 90) return 'Outstanding mastery of Noun, Determiner, Article & Number!';
    if (pct >= 75) return 'Great score! Review any missed explanations in MCQ Study to lock it in.';
    if (pct >= 50) return 'Good effort! Revise the PAD trick, Determiner table, and Number endings in Lecture.';
    return 'Keep practicing — review the Lecture & Rules sections and try again.';
  }
  if (pct >= 90) return 'Outstanding preparation! Strong command of Exponent bank math.';
  if (pct >= 75) return 'Great job! Review the solutions for missed questions to master the chapter.';
  if (pct >= 50) return 'Good effort! Revise the Working Tools and patterns in Lecture.';
  return 'Needs more practice — review the Lecture patterns and step-by-step solutions.';
}

export const NativeQuizViewer: React.FC<NativeQuizViewerProps> = ({
  activeModule,
  topic,
  onBack,
  onSyncStats,
  isDarkActive = false,
  onToggleTheme,
}) => {
  const isBengali =
    topic === 'math-exponent' || topic === 'mental-coding' || topic === 'mental-blood';
  const isMentalAbility = topic === 'mental-coding' || topic === 'mental-blood';
  const questions: StudyMcqItem[] = useMemo(
    () => MCQ_STUDY_BANK.filter((item) => item.topic === topic),
    [topic]
  );

  const [quizState, setQuizState] = useState<StoredQuizState>(() =>
    readStoredState(activeModule.storageKey)
  );
  const [screen, setScreen] = useState<'home' | 'quiz' | 'result'>('home');
  const [batchSizeInput, setBatchSizeInput] = useState('25');
  const [resetArmed, setResetArmed] = useState(false);
  const [resetNotice, setResetNotice] = useState<string | null>(null);
  const [completedBatch, setCompletedBatch] = useState<{
    results: { i: number; orig: number; ok: boolean }[];
    label: string;
  } | null>(null);

  const resetTimerRef = useRef<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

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
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const persistState = useCallback(
    (next: StoredQuizState) => {
      setQuizState(next);
      saveStoredState(activeModule.storageKey, next);
      onSyncStats();
    },
    [activeModule.storageKey, onSyncStats]
  );

  const handleBack = useCallback(() => {
    onSyncStats();
    onBack();
  }, [onBack, onSyncStats]);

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

  const stats = useMemo(() => {
    const total = questions.length;
    let answered = 0;
    let correct = 0;
    const remaining: number[] = [];
    const wrong: number[] = [];
    const hard: number[] = [];
    const imp3: number[] = [];
    const rep: number[] = [];

    for (let i = 0; i < total; i++) {
      const q = questions[i];
      if ((q.importance ?? 2) === 3) imp3.push(i);
      if ((q.repeatCount ?? 1) >= 2) rep.push(i);
      if (quizState.hard[String(i)]) hard.push(i);
      const chosen = quizState.answers[String(i)];
      if (typeof chosen === 'number') {
        answered++;
        if (chosen === q.correctIndex) {
          correct++;
        } else {
          wrong.push(i);
        }
      } else {
        remaining.push(i);
      }
    }

    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return {
      total,
      answered,
      left: total - answered,
      accuracy,
      remaining,
      wrong,
      hard,
      imp3,
      rep,
    };
  }, [questions, quizState.answers, quizState.hard]);

  const toggleHard = useCallback(
    (qIndex: number) => {
      const key = String(qIndex);
      const nextHard = { ...quizState.hard };
      if (nextHard[key]) {
        delete nextHard[key];
      } else {
        nextHard[key] = true;
      }
      persistState({
        ...quizState,
        hard: nextHard,
      });
    },
    [persistState, quizState]
  );

  const startBatch = (ids: number[], label: string) => {
    if (ids.length === 0) return;
    const orderedIds = quizState.shuffleQ ? shuffleArr(ids) : [...ids];
    setCompletedBatch(null);
    setResetNotice(null);
    persistState({
      ...quizState,
      batch: {
        ids: orderedIds,
        pos: 0,
        results: [],
        label,
        instant: false,
      },
    });
    setScreen('quiz');
    scrollContainerRef.current?.scrollTo({ top: 0 });
  };

  const activeBatch = quizState.batch;
  const activeQuestionIndex =
    activeBatch && activeBatch.pos < activeBatch.ids.length
      ? activeBatch.ids[activeBatch.pos]
      : null;
  const activeQuestion =
    activeQuestionIndex !== null ? questions[activeQuestionIndex] : null;

  const optionOrder = useMemo(() => {
    if (!activeQuestion) return [];
    const indices = activeQuestion.options.map((_, idx) => idx);
    if (!quizState.shuffle) return indices;
    return shuffleArr(indices);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuestionIndex, activeBatch?.label, quizState.shuffle]);

  const activeResult = useMemo(() => {
    if (!activeBatch || activeQuestionIndex === null) return undefined;
    return activeBatch.results.find((r) => r.i === activeQuestionIndex);
  }, [activeBatch, activeQuestionIndex]);

  const chooseOption = (origOptIndex: number) => {
    if (!activeBatch || activeQuestionIndex === null || !activeQuestion) return;

    const ok = origOptIndex === activeQuestion.correctIndex;
    const nextAnswers = { ...quizState.answers, [String(activeQuestionIndex)]: origOptIndex };
    const filteredResults = activeBatch.results.filter((r) => r.i !== activeQuestionIndex);
    const nextResults = [...filteredResults, { i: activeQuestionIndex, orig: origOptIndex, ok }];

    persistState({
      ...quizState,
      answers: nextAnswers,
      batch: {
        ...activeBatch,
        results: nextResults,
      },
    });
  };

  const finishBatch = (batchToFinish: StoredBatch) => {
    const correctCount = batchToFinish.results.filter((r) => r.ok).length;
    const totalCount = batchToFinish.results.length;
    const today = new Date().toLocaleDateString();

    const nextHistory =
      totalCount > 0
        ? [
            ...quizState.history,
            {
              date: today,
              total: totalCount,
              correct: correctCount,
              label: batchToFinish.label,
            },
          ]
        : quizState.history;

    setCompletedBatch({ results: batchToFinish.results, label: batchToFinish.label });
    persistState({
      ...quizState,
      batch: null,
      history: nextHistory,
    });
    setScreen('result');
    scrollContainerRef.current?.scrollTo({ top: 0 });
  };

  const goNext = () => {
    if (!activeBatch) return;
    const nextPos = activeBatch.pos + 1;
    if (nextPos >= activeBatch.ids.length) {
      finishBatch(activeBatch);
    } else {
      persistState({
        ...quizState,
        batch: {
          ...activeBatch,
          pos: nextPos,
        },
      });
    }
  };

  const handleResetClick = () => {
    if (!resetArmed) {
      setResetArmed(true);
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = window.setTimeout(() => {
        setResetArmed(false);
      }, 4000);
      return;
    }

    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    setResetArmed(false);
    setCompletedBatch(null);
    persistState({
      answers: {},
      hard: {},
      batch: null,
      history: [],
      shuffle: quizState.shuffle,
      shuffleQ: quizState.shuffleQ,
    });
    setScreen('home');
    setResetNotice('All progress erased. Starting fresh from question 1.');
  };

  const continueNote = useMemo(() => {
    if (resetNotice) return resetNotice;
    if (activeBatch && activeBatch.pos < activeBatch.ids.length) {
      return `Unfinished batch: question ${activeBatch.ids[activeBatch.pos] + 1}, ${activeBatch.pos} of ${activeBatch.ids.length} done.`;
    }
    const nxt = stats.remaining[0];
    return nxt === undefined
      ? 'Everything is answered.'
      : `Next unanswered: question ${nxt + 1}.`;
  }, [activeBatch, resetNotice, stats.remaining]);

  const recentHistory = useMemo(
    () => quizState.history.slice(-5).reverse(),
    [quizState.history]
  );

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      className="fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-[#f5f6fa] pt-safe pb-safe px-safe dark:bg-[#111318]"
    >
      {/* Top Bar matching English & Bangla QuizViewer */}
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
            {activeModule.title}
          </div>
          <div className="text-[11px] text-slate-500 truncate dark:text-slate-400">
            {activeModule.kicker} · {questions.length} Qs
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDarkActive ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDarkActive ? 'Light mode' : 'Dark mode'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-[#f5f6fa] hover:text-[#0099FF] dark:text-slate-300 dark:hover:bg-[#262a34] dark:hover:text-[#38BDF8]"
            >
              {isDarkActive ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setCompletedBatch(null);
              setScreen('home');
            }}
            aria-label="Reload quiz home"
            title="Quiz home"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-[#f5f6fa] hover:text-[#0099FF] dark:text-slate-400 dark:hover:bg-[#262a34] dark:hover:text-[#38BDF8]"
          >
            <RotateCw className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main Centered Quiz Card (matches .app max-width: 960px in English/Bangla HTML) */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-2.5 sm:p-4">
        <div className="mx-auto w-full max-w-[960px]">
          {screen === 'quiz' && activeBatch && activeQuestion && activeQuestionIndex !== null ? (
            /* #quiz card */
            <div className="rounded-2xl bg-white p-[18px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] dark:bg-[#1b1e24]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-[0.84rem] font-semibold text-[#6b7385] dark:text-[#9aa3b8] tabular-nums">
                  Question {activeQuestionIndex + 1} · batch {activeBatch.pos + 1} of{' '}
                  {activeBatch.ids.length}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(() => {
                    const imp = (activeQuestion.importance ?? 2) as 1 | 2 | 3;
                    const impCls =
                      imp === 3
                        ? 'text-[#d97706] border-[#d97706]/35 dark:text-[#fbbf24]'
                        : imp === 2
                          ? 'text-[#0099FF] border-[#0099FF]/35 dark:text-[#38BDF8]'
                          : 'text-[#64748b] border-slate-400/20 dark:text-[#94a3b8]';
                    return (
                      <span
                        className={`inline-block rounded-md border bg-[#f5f6fa] px-2 py-0.5 text-[0.76rem] font-bold dark:bg-[#111318] ${impCls}`}
                      >
                        {impLabel(imp, isBengali)}
                      </span>
                    );
                  })()}
                  {(activeQuestion.repeatCount ?? 1) >= 2 && (
                    <span className="inline-block rounded-md border border-[#1e9e5a]/35 bg-[#f5f6fa] px-2 py-0.5 text-[0.76rem] font-bold text-[#1e9e5a] dark:bg-[#111318] dark:text-[#3cc97f]">
                      {isBengali
                        ? `সর্বাধিক কমন (${activeQuestion.repeatCount}×)`
                        : `Most Repeated (${activeQuestion.repeatCount}×)`}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleHard(activeQuestionIndex)}
                    aria-pressed={Boolean(quizState.hard[String(activeQuestionIndex)])}
                    className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[0.76rem] font-bold transition-colors ${
                      quizState.hard[String(activeQuestionIndex)]
                        ? 'border-[#d97706] bg-[#d97706]/15 text-[#b45309] dark:border-[#fbbf24] dark:bg-[#fbbf24]/15 dark:text-[#fbbf24]'
                        : 'border-slate-300/70 bg-[#f5f6fa] text-[#6b7385] hover:border-[#d97706] hover:text-[#d97706] dark:border-slate-600/50 dark:bg-[#111318] dark:text-[#9aa3b8] dark:hover:border-[#fbbf24] dark:hover:text-[#fbbf24]'
                    }`}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${
                        quizState.hard[String(activeQuestionIndex)] ? 'fill-current' : ''
                      }`}
                    />
                    <span>
                      {quizState.hard[String(activeQuestionIndex)]
                        ? isBengali
                          ? 'কঠিন চিহ্নিত'
                          : 'Marked Hard'
                        : isBengali
                          ? 'কঠিন হিসেবে রাখুন'
                          : 'Mark Hard'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="mt-2 rounded-lg bg-[#f5f6fa] px-2.5 py-1.5 text-[0.8rem] leading-snug text-[#6b7385] dark:bg-[#111318] dark:text-[#9aa3b8]">
                <b className="text-[#1d2433] dark:text-[#e8ebf3]">
                  {isBengali ? 'পরীক্ষা:' : 'Exams:'}
                </b>{' '}
                {activeQuestion.exams && activeQuestion.exams.length > 0
                  ? activeQuestion.exams.join(' · ')
                  : isBengali
                    ? 'সংগৃহীত'
                    : 'Collected'}
              </div>

              <div className="my-3 h-2 overflow-hidden rounded-full bg-[#f5f6fa] dark:bg-[#111318]">
                <div
                  className="h-full bg-[#0099FF] transition-[width] duration-200 dark:bg-[#38BDF8]"
                  style={{
                    width: `${Math.round((activeBatch.pos / activeBatch.ids.length) * 100)}%`,
                  }}
                />
              </div>

              <div className="my-3 text-[1.12rem] font-semibold leading-relaxed text-[#1d2433] dark:text-[#e8ebf3]">
                <MathText text={activeQuestion.question} />
              </div>

              <div>
                {optionOrder.map((origIdx) => {
                  const optText = activeQuestion.options[origIdx];
                  const isPicked = activeResult?.orig === origIdx;
                  return (
                    <button
                      key={origIdx}
                      type="button"
                      onClick={() => chooseOption(origIdx)}
                      className={`my-2 block w-full cursor-pointer rounded-[10px] border-2 px-3.5 py-3 text-left text-base transition-colors ${
                        isPicked
                          ? 'border-[#0099FF] bg-[#0099FF]/12 text-[#1d2433] dark:border-[#38BDF8] dark:bg-[#38BDF8]/15 dark:text-[#e8ebf3]'
                          : 'border-transparent bg-[#f5f6fa] text-[#1d2433] hover:border-[#0099FF] dark:bg-[#111318] dark:text-[#e8ebf3] dark:hover:border-[#38BDF8]'
                      }`}
                    >
                      <MathText text={optText} />
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 min-h-[1.2em] text-[0.94rem] text-[#1d2433] dark:text-[#e8ebf3]">
                {activeResult
                  ? 'Saved. You can change it until you press Next. Answers are shown at the end of this batch.'
                  : ''}
              </div>

              <div className="mt-3 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setScreen('home')}
                  className="min-h-[44px] min-w-[120px] flex-1 cursor-pointer rounded-[10px] bg-[#f5f6fa] px-3 py-3 text-[0.96rem] font-semibold text-[#1d2433] dark:bg-[#111318] dark:text-[#e8ebf3]"
                >
                  Save &amp; exit
                </button>
                <button
                  type="button"
                  disabled={activeBatch.results.length === 0}
                  onClick={() => finishBatch(activeBatch)}
                  className="min-h-[44px] min-w-[120px] flex-1 cursor-pointer rounded-[10px] bg-[#f5f6fa] px-3 py-3 text-[0.96rem] font-semibold text-[#1d2433] disabled:cursor-default disabled:opacity-40 dark:bg-[#111318] dark:text-[#e8ebf3]"
                >
                  Show answers
                </button>
                <button
                  type="button"
                  disabled={!activeResult}
                  onClick={goNext}
                  className="min-h-[44px] min-w-[120px] flex-1 cursor-pointer rounded-[10px] bg-[#0099FF] px-3 py-3 text-[0.96rem] font-semibold text-white disabled:cursor-default disabled:opacity-40 dark:bg-[#38BDF8] dark:text-[#0f172a]"
                >
                  {activeBatch.pos === activeBatch.ids.length - 1 ? 'Finish' : 'Next'}
                </button>
              </div>
            </div>
          ) : screen === 'result' && completedBatch ? (
            /* #result card */
            <div className="rounded-2xl bg-white p-[18px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] dark:bg-[#1b1e24]">
              <h1 className="m-0 mb-1.5 text-[1.3rem] font-bold text-[#1d2433] dark:text-[#e8ebf3]">
                Batch finished
              </h1>

              {(() => {
                const total = completedBatch.results.length;
                const correct = completedBatch.results.filter((r) => r.ok).length;
                const pct = total ? Math.round((correct / total) * 100) : 0;
                return (
                  <>
                    <div className="my-2.5 text-center text-[2.4rem] font-bold tabular-nums text-[#1d2433] dark:text-[#e8ebf3]">
                      {correct} / {total}
                    </div>
                    <div className="text-center text-[0.9rem] leading-snug text-[#6b7385] dark:text-[#9aa3b8]">
                      {total ? `${pct}% correct` : 'Nothing answered'}
                    </div>
                    {total > 0 && (
                      <p className="my-3 text-center text-[1.05rem] font-semibold text-[#0099FF] dark:text-[#38BDF8]">
                        {msgFor(pct, topic)}
                      </p>
                    )}

                    {total > 0 && (
                      <div className="mt-2">
                        <p className="mb-2 text-[0.9rem] font-semibold text-[#6b7385] dark:text-[#9aa3b8]">
                          Answers &amp; Review ({total} questions):
                        </p>

                        {completedBatch.results.map((r, idx) => {
                          const q = questions[r.i];
                          const imp = (q.importance ?? 2) as 1 | 2 | 3;
                          const rep = q.repeatCount ?? 1;
                          return (
                            <div
                              key={idx}
                              className="mt-3.5 border-t border-[#f5f6fa] pt-3 text-[0.92rem] leading-normal dark:border-[#111318]"
                            >
                              <div className="font-semibold text-[#1d2433] dark:text-[#e8ebf3]">
                                {r.i + 1}. <MathText text={q.question} />
                              </div>

                              <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[0.86rem] text-[#6b7385] dark:text-[#9aa3b8]">
                                <span>
                                  {impLabel(imp, isBengali)}
                                  {rep >= 2
                                    ? isBengali
                                      ? ` · সর্বাধিক কমন (${rep}×)`
                                      : ` · Most Repeated (${rep}×)`
                                    : ''}
                                  {q.exams && q.exams.length > 0
                                    ? ` · ${isBengali ? 'পরীক্ষা:' : 'Exams:'} ${q.exams.join(' · ')}`
                                    : ''}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => toggleHard(r.i)}
                                  aria-pressed={Boolean(quizState.hard[String(r.i)])}
                                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[0.76rem] font-bold transition-colors ${
                                    quizState.hard[String(r.i)]
                                      ? 'border-[#d97706] bg-[#d97706]/15 text-[#b45309] dark:border-[#fbbf24] dark:bg-[#fbbf24]/15 dark:text-[#fbbf24]'
                                      : 'border-slate-300/70 bg-[#f5f6fa] text-[#6b7385] hover:border-[#d97706] hover:text-[#d97706] dark:border-slate-600/50 dark:bg-[#111318] dark:text-[#9aa3b8] dark:hover:border-[#fbbf24] dark:hover:text-[#fbbf24]'
                                  }`}
                                >
                                  <Bookmark
                                    className={`h-3 w-3 ${
                                      quizState.hard[String(r.i)] ? 'fill-current' : ''
                                    }`}
                                  />
                                  <span>
                                    {quizState.hard[String(r.i)]
                                      ? isBengali
                                        ? 'কঠিন চিহ্নিত'
                                        : 'Marked Hard'
                                      : isBengali
                                        ? 'কঠিন চিহ্নিত করুন'
                                        : 'Mark Hard'}
                                  </span>
                                </button>
                              </div>

                              <div
                                className={`mt-1 ${
                                  r.ok
                                    ? 'text-[#1e9e5a] dark:text-[#3cc97f]'
                                    : 'text-[#d64545] dark:text-[#ff6b6b]'
                                }`}
                              >
                                Your answer: <MathText text={q.options[r.orig] ?? '—'} />{' '}
                                {r.ok ? '✓' : '✗'}
                              </div>

                              <div className="mt-0.5 text-[#1e9e5a] dark:text-[#3cc97f]">
                                Correct answer: <MathText text={q.options[q.correctIndex] ?? '—'} />
                              </div>

                              {(q.solutionBlocks || q.explanation) && (
                                <div className="mt-1.5 rounded-lg bg-[#f5f6fa] px-3 py-2 text-[0.88rem] leading-relaxed text-[#6b7385] dark:bg-[#111318] dark:text-[#9aa3b8]">
                                  {q.solutionBlocks ? (
                                    <BookSolutionRenderer blocks={q.solutionBlocks} />
                                  ) : (
                                    <div className="whitespace-pre-line">
                                      <span className="font-semibold text-[#1d2433] dark:text-[#e8ebf3]">
                                        {isBengali ? 'ব্যাখ্যা: ' : 'Solution: '}
                                      </span>
                                      <MathText text={q.explanation ?? ''} />
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </>
                );
              })()}

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setScreen('home')}
                  className="min-h-[44px] w-full cursor-pointer rounded-[10px] bg-[#0099FF] px-3 py-3 text-[0.96rem] font-semibold text-white dark:bg-[#38BDF8] dark:text-[#0f172a]"
                >
                  Back to home
                </button>
              </div>
            </div>
          ) : (
            /* #home launcher card (mirrors English & Bangla Quiz home card) */
            <div className="rounded-2xl bg-white p-[18px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] dark:bg-[#1b1e24]">
              <h1 className="m-0 mb-1.5 text-[1.3rem] font-bold text-[#1d2433] dark:text-[#e8ebf3]">
                {isMentalAbility
                  ? `${activeModule.title} Quiz`
                  : isBengali
                    ? 'সূচক (Exponent) মাস্টার কুইজ'
                    : 'Bank Math: Exponent Quiz'}
              </h1>
              <p className="m-0 text-[0.9rem] leading-[1.45] text-[#6b7385] dark:text-[#9aa3b8]">
                {isMentalAbility
                  ? activeModule.subtitle
                  : isBengali
                    ? `Khairul's Basic Math ও BCS Preliminary Analysis-এর সব প্রশ্ন একত্রিত ও পুনরাবৃত্তিহীন (${questions.length}টি একক প্রশ্ন)। প্রতিটি প্রশ্নে কোন কোন পরীক্ষায় এসেছে, সর্বাধিক কমন সংখ্যা ও গুরুত্ব (১–৩) দেওয়া আছে।`
                    : `Source: Eminent 7 in 1 Bank Job Solution & Khairul's Basic Math — ${questions.length} deduplicated Bank Math MCQs marked with exam sources, most repeated tags, and importance (1–3).`}
              </p>

              {/* 3 Stat Tiles */}
              <div className="my-3.5 flex gap-2">
                <div className="flex-1 rounded-[10px] bg-[#f5f6fa] p-2.5 text-center text-[0.82rem] text-[#6b7385] dark:bg-[#111318] dark:text-[#9aa3b8]">
                  <b className="block text-[1.2rem] tabular-nums text-[#1d2433] dark:text-[#e8ebf3]">
                    {stats.answered}
                  </b>
                  answered
                </div>
                <div className="flex-1 rounded-[10px] bg-[#f5f6fa] p-2.5 text-center text-[0.82rem] text-[#6b7385] dark:bg-[#111318] dark:text-[#9aa3b8]">
                  <b className="block text-[1.2rem] tabular-nums text-[#1d2433] dark:text-[#e8ebf3]">
                    {stats.left}
                  </b>
                  left
                </div>
                <div className="flex-1 rounded-[10px] bg-[#f5f6fa] p-2.5 text-center text-[0.82rem] text-[#6b7385] dark:bg-[#111318] dark:text-[#9aa3b8]">
                  <b className="block text-[1.2rem] tabular-nums text-[#1d2433] dark:text-[#e8ebf3]">
                    {stats.accuracy}%
                  </b>
                  accuracy
                </div>
              </div>

              {/* Reset everything (two-tap safety) */}
              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleResetClick}
                  className="min-h-[44px] w-full cursor-pointer rounded-[10px] bg-[#d64545] px-3 py-3 text-[0.96rem] font-semibold text-white transition-opacity hover:opacity-95 dark:bg-[#ff6b6b] dark:text-[#111318]"
                >
                  {resetArmed ? 'Tap again to erase everything' : 'Reset everything'}
                </button>
              </div>

              {/* Continue */}
              <div className="mt-4">
                <button
                  type="button"
                  disabled={!activeBatch && stats.remaining.length === 0}
                  onClick={() => {
                    if (activeBatch) {
                      setResetNotice(null);
                      setScreen('quiz');
                      return;
                    }
                    const n = Math.max(1, parseInt(batchSizeInput, 10) || 25);
                    startBatch(stats.remaining.slice(0, n), `Batch ${n}`);
                  }}
                  className="min-h-[44px] w-full cursor-pointer rounded-[10px] bg-[#0099FF] px-3 py-3 text-[0.96rem] font-semibold text-white disabled:cursor-default disabled:opacity-40 dark:bg-[#38BDF8] dark:text-[#0f172a]"
                >
                  Continue
                </button>
                <p className="mt-2 text-[0.9rem] leading-[1.45] text-[#6b7385] dark:text-[#9aa3b8]">
                  {continueNote}
                </p>
              </div>

              {/* Today's batch */}
              <div className="mt-4">
                <div className="text-[0.9rem] leading-[1.45] text-[#6b7385] dark:text-[#9aa3b8]">
                  Today&apos;s batch: next unanswered questions in order
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                  <input
                    type="number"
                    min={1}
                    max={questions.length}
                    value={batchSizeInput}
                    onChange={(e) => setBatchSizeInput(e.target.value)}
                    className="min-h-[44px] w-[90px] rounded-lg border border-[#6b7385] bg-[#f5f6fa] p-2 text-base text-[#1d2433] dark:border-[#9aa3b8] dark:bg-[#111318] dark:text-[#e8ebf3]"
                  />
                  <button
                    type="button"
                    disabled={stats.remaining.length === 0}
                    onClick={() => {
                      const n = Math.max(1, parseInt(batchSizeInput, 10) || 25);
                      startBatch(stats.remaining.slice(0, n), `Batch ${n}`);
                    }}
                    className="min-h-[44px] min-w-[120px] flex-1 cursor-pointer rounded-[10px] bg-[#0099FF] px-3 py-3 text-[0.96rem] font-semibold text-white disabled:cursor-default disabled:opacity-40 dark:bg-[#38BDF8] dark:text-[#0f172a]"
                  >
                    Start today&apos;s batch
                  </button>
                </div>
              </div>

              {/* Do all remaining & Practice wrong */}
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  disabled={stats.remaining.length === 0}
                  onClick={() => startBatch(stats.remaining, 'All remaining')}
                  className="min-h-[44px] min-w-[120px] flex-1 cursor-pointer rounded-[10px] bg-[#f5f6fa] px-3 py-3 text-[0.96rem] font-semibold text-[#1d2433] disabled:cursor-default disabled:opacity-40 dark:bg-[#111318] dark:text-[#e8ebf3]"
                >
                  Do all remaining ({stats.remaining.length})
                </button>
                <button
                  type="button"
                  disabled={stats.wrong.length === 0}
                  onClick={() => startBatch(stats.wrong, 'Wrong answers')}
                  className="min-h-[44px] min-w-[120px] flex-1 cursor-pointer rounded-[10px] bg-[#f5f6fa] px-3 py-3 text-[0.96rem] font-semibold text-[#1d2433] disabled:cursor-default disabled:opacity-40 dark:bg-[#111318] dark:text-[#e8ebf3]"
                >
                  Practice wrong ({stats.wrong.length})
                </button>
              </div>

              {/* Importance 3 & Most Repeated */}
              <div className="mt-3 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  disabled={stats.imp3.length === 0}
                  onClick={() =>
                    startBatch(stats.imp3, isBengali ? 'গুরুত্ব ৩' : 'Importance 3')
                  }
                  className="min-h-[44px] min-w-[120px] flex-1 cursor-pointer rounded-[10px] bg-[#f5f6fa] px-3 py-3 text-[0.96rem] font-semibold text-[#1d2433] disabled:cursor-default disabled:opacity-40 dark:bg-[#111318] dark:text-[#e8ebf3]"
                >
                  {isBengali
                    ? `গুরুত্ব ৩ (${stats.imp3.length})`
                    : `Importance 3 (${stats.imp3.length})`}
                </button>
                <button
                  type="button"
                  disabled={stats.rep.length === 0}
                  onClick={() =>
                    startBatch(stats.rep, isBengali ? 'সর্বাধিক কমন' : 'Most Repeated')
                  }
                  className="min-h-[44px] min-w-[120px] flex-1 cursor-pointer rounded-[10px] bg-[#f5f6fa] px-3 py-3 text-[0.96rem] font-semibold text-[#1d2433] disabled:cursor-default disabled:opacity-40 dark:bg-[#111318] dark:text-[#e8ebf3]"
                >
                  {isBengali
                    ? `সর্বাধিক কমন (${stats.rep.length})`
                    : `Most Repeated (${stats.rep.length})`}
                </button>
              </div>

              {/* Practice Hard Marked Questions */}
              <div className="mt-3">
                <button
                  type="button"
                  disabled={stats.hard.length === 0}
                  onClick={() =>
                    startBatch(stats.hard, isBengali ? 'কঠিন প্রশ্ন' : 'Hard questions')
                  }
                  className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] border px-3 py-3 text-[0.96rem] font-semibold transition-colors disabled:cursor-default disabled:opacity-40 ${
                    stats.hard.length > 0
                      ? 'border-[#d97706]/40 bg-[#d97706]/10 text-[#b45309] hover:bg-[#d97706]/15 dark:border-[#fbbf24]/35 dark:bg-[#fbbf24]/12 dark:text-[#fbbf24]'
                      : 'border-transparent bg-[#f5f6fa] text-[#1d2433] dark:bg-[#111318] dark:text-[#e8ebf3]'
                  }`}
                >
                  <Bookmark className="h-4 w-4 shrink-0" />
                  <span>
                    {isBengali
                      ? `কঠিন প্রশ্ন অনুশীলন (${stats.hard.length})`
                      : `Practice hard (${stats.hard.length})`}
                  </span>
                </button>
              </div>

              {/* Shuffle Checkboxes */}
              <label className="mt-3 flex cursor-pointer items-center gap-2 text-[0.95rem] text-[#1d2433] dark:text-[#e8ebf3]">
                <input
                  type="checkbox"
                  checked={quizState.shuffle}
                  onChange={(e) =>
                    persistState({ ...quizState, shuffle: e.target.checked })
                  }
                  className="accent-[#0099FF]"
                />
                <span>Shuffle answer options</span>
              </label>

              <label className="mt-3 flex cursor-pointer items-center gap-2 text-[0.95rem] text-[#1d2433] dark:text-[#e8ebf3]">
                <input
                  type="checkbox"
                  checked={quizState.shuffleQ}
                  onChange={(e) =>
                    persistState({ ...quizState, shuffleQ: e.target.checked })
                  }
                  className="accent-[#0099FF]"
                />
                <span>Shuffle question order</span>
              </label>

              {/* Recent sessions */}
              <div className="mt-4">
                <div className="text-[0.9rem] leading-[1.45] text-[#6b7385] dark:text-[#9aa3b8]">
                  Recent sessions
                </div>
                <div className="mt-1.5 text-[0.9rem] leading-[1.6] text-[#6b7385] dark:text-[#9aa3b8]">
                  {recentHistory.length === 0
                    ? 'None yet'
                    : recentHistory.map((h, idx) => (
                        <div key={idx}>
                          {h.date}: {h.correct}/{h.total} correct
                        </div>
                      ))}
                </div>
              </div>
            </div>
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
