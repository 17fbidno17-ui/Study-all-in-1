import { MCQ_STUDY_BANK, McqTopic, StudyMcqItem } from './mcqBank';
import { ALL_QUIZ_MODULES } from './quizzes';

export const MODEL_TEST_STORAGE_KEY = 'shaonzx_model_tests_v1';
export const MODEL_TEST_DEFAULT_SIZE = 100;

export interface ModelTestAttempt {
  testNumber: number;
  title: string;
  targetMarks: number;
  status: 'in-progress' | 'completed';
  createdAt: string;
  completedAt?: string;
  elapsedSeconds: number;
  questionIds: string[];
  optionOrders: Record<string, number[]>;
  answers: Record<string, number>;
  flagged: Record<string, boolean>;
  topicCounts: Partial<Record<McqTopic, number>>;
}

export interface ModelTestStore {
  seed: number;
  tests: Record<string, ModelTestAttempt>;
}

export interface TopicMetadata {
  topic: McqTopic;
  subject: 'english' | 'bangla' | 'math' | 'mental-ability';
  subjectLabel: string;
  label: string;
  shortLabel: string;
}

const EXPLICIT_TOPIC_META: Partial<Record<McqTopic, TopicMetadata>> = {
  preposition: {
    topic: 'preposition',
    subject: 'english',
    subjectLabel: 'English',
    label: 'Preposition',
    shortLabel: 'Preposition',
  },
  sentence: {
    topic: 'sentence',
    subject: 'english',
    subjectLabel: 'English',
    label: 'Sentence Transformation',
    shortLabel: 'Sentences',
  },
  'gerund-participle': {
    topic: 'gerund-participle',
    subject: 'english',
    subjectLabel: 'English',
    label: 'Gerund & Participle',
    shortLabel: 'Gerund',
  },
  'noun-determiner-article-number': {
    topic: 'noun-determiner-article-number',
    subject: 'english',
    subjectLabel: 'English',
    label: 'Noun, Determiner, Article & Number',
    shortLabel: 'Noun & Det.',
  },
  sandhi: {
    topic: 'sandhi',
    subject: 'bangla',
    subjectLabel: 'Bangla',
    label: 'সন্ধি (Sandhi)',
    shortLabel: 'সন্ধি',
  },
  'math-exponent': {
    topic: 'math-exponent',
    subject: 'math',
    subjectLabel: 'Math',
    label: 'সূচক (Exponent)',
    shortLabel: 'সূচক',
  },
  'math-logarithm': {
    topic: 'math-logarithm',
    subject: 'math',
    subjectLabel: 'Math',
    label: 'লগারিদম (Logarithm)',
    shortLabel: 'লগারিদম',
  },
  'bank-math-exponent': {
    topic: 'bank-math-exponent',
    subject: 'math',
    subjectLabel: 'Math',
    label: 'Exponent (Bank Math)',
    shortLabel: 'Bank Math',
  },
  'mental-coding': {
    topic: 'mental-coding',
    subject: 'mental-ability',
    subjectLabel: 'Mental Ability',
    label: 'Coding & Decoding',
    shortLabel: 'Coding',
  },
  'mental-blood': {
    topic: 'mental-blood',
    subject: 'mental-ability',
    subjectLabel: 'Mental Ability',
    label: 'Blood Relation (রক্তের সম্পর্ক)',
    shortLabel: 'Blood Rel.',
  },
};

function subjectLabelFor(subject: TopicMetadata['subject']): string {
  if (subject === 'english') return 'English';
  if (subject === 'bangla') return 'Bangla';
  if (subject === 'math') return 'Math';
  return 'Mental Ability';
}

// Automatically includes every chapter in ALL_QUIZ_MODULES so newly added chapters
// are always included in Model Tests without manual registration.
export const MODEL_TEST_TOPIC_LIST: TopicMetadata[] = ALL_QUIZ_MODULES.map((mod) => {
  const override = EXPLICIT_TOPIC_META[mod.id];
  if (override) return override;
  return {
    topic: mod.id,
    subject: mod.subject,
    subjectLabel: subjectLabelFor(mod.subject),
    label: mod.title,
    shortLabel: mod.shortTitle,
  };
});

export const TOPIC_META_MAP: Record<McqTopic, TopicMetadata> = MODEL_TEST_TOPIC_LIST.reduce(
  (acc, item) => {
    acc[item.topic] = item;
    return acc;
  },
  {} as Record<McqTopic, TopicMetadata>
);

function createEmptyTopicRecord<T>(init: () => T): Record<McqTopic, T> {
  const map = {} as Record<McqTopic, T>;
  for (const meta of MODEL_TEST_TOPIC_LIST) {
    map[meta.topic] = init();
  }
  return map;
}

const ITEMS_BY_ID: Record<string, StudyMcqItem> = {};
const ITEMS_BY_TOPIC: Record<McqTopic, StudyMcqItem[]> = createEmptyTopicRecord<StudyMcqItem[]>(
  () => []
);

for (const item of MCQ_STUDY_BANK) {
  ITEMS_BY_ID[item.id] = item;
  if (!ITEMS_BY_TOPIC[item.topic]) {
    ITEMS_BY_TOPIC[item.topic] = [];
  }
  ITEMS_BY_TOPIC[item.topic].push(item);
}

export function getMcqById(id: string): StudyMcqItem | undefined {
  return ITEMS_BY_ID[id];
}

function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function readModelTestStore(): ModelTestStore {
  const fallback: ModelTestStore = { seed: 20261222, tests: {} };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(MODEL_TEST_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<ModelTestStore>;
    return {
      seed: typeof parsed.seed === 'number' && Number.isFinite(parsed.seed) ? parsed.seed : 20261222,
      tests:
        parsed.tests && typeof parsed.tests === 'object'
          ? (parsed.tests as Record<string, ModelTestAttempt>)
          : {},
    };
  } catch {
    return fallback;
  }
}

export function writeModelTestStore(store: ModelTestStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MODEL_TEST_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage quota errors
  }
}

/**
 * Returns question IDs already answered in any individual chapter/topic quiz.
 */
export function getChapterAnsweredQuestionIds(): Set<string> {
  const answered = new Set<string>();
  if (typeof window === 'undefined') return answered;

  for (const mod of ALL_QUIZ_MODULES) {
    try {
      const raw = window.localStorage.getItem(mod.storageKey);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as { answers?: Record<string, number> };
      const answers = parsed.answers ?? {};
      const topicItems = ITEMS_BY_TOPIC[mod.id] ?? [];
      for (const [idxStr, val] of Object.entries(answers)) {
        if (typeof val !== 'number') continue;
        const idx = Number(idxStr);
        if (Number.isInteger(idx) && idx >= 0 && idx < topicItems.length) {
          answered.add(topicItems[idx].id);
        }
      }
    } catch {
      // ignore corrupted storage
    }
  }
  return answered;
}

/**
 * Returns question IDs excluded because they were answered in completed model tests
 * or are reserved in any in-progress model test.
 */
export function getModelTestExcludedQuestionIds(store: ModelTestStore): {
  answeredInModelTests: Set<string>;
  reservedInActiveTests: Set<string>;
} {
  const answeredInModelTests = new Set<string>();
  const reservedInActiveTests = new Set<string>();

  for (const attempt of Object.values(store.tests)) {
    if (attempt.status === 'completed') {
      for (const qid of attempt.questionIds) {
        if (typeof attempt.answers[qid] === 'number') {
          answeredInModelTests.add(qid);
        }
      }
    } else if (attempt.status === 'in-progress') {
      for (const qid of attempt.questionIds) {
        reservedInActiveTests.add(qid);
      }
    }
  }

  return { answeredInModelTests, reservedInActiveTests };
}

/**
 * Proportional (Hamilton) allocation guaranteeing at least 1 question from
 * every active topic whenever targetSize >= active topic count.
 */
function allocateTopicCounts(
  poolByTopic: Record<McqTopic, StudyMcqItem[]>,
  targetSize: number
): Record<McqTopic, number> {
  const result = createEmptyTopicRecord<number>(() => 0);

  const activeTopics = MODEL_TEST_TOPIC_LIST.map((m) => m.topic).filter(
    (t) => poolByTopic[t].length > 0
  );
  if (activeTopics.length === 0 || targetSize <= 0) return result;

  const totalAvail = activeTopics.reduce((s, t) => s + poolByTopic[t].length, 0);
  const goal = Math.min(targetSize, totalAvail);
  let remainingSlots = goal;

  // Step 1: guarantee at least 1 question from every topic that still has questions
  if (remainingSlots >= activeTopics.length) {
    for (const t of activeTopics) {
      result[t] = 1;
      remainingSlots--;
    }
  }

  if (remainingSlots === 0) return result;

  // Step 2: distribute remaining slots proportionally by remaining pool size
  const remAvail: Record<string, number> = {};
  let totalRemPool = 0;
  for (const t of activeTopics) {
    const r = Math.max(0, poolByTopic[t].length - result[t]);
    remAvail[t] = r;
    totalRemPool += r;
  }

  if (totalRemPool === 0) return result;

  const fractions: { topic: McqTopic; frac: number }[] = [];
  for (const t of activeTopics) {
    const exact = (remainingSlots * remAvail[t]) / totalRemPool;
    const base = Math.min(remAvail[t], Math.floor(exact));
    result[t] += base;
    fractions.push({ topic: t, frac: exact - base });
  }

  let assigned = activeTopics.reduce((s, t) => s + result[t], 0);
  let left = goal - assigned;

  fractions.sort((a, b) => b.frac - a.frac);
  for (const entry of fractions) {
    if (left <= 0) break;
    if (result[entry.topic] < poolByTopic[entry.topic].length) {
      result[entry.topic]++;
      left--;
    }
  }

  // Fallback fill if rounding left any slots
  if (left > 0) {
    for (const t of activeTopics) {
      while (left > 0 && result[t] < poolByTopic[t].length) {
        result[t]++;
        left--;
      }
    }
  }

  return result;
}

export interface ModelTestListEntry {
  testNumber: number;
  title: string;
  targetMarks: number;
  questionCount: number;
  status: 'ready' | 'in-progress' | 'completed';
  answeredCount: number;
  correctCount: number;
  accuracyPercent: number;
  elapsedSeconds: number;
  topicCounts: Partial<Record<McqTopic, number>>;
  topicCountCovered: number;
  subjectBreakdown: {
    english: number;
    bangla: number;
    math: number;
    mental: number;
  };
  questionIds: string[];
  optionOrders: Record<string, number[]>;
  attempt?: ModelTestAttempt;
}

export interface ModelTestSchedule {
  totalBankQuestions: number;
  excludedByChapters: number;
  excludedByModelTests: number;
  reservedInActive: number;
  unallocatedPoolCount: number;
  unallocatedByTopic: Record<McqTopic, number>;
  entries: ModelTestListEntry[];
  fullTestsReady: number;
  completedCount: number;
  inProgressCount: number;
}

function summarizeSubjects(topicCounts: Partial<Record<McqTopic, number>>) {
  let english = 0;
  let bangla = 0;
  let math = 0;
  let mental = 0;

  for (const meta of MODEL_TEST_TOPIC_LIST) {
    const count = topicCounts[meta.topic] ?? 0;
    if (meta.subject === 'english') english += count;
    else if (meta.subject === 'bangla') bangla += count;
    else if (meta.subject === 'math') math += count;
    else mental += count;
  }

  return { english, bangla, math, mental };
}

function buildOptionOrders(questionIds: string[], rng: () => number): Record<string, number[]> {
  const orders: Record<string, number[]> = {};
  for (const qid of questionIds) {
    const q = ITEMS_BY_ID[qid];
    if (!q) continue;
    const indices = q.options.map((_, i) => i);
    orders[qid] = shuffleWithRng(indices, rng);
  }
  return orders;
}

export function buildModelTestSchedule(store: ModelTestStore): ModelTestSchedule {
  const chapterAnswered = getChapterAnsweredQuestionIds();
  const { answeredInModelTests, reservedInActiveTests } = getModelTestExcludedQuestionIds(store);

  const poolByTopic = createEmptyTopicRecord<StudyMcqItem[]>(() => []);
  const rng = createRng(store.seed);
  const unallocatedByTopic = createEmptyTopicRecord<number>(() => 0);

  let unallocatedTotal = 0;

  for (const meta of MODEL_TEST_TOPIC_LIST) {
    const eligible = ITEMS_BY_TOPIC[meta.topic].filter(
      (q) =>
        !chapterAnswered.has(q.id) &&
        !answeredInModelTests.has(q.id) &&
        !reservedInActiveTests.has(q.id)
    );
    poolByTopic[meta.topic] = shuffleWithRng(eligible, rng);
    unallocatedByTopic[meta.topic] = eligible.length;
    unallocatedTotal += eligible.length;
  }

  const savedEntriesByNum = new Map<number, ModelTestListEntry>();
  let maxSavedNum = 0;
  let completedCount = 0;
  let inProgressCount = 0;

  for (const attempt of Object.values(store.tests)) {
    if (attempt.testNumber > maxSavedNum) maxSavedNum = attempt.testNumber;
    if (attempt.status === 'completed') completedCount++;
    else inProgressCount++;

    let answeredCount = 0;
    let correctCount = 0;
    for (const qid of attempt.questionIds) {
      const chosen = attempt.answers[qid];
      if (typeof chosen === 'number') {
        answeredCount++;
        const q = ITEMS_BY_ID[qid];
        if (q && chosen === q.correctIndex) correctCount++;
      }
    }

    const total = attempt.questionIds.length;
    const accuracyPercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const topicCountCovered = Object.values(attempt.topicCounts).filter((c) => (c ?? 0) > 0).length;

    savedEntriesByNum.set(attempt.testNumber, {
      testNumber: attempt.testNumber,
      title: attempt.title,
      targetMarks: attempt.targetMarks,
      questionCount: total,
      status: attempt.status,
      answeredCount,
      correctCount,
      accuracyPercent,
      elapsedSeconds: attempt.elapsedSeconds,
      topicCounts: attempt.topicCounts,
      topicCountCovered,
      subjectBreakdown: summarizeSubjects(attempt.topicCounts),
      questionIds: attempt.questionIds,
      optionOrders: attempt.optionOrders,
      attempt,
    });
  }

  const entries: ModelTestListEntry[] = [];
  let cursorNum = 1;
  let fullTestsReady = 0;

  while (true) {
    const existing = savedEntriesByNum.get(cursorNum);
    if (existing) {
      entries.push(existing);
      cursorNum++;
      continue;
    }

    const remainingTotal = MODEL_TEST_TOPIC_LIST.reduce(
      (sum, m) => sum + poolByTopic[m.topic].length,
      0
    );

    if (remainingTotal <= 0) {
      if (cursorNum <= maxSavedNum) {
        cursorNum++;
        continue;
      }
      break;
    }

    const batchSize = Math.min(MODEL_TEST_DEFAULT_SIZE, remainingTotal);
    const counts = allocateTopicCounts(poolByTopic, batchSize);
    const pickedItems: StudyMcqItem[] = [];

    for (const meta of MODEL_TEST_TOPIC_LIST) {
      const take = counts[meta.topic];
      if (take > 0) {
        const sliced = poolByTopic[meta.topic].splice(0, take);
        pickedItems.push(...sliced);
      }
    }

    const testRng = createRng(store.seed + cursorNum * 7919);
    const shuffledQuestions = shuffleWithRng(pickedItems, testRng);
    const questionIds = shuffledQuestions.map((q) => q.id);
    const optionOrders = buildOptionOrders(questionIds, testRng);
    const topicCountCovered = Object.values(counts).filter((c) => c > 0).length;

    if (batchSize === MODEL_TEST_DEFAULT_SIZE) {
      fullTestsReady++;
    }

    entries.push({
      testNumber: cursorNum,
      title: `Model Test ${cursorNum}`,
      targetMarks: batchSize,
      questionCount: questionIds.length,
      status: 'ready',
      answeredCount: 0,
      correctCount: 0,
      accuracyPercent: 0,
      elapsedSeconds: 0,
      topicCounts: counts,
      topicCountCovered,
      subjectBreakdown: summarizeSubjects(counts),
      questionIds,
      optionOrders,
    });

    cursorNum++;
  }

  return {
    totalBankQuestions: MCQ_STUDY_BANK.length,
    excludedByChapters: chapterAnswered.size,
    excludedByModelTests: answeredInModelTests.size,
    reservedInActive: reservedInActiveTests.size,
    unallocatedPoolCount: unallocatedTotal,
    unallocatedByTopic,
    entries,
    fullTestsReady,
    completedCount,
    inProgressCount,
  };
}
