export const P2A_BCS_COLUMNS = [
  '35',
  '36',
  '37',
  '38',
  '39*',
  '40',
  '41',
  '42*',
  '43',
  '44',
  '45',
  '46',
  '47',
  '48*',
  '49*',
  '50',
] as const;

export type P2ABcsColumn = (typeof P2A_BCS_COLUMNS)[number];

export interface P2AAskedItem {
  question: string;
  answer: string;
  bcs: string;
}

export interface P2AConcept {
  id: string;
  topicArea: string;
  concept: string;
  stars: 3 | 2;
  askedItems: P2AAskedItem[];
  alsoRead: string;
}

export interface P2AAskedOnce {
  id: string;
  topicArea: string;
  question: string;
  answer: string;
  bcs: string;
}

export interface P2AQuestionCountRow {
  topic: string;
  counts: Record<P2ABcsColumn, number | null>;
  total: number;
  isTotal?: boolean;
}

export interface P2ASubject {
  order: number;
  id: string;
  title: string;
  banglaTitle: string;
  marksInfo: string;
  totalQuestions: number;
  headlineCount: string;
  concepts: P2AConcept[];
  askedOnce: P2AAskedOnce[];
  questionCounts: P2AQuestionCountRow[];
}

export interface P2AExamDistributionItem {
  order: number;
  subject: string;
  marks: number;
  breakdown?: string;
}

export const P2A_EXAM_DISTRIBUTION: P2AExamDistributionItem[] = [
  { order: 1, subject: 'বাংলা ভাষা ও সাহিত্য', marks: 30, breakdown: 'ব্যাকরণ ১৫, সাহিত্য ১৫' },
  { order: 2, subject: 'English Language and Literature', marks: 30, breakdown: 'Grammar 15, Literature 15' },
  { order: 3, subject: 'বাংলাদেশ বিষয়াবলি', marks: 25 },
  { order: 4, subject: 'আন্তর্জাতিক বিষয়াবলি', marks: 25 },
  { order: 5, subject: 'ভূগোল, পরিবেশ ও দুর্যোগ ব্যবস্থাপনা', marks: 10 },
  { order: 6, subject: 'সাধারণ বিজ্ঞান', marks: 15 },
  { order: 7, subject: 'কম্পিউটার ও তথ্যপ্রযুক্তি', marks: 15 },
  { order: 8, subject: 'গাণিতিক যুক্তি', marks: 20 },
  { order: 9, subject: 'মানসিক দক্ষতা', marks: 15 },
  { order: 10, subject: 'নৈতিকতা, মূল্যবোধ ও সুশাসন', marks: 15 },
];
