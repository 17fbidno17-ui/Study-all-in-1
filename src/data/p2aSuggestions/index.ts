import {
  P2A_BCS_COLUMNS,
  P2A_EXAM_DISTRIBUTION,
  type P2AAskedItem,
  type P2AAskedOnce,
  type P2ABcsColumn,
  type P2AConcept,
  type P2AExamDistributionItem,
  type P2AQuestionCountRow,
  type P2ASubject,
} from '../p2aTypes';
import { P2A_BANGLA_GRAMMAR } from './banglaGrammar';
import { P2A_BANGLA_LITERATURE } from './banglaLiterature';
import { P2A_ENGLISH_GRAMMAR } from './englishGrammar';
import { P2A_ENGLISH_LITERATURE } from './englishLiterature';
import { P2A_BANGLADESH_AFFAIRS } from './bangladeshAffairs';
import { P2A_INTERNATIONAL_AFFAIRS } from './internationalAffairs';
import { P2A_GEOGRAPHY } from './geography';
import { P2A_GENERAL_SCIENCE } from './generalScience';
import { P2A_COMPUTER_ICT } from './computerIct';
import { P2A_MATH_REASONING } from './mathReasoning';

export const P2A_SUBJECTS: P2ASubject[] = [
  P2A_BANGLA_GRAMMAR,
  P2A_BANGLA_LITERATURE,
  P2A_ENGLISH_GRAMMAR,
  P2A_ENGLISH_LITERATURE,
  P2A_BANGLADESH_AFFAIRS,
  P2A_INTERNATIONAL_AFFAIRS,
  P2A_GEOGRAPHY,
  P2A_GENERAL_SCIENCE,
  P2A_COMPUTER_ICT,
  P2A_MATH_REASONING,
].sort((a, b) => a.order - b.order);

export const P2A_TOTAL_QUESTIONS = P2A_SUBJECTS.reduce(
  (sum, s) => sum + s.totalQuestions,
  0
);

export const P2A_TOTAL_CONCEPTS = P2A_SUBJECTS.reduce(
  (sum, s) => sum + s.concepts.length,
  0
);

export const P2A_TOTAL_THREE_STAR = P2A_SUBJECTS.reduce(
  (sum, s) => sum + s.concepts.filter((c) => c.stars === 3).length,
  0
);

export const P2A_TOTAL_ASKED_ONCE = P2A_SUBJECTS.reduce(
  (sum, s) => sum + s.askedOnce.length,
  0
);

export const P2A_HARD_STORAGE_KEY = 'study_all_in_1_p2a_hard';
export const P2A_DONE_STORAGE_KEY = 'study_all_in_1_p2a_done';
export const P2A_FONT_STORAGE_KEY = 'study_all_in_1_p2a_font_px';

export function readP2ABooleanMap(key: string): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export function writeP2ABooleanMap(key: string, map: Record<string, boolean>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

export function getP2AItemKey(subjectId: string, itemId: string): string {
  return `${subjectId}::${itemId}`;
}

export {
  P2A_BCS_COLUMNS,
  P2A_EXAM_DISTRIBUTION,
  type P2AAskedItem,
  type P2AAskedOnce,
  type P2ABcsColumn,
  type P2AConcept,
  type P2AExamDistributionItem,
  type P2AQuestionCountRow,
  type P2ASubject,
};
