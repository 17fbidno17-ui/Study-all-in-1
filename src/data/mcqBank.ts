import { GERUND_PARTICIPLE_MCQS } from './gerundParticipleMcqs';
import { NOUN_DETERMINER_ARTICLE_NUMBER_MCQS } from './nounDeterminerArticleNumberMcqs';
import { BANK_MATH_EXPONENT_MCQS, MATH_EXPONENT_MCQS, MATH_LOGARITHM_MCQS } from './mathMcqs';
import { BLOOD_RELATION_MCQS, CODING_DECODING_MCQS } from './mentalAbilityMcqs';

export type McqLanguage = 'english' | 'bangla';
export type McqTopic =
  | 'preposition'
  | 'sentence'
  | 'gerund-participle'
  | 'noun-determiner-article-number'
  | 'sandhi'
  | 'math-exponent'
  | 'bank-math-exponent'
  | 'math-logarithm'
  | 'mental-coding'
  | 'mental-blood';

export interface SolutionTableCell {
  text: string;
  bold?: boolean;
  muted?: boolean;
  align?: 'left' | 'center' | 'right';
  colSpan?: number;
  rowSpan?: number;
}

export type SolutionBlock =
  | { type: 'heading'; text: string }
  | { type: 'text'; text: string }
  | { type: 'bullets'; items: string[] }
  | { type: 'table'; rows: SolutionTableCell[][] }
  | { type: 'note'; title?: string; text: string }
  | { type: 'pre'; text: string }
  | { type: 'diagram'; id: string };

export interface StudyMcqItem {
  id: string;
  topic: McqTopic;
  language: McqLanguage;
  number: number;
  question: string;
  options: string[];
  correctIndex: number;
  exams?: string[];
  repeatCount?: number;
  importance?: 1 | 2 | 3;
  explanation?: string;
  solutionBlocks?: SolutionBlock[];
}

export const MCQ_STUDY_BANK: StudyMcqItem[] = [
  {
    "id": "prep-1",
    "topic": "preposition",
    "language": "english",
    "number": 1,
    "question": "The politician is admired ___ his creativity and honesty.",
    "options": [
      "with both",
      "is both",
      "by both",
      "for both"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Appropriate preposition: 'admired for' indicates the reason or quality praised."
  },
  {
    "id": "prep-2",
    "topic": "preposition",
    "language": "english",
    "number": 2,
    "question": "Identify the correct sentence.",
    "options": [
      "She was accused for stealing.",
      "She was accused to steal.",
      "She was accused of stealing.",
      "She was accused with stealing."
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Fixed preposition: 'accused of' means formally charged with an offence or crime."
  },
  {
    "id": "prep-3",
    "topic": "preposition",
    "language": "english",
    "number": 3,
    "question": "The speaker is admired ___ his eloquence and clarity.",
    "options": [
      "for both",
      "both with",
      "both in",
      "both by"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Appropriate preposition: 'admired for' is used for the qualities someone is praised for."
  },
  {
    "id": "prep-4",
    "topic": "preposition",
    "language": "english",
    "number": 4,
    "question": "There is a strong friendship ___ Taskia and Naziha.",
    "options": [
      "within",
      "between",
      "with",
      "in"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Use 'between' when referring specifically to two people or two distinct items."
  },
  {
    "id": "prep-5",
    "topic": "preposition",
    "language": "english",
    "number": 5,
    "question": "He takes pride ___ his meticulous attention to detail, even when no one notices.",
    "options": [
      "at",
      "for",
      "in",
      "with"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Fixed collocation: 'take pride in' means to feel proud of something."
  },
  {
    "id": "prep-6",
    "topic": "preposition",
    "language": "english",
    "number": 6,
    "question": "She is skilled ___ negotiating complex contracts.",
    "options": [
      "at",
      "for",
      "on",
      "with"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Use 'skilled at' before a gerund or specific activity/task."
  },
  {
    "id": "prep-7",
    "topic": "preposition",
    "language": "english",
    "number": 7,
    "question": "Identify the correct sentence.",
    "options": [
      "They considered him as suitable for the job.",
      "They considered him to be suitable with the job.",
      "They considered him suitable for the job.",
      "They considered him suitable in the job."
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Correct structure without redundant 'as/to be': 'consider someone suitable for something'."
  },
  {
    "id": "prep-8",
    "topic": "preposition",
    "language": "english",
    "number": 8,
    "question": "As far as I'm concerned, all he's good ___ is making up the most improbable excuses anyone has ever heard.",
    "options": [
      "with",
      "on",
      "in",
      "at"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Fixed collocation: 'good at' expresses skill or proficiency in an activity."
  },
  {
    "id": "prep-9",
    "topic": "preposition",
    "language": "english",
    "number": 9,
    "question": "He has been working here ___ last June.",
    "options": [
      "for",
      "since",
      "from",
      "in"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Use 'since' for a definite starting point in time (since last June)."
  },
  {
    "id": "prep-10",
    "topic": "preposition",
    "language": "english",
    "number": 10,
    "question": "Technology has developed ___ great speed.",
    "options": [
      "on",
      "at",
      "in",
      "by"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Fixed collocation: 'at great speed' / 'at a speed of'."
  },
  {
    "id": "prep-11",
    "topic": "preposition",
    "language": "english",
    "number": 11,
    "question": "The apple was ripe ___ the core.",
    "options": [
      "in",
      "to",
      "from",
      "at"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Idiomatic phrase: 'ripe to the core' means completely ripe all the way through."
  },
  {
    "id": "prep-12",
    "topic": "preposition",
    "language": "english",
    "number": 12,
    "question": "A lucrative career is not very easy to come ___.",
    "options": [
      "up",
      "out",
      "in",
      "by"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Phrasal verb: 'come by' means to obtain, acquire, or find something."
  },
  {
    "id": "prep-13",
    "topic": "preposition",
    "language": "english",
    "number": 13,
    "question": "A gentleman should be true ___ his words.",
    "options": [
      "from",
      "to",
      "in",
      "on"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Appropriate preposition: 'true to one's words' means faithful to promises made."
  },
  {
    "id": "prep-14",
    "topic": "preposition",
    "language": "english",
    "number": 14,
    "question": "I can give you no assurance ___ help.",
    "options": [
      "for",
      "of",
      "about",
      "to"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Noun collocation: 'assurance of' (assurance of help/support)."
  },
  {
    "id": "prep-15",
    "topic": "preposition",
    "language": "english",
    "number": 15,
    "question": "Please inform my family ___ my illness.",
    "options": [
      "of",
      "about",
      "into",
      "on"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Appropriate preposition: 'inform someone of something' (news or fact)."
  },
  {
    "id": "prep-16",
    "topic": "preposition",
    "language": "english",
    "number": 16,
    "question": "He succeeded by dint ___ his hard labour.",
    "options": [
      "of",
      "by",
      "for",
      "because"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Fixed prepositional phrase: 'by dint of' means by means of or through effort."
  },
  {
    "id": "prep-17",
    "topic": "preposition",
    "language": "english",
    "number": 17,
    "question": "We were at a disadvantage — that we did not have a very good knowledge of the language the others were using.",
    "options": [
      "by",
      "in",
      "with",
      "for"
    ],
    "correctIndex": 1,
    "exams": [
      "BB, AD, 2018",
      "Eminent 7 in 1"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Fixed phrase: 'at a disadvantage in (that)...' (also asked in BB, AD, 2018)."
  },
  {
    "id": "prep-18",
    "topic": "preposition",
    "language": "english",
    "number": 18,
    "question": "Foyot's is a restaurant ___ where the French Senators eat.",
    "options": [
      "to",
      "at",
      "in",
      "by"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Use 'at' before a specific restaurant or venue when referring to an activity happening there."
  },
  {
    "id": "prep-19",
    "topic": "preposition",
    "language": "english",
    "number": 19,
    "question": "Universities should never be made ___ mechanical organizations.",
    "options": [
      "into",
      "of",
      "from",
      "by"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Use 'made into' when something is transformed or converted into another form."
  },
  {
    "id": "prep-20",
    "topic": "preposition",
    "language": "english",
    "number": 20,
    "question": "We were at a disadvantage — that we did not have a very good knowledge of the language the others were using. (BB, AD, 2018)",
    "options": [
      "by",
      "in",
      "with",
      "for"
    ],
    "correctIndex": 1,
    "exams": [
      "BB, AD, 2018",
      "Eminent 7 in 1"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Fixed phrase: 'at a disadvantage in...' (BB, AD, 2018)."
  },
  {
    "id": "prep-21",
    "topic": "preposition",
    "language": "english",
    "number": 21,
    "question": "Use appropriate prepositions: Finding himself short ___ money, he wrote ___ his uncle ___ help.",
    "options": [
      "in, to, to",
      "with, to, for",
      "of, to, for",
      "to, to, about"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "'short of money' (lacking), 'write to someone' (recipient), 'for help' (purpose)."
  },
  {
    "id": "prep-22",
    "topic": "preposition",
    "language": "english",
    "number": 22,
    "question": "She walks ___ beauty.",
    "options": [
      "for",
      "to",
      "in",
      "at"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Poetic/fixed expression (Byron): 'walk in beauty'."
  },
  {
    "id": "prep-23",
    "topic": "preposition",
    "language": "english",
    "number": 23,
    "question": "I bumped ___ one of my old friends in the New Market yesterday.",
    "options": [
      "with",
      "in",
      "on",
      "into"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Phrasal verb: 'bump into' means to meet someone unexpectedly by chance."
  },
  {
    "id": "prep-24",
    "topic": "preposition",
    "language": "english",
    "number": 24,
    "question": "She was reluctant to comment ___ the ethical implications of the study.",
    "options": [
      "about",
      "on",
      "over",
      "to"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Appropriate preposition: 'comment on' means to express an opinion about something."
  },
  {
    "id": "prep-25",
    "topic": "preposition",
    "language": "english",
    "number": 25,
    "question": "The doctor was worried ___ the patient.",
    "options": [
      "with",
      "at",
      "about",
      "to"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Appropriate preposition: 'worried about' expresses concern or anxiety."
  },
  {
    "id": "prep-26",
    "topic": "preposition",
    "language": "english",
    "number": 26,
    "question": "After a while they have arrived their destination. The underlined word is a/an —",
    "options": [
      "preposition",
      "adverb",
      "noun",
      "conjunction"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Contextual grammar question testing identification of the preposition."
  },
  {
    "id": "prep-27",
    "topic": "preposition",
    "language": "english",
    "number": 27,
    "question": "Soldiers were deployed ___ the border of the country.",
    "options": [
      "on",
      "to",
      "along",
      "by"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Use 'deployed to' when troops or personnel are sent/positioned to a location."
  },
  {
    "id": "prep-28",
    "topic": "preposition",
    "language": "english",
    "number": 28,
    "question": "I am accustomed ___ such a life.",
    "options": [
      "to",
      "with",
      "at",
      "in"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Fixed preposition: 'accustomed to' means used to or familiar with."
  },
  {
    "id": "prep-29",
    "topic": "preposition",
    "language": "english",
    "number": 29,
    "question": "The Ambassador walked slowly ___ the room ___ the queen.",
    "options": [
      "in, to",
      "down, before",
      "up, towards",
      "along, behind"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Directional prepositions: 'walked up the room towards the queen'."
  },
  {
    "id": "prep-30",
    "topic": "preposition",
    "language": "english",
    "number": 30,
    "question": "I don't care ___ your opinion.",
    "options": [
      "for",
      "of",
      "about",
      "at"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Phrasal verb: 'care about' means to feel concern or interest in something."
  },
  {
    "id": "prep-31",
    "topic": "preposition",
    "language": "english",
    "number": 31,
    "question": "They do not have enough capital to set themselves ___, ___ trade.",
    "options": [
      "up, in",
      "on, in",
      "with, in",
      "in, with"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Phrasal verb: 'set up in trade' means to establish oneself in business."
  },
  {
    "id": "prep-32",
    "topic": "preposition",
    "language": "english",
    "number": 32,
    "question": "Taj Mahal, a world-famous monument, is situated ___ the bank ___ Jamuna river.",
    "options": [
      "on, of",
      "to, of",
      "of, at",
      "of, to"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Use 'on the bank of' for location beside a river, and 'of' for possession."
  },
  {
    "id": "prep-33",
    "topic": "preposition",
    "language": "english",
    "number": 33,
    "question": "I have classes ___ 9:30 am ___ Saturday and Thursday ___ the university.",
    "options": [
      "on at, in",
      "at, on, in",
      "at, in, in",
      "in, on, at"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Time/place rule: 'at' for clock time (9:30 am), 'on' for days (Saturday), 'in' for institutions."
  },
  {
    "id": "prep-34",
    "topic": "preposition",
    "language": "english",
    "number": 34,
    "question": "I prefer coffee ___ tea in the mornings.",
    "options": [
      "to",
      "with",
      "than",
      "over"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Fixed comparison rule: 'prefer A to B' (never 'than')."
  },
  {
    "id": "prep-35",
    "topic": "preposition",
    "language": "english",
    "number": 35,
    "question": "The company has invested heavily ___ technology.",
    "options": [
      "at",
      "in",
      "to",
      "with"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Appropriate preposition: 'invest in' means to put money or effort into something."
  },
  {
    "id": "prep-36",
    "topic": "preposition",
    "language": "english",
    "number": 36,
    "question": "Are you familiar ___ the new software update?",
    "options": [
      "about",
      "in",
      "to",
      "with"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Appropriate preposition: 'familiar with' means well-acquainted with something."
  },
  {
    "id": "prep-37",
    "topic": "preposition",
    "language": "english",
    "number": 37,
    "question": "We should never cut ___ relationship with our friends.",
    "options": [
      "down",
      "of",
      "up",
      "off"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Phrasal verb: 'cut off' means to sever or discontinue a relationship."
  },
  {
    "id": "prep-38",
    "topic": "preposition",
    "language": "english",
    "number": 38,
    "question": "In the morning, I prefer coffee ___ tea.",
    "options": [
      "than",
      "for",
      "to",
      "from"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Fixed comparison rule: 'prefer A to B' (prefer coffee to tea)."
  },
  {
    "id": "prep-39",
    "topic": "preposition",
    "language": "english",
    "number": 39,
    "question": "She is quick ___ figures.",
    "options": [
      "for",
      "about",
      "of",
      "at"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Fixed collocation: 'quick at' (or good at) figures/calculations."
  },
  {
    "id": "prep-40",
    "topic": "preposition",
    "language": "english",
    "number": 40,
    "question": "She availed herself ___ the opportunity.",
    "options": [
      "for",
      "of",
      "with",
      "from"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Reflexive verb + preposition: 'avail oneself of' means to take advantage of."
  },
  {
    "id": "prep-41",
    "topic": "preposition",
    "language": "english",
    "number": 41,
    "question": "Do not cry ___ spilt milk.",
    "options": [
      "on",
      "over",
      "about",
      "for"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Fixed proverb: 'cry over spilt milk' means to regret past losses uselessly."
  },
  {
    "id": "prep-42",
    "topic": "preposition",
    "language": "english",
    "number": 42,
    "question": "We were surprised ___ his failure.",
    "options": [
      "in",
      "out",
      "at",
      "for"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Appropriate preposition: 'surprised at' an event, news, or unexpected result."
  },
  {
    "id": "prep-43",
    "topic": "preposition",
    "language": "english",
    "number": 43,
    "question": "You can count ___ him to get the job done.",
    "options": [
      "out",
      "in",
      "on",
      "over"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Phrasal verb: 'count on' means to rely on or trust someone."
  },
  {
    "id": "prep-44",
    "topic": "preposition",
    "language": "english",
    "number": 44,
    "question": "I want to watch TV ___ late night.",
    "options": [
      "at, at",
      "until, at",
      "to, in",
      "to, at"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Time collocation: 'until late at night'."
  },
  {
    "id": "prep-45",
    "topic": "preposition",
    "language": "english",
    "number": 45,
    "question": "We must adapt ourselves ___ all circumstances.",
    "options": [
      "with",
      "in",
      "by",
      "to"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Appropriate preposition: 'adapt oneself to' means to adjust to new circumstances."
  },
  {
    "id": "prep-46",
    "topic": "preposition",
    "language": "english",
    "number": 46,
    "question": "I was astonished ___ the sad news.",
    "options": [
      "at",
      "to",
      "with",
      "over"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Appropriate preposition: 'astonished at' news or an unexpected event."
  },
  {
    "id": "prep-47",
    "topic": "preposition",
    "language": "english",
    "number": 47,
    "question": "The ministers arrived ___ a decision last night.",
    "options": [
      "over",
      "in",
      "at",
      "on"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Fixed collocation: 'arrive at a decision / conclusion'."
  },
  {
    "id": "prep-48",
    "topic": "preposition",
    "language": "english",
    "number": 48,
    "question": "The bank will compensate the customer ___ his loss.",
    "options": [
      "at",
      "for",
      "to",
      "of"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'compensate someone for a loss'."
  },
  {
    "id": "prep-49",
    "topic": "preposition",
    "language": "english",
    "number": 49,
    "question": "Dogs have antipathy ___ cats.",
    "options": [
      "with",
      "to",
      "for",
      "at"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Appropriate preposition: 'antipathy to' means strong dislike or hostility toward."
  },
  {
    "id": "prep-50",
    "topic": "preposition",
    "language": "english",
    "number": 50,
    "question": "She availed herself ___ the opportunity.",
    "options": [
      "of",
      "from",
      "with",
      "for"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Reflexive verb + preposition: 'avail oneself of' (take advantage of an opportunity)."
  },
  {
    "id": "prep-51",
    "topic": "preposition",
    "language": "english",
    "number": 51,
    "question": "Our family consists ___ five members.",
    "options": [
      "on",
      "with",
      "to",
      "of"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Fixed rule: 'consist of' means to be composed or made up of."
  },
  {
    "id": "prep-52",
    "topic": "preposition",
    "language": "english",
    "number": 52,
    "question": "They climbed the mountain ___ it was windy.",
    "options": [
      "because",
      "so",
      "although",
      "nor"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Concessive conjunction connecting contrasting clauses ('although it was windy')."
  },
  {
    "id": "prep-53",
    "topic": "preposition",
    "language": "english",
    "number": 53,
    "question": "He is walking ___ a corner store.",
    "options": [
      "into",
      "in",
      "for",
      "over"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Contextual usage: 'walking in a corner store'."
  },
  {
    "id": "prep-54",
    "topic": "preposition",
    "language": "english",
    "number": 54,
    "question": "___ is it difficult to dispose ___ waste?",
    "options": [
      "Where, to, for",
      "When, for, such",
      "Why, with, in",
      "Why, to, of"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Fixed phrase: 'dispose of' means to get rid of or deal with."
  },
  {
    "id": "prep-55",
    "topic": "preposition",
    "language": "english",
    "number": 55,
    "question": "___ the northern frontier of India is the Himalayan range.",
    "options": [
      "Aside",
      "Along",
      "Beside",
      "Between"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Spatial preposition: 'along the northern frontier' indicates along a border/line."
  },
  {
    "id": "prep-56",
    "topic": "preposition",
    "language": "english",
    "number": 56,
    "question": "I will meet you ___ 5 PM.",
    "options": [
      "at",
      "on",
      "in",
      "by"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Exact clock time takes 'at' (at 5 PM)."
  },
  {
    "id": "prep-57",
    "topic": "preposition",
    "language": "english",
    "number": 57,
    "question": "He has been living here ___ 2015.",
    "options": [
      "since",
      "from",
      "for",
      "by"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Definite starting year takes 'since' with present perfect continuous (since 2015)."
  },
  {
    "id": "prep-58",
    "topic": "preposition",
    "language": "english",
    "number": 58,
    "question": "Books are a great source ___ happiness.",
    "options": [
      "of",
      "for",
      "on",
      "with"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Noun collocation: 'source of' (a source of happiness)."
  },
  {
    "id": "prep-59",
    "topic": "preposition",
    "language": "english",
    "number": 59,
    "question": "What is the cause ___ the problem?",
    "options": [
      "of",
      "on",
      "about",
      "in"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Noun collocation: 'cause of' (cause of the problem; vs 'reason for')."
  },
  {
    "id": "prep-60",
    "topic": "preposition",
    "language": "english",
    "number": 60,
    "question": "Both parties must adhere ___ the terms of the contract.",
    "options": [
      "in",
      "by",
      "on",
      "to"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Appropriate preposition: 'adhere to' means to stick firmly to rules or terms."
  },
  {
    "id": "prep-61",
    "topic": "preposition",
    "language": "english",
    "number": 61,
    "question": "The more she learnt ___ the American civil war, the more fascinated with it she became.",
    "options": [
      "of",
      "in",
      "at",
      "with"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Verb collocation: 'learn of' means to become aware of or hear about."
  },
  {
    "id": "prep-62",
    "topic": "preposition",
    "language": "english",
    "number": 62,
    "question": "Wordsworth introduced the readers ___ a new kind of poetry.",
    "options": [
      "for",
      "about",
      "in",
      "to"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Verb collocation: 'introduce someone to something'."
  },
  {
    "id": "prep-63",
    "topic": "preposition",
    "language": "english",
    "number": 63,
    "question": "Kavita is accustomed ___ doing work under any type of circumstances.",
    "options": [
      "for",
      "of",
      "with",
      "to"
    ],
    "correctIndex": 3,
    "exams": [
      "Southeast Bank",
      "Eminent 7 in 1"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Fixed preposition: 'accustomed to + V-ing' (asked in Southeast Bank)."
  },
  {
    "id": "prep-64",
    "topic": "preposition",
    "language": "english",
    "number": 64,
    "question": "Kavita is accustomed ___ doing work under any type of circumstances. (Southeast Bank)",
    "options": [
      "for",
      "of",
      "with",
      "to"
    ],
    "correctIndex": 3,
    "exams": [
      "Southeast Bank",
      "Eminent 7 in 1"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Fixed preposition: 'accustomed to + V-ing' (Southeast Bank)."
  },
  {
    "id": "prep-65",
    "topic": "preposition",
    "language": "english",
    "number": 65,
    "question": "Industry is the key ___ success.",
    "options": [
      "for",
      "on",
      "of",
      "into",
      "to"
    ],
    "correctIndex": 4,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Fixed metaphor: 'key to success' (always 'to', never 'of')."
  },
  {
    "id": "prep-66",
    "topic": "preposition",
    "language": "english",
    "number": 66,
    "question": "Jack is inferior ___ Hari in intelligence.",
    "options": [
      "than",
      "to",
      "of",
      "against"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Latin comparative adjective: 'inferior to' (also superior, senior, junior take 'to')."
  },
  {
    "id": "prep-67",
    "topic": "preposition",
    "language": "english",
    "number": 67,
    "question": "The world leaders are not indifferent ___ the spreading of Corona virus.",
    "options": [
      "of",
      "to",
      "with",
      "for"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'indifferent to' means unconcerned or apathetic toward."
  },
  {
    "id": "prep-68",
    "topic": "preposition",
    "language": "english",
    "number": 68,
    "question": "The Ambassador called ___ President yesterday.",
    "options": [
      "on",
      "of",
      "in",
      "at"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Phrasal verb: 'call on' means to pay a formal visit to someone."
  },
  {
    "id": "prep-69",
    "topic": "preposition",
    "language": "english",
    "number": 69,
    "question": "He refused to attend the meeting ___ his illness.",
    "options": [
      "on part of",
      "on point of",
      "on the ground of",
      "with a view to"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Fixed prepositional phrase: 'on the ground of' means because of."
  },
  {
    "id": "prep-70",
    "topic": "preposition",
    "language": "english",
    "number": 70,
    "question": "The ring is made ___ gold.",
    "options": [
      "by",
      "with",
      "of",
      "from"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Material rule: 'made of' when original material remains visible (gold)."
  },
  {
    "id": "prep-71",
    "topic": "preposition",
    "language": "english",
    "number": 71,
    "question": "Shakib Al-Hasan delivered a six ___ the boundary.",
    "options": [
      "upon",
      "on",
      "at",
      "over"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Movement above/across a boundary takes 'over'."
  },
  {
    "id": "prep-72",
    "topic": "preposition",
    "language": "english",
    "number": 72,
    "question": "Bangabandhu was born ___ the village of Tungipara.",
    "options": [
      "in",
      "of",
      "on",
      "at"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Specific birthplace/village phrase structure: 'born in the village of Tungipara'."
  },
  {
    "id": "prep-73",
    "topic": "preposition",
    "language": "english",
    "number": 73,
    "question": "Many studies have shown less heart disease ___ groups ___ low blood cholesterol.",
    "options": [
      "between, of",
      "among, with",
      "in, of",
      "within, at"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "'between' for comparison across two defined groups; 'of' for attribute."
  },
  {
    "id": "prep-74",
    "topic": "preposition",
    "language": "english",
    "number": 74,
    "question": "I am not good ___ translation.",
    "options": [
      "about",
      "of",
      "in",
      "at"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Fixed collocation: 'good at' expresses skill in a subject or task."
  },
  {
    "id": "prep-75",
    "topic": "preposition",
    "language": "english",
    "number": 75,
    "question": "Mr. Joynal was absolved ___ the criminal case.",
    "options": [
      "with",
      "of",
      "with",
      "off"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'absolved of' (or from) blame, guilt, or a criminal case."
  },
  {
    "id": "prep-76",
    "topic": "preposition",
    "language": "english",
    "number": 76,
    "question": "The mysterious package was hidden ___ the floorboards.",
    "options": [
      "below",
      "between",
      "onto",
      "without"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Spatial position underneath a surface takes 'below'."
  },
  {
    "id": "prep-77",
    "topic": "preposition",
    "language": "english",
    "number": 77,
    "question": "The artist painted a beautiful scene ___ a canvas.",
    "options": [
      "among",
      "upon",
      "against",
      "beside"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Surface placement in formal/artistic phrasing ('painted upon a canvas')."
  },
  {
    "id": "prep-78",
    "topic": "preposition",
    "language": "english",
    "number": 78,
    "question": "He is skilled ___ both science and art.",
    "options": [
      "with",
      "in",
      "at",
      "under"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Contextual usage: 'skilled with' tools/domains in this question bank."
  },
  {
    "id": "prep-79",
    "topic": "preposition",
    "language": "english",
    "number": 79,
    "question": "She insisted ___ going to the concert despite the rain.",
    "options": [
      "on",
      "about",
      "for",
      "by"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'insist on + V-ing' means to demand firmly."
  },
  {
    "id": "prep-80",
    "topic": "preposition",
    "language": "english",
    "number": 80,
    "question": "The detective was able to solve the case ___ careful observation.",
    "options": [
      "though",
      "along",
      "towards",
      "during"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Concessive connector tested in sentence completion."
  },
  {
    "id": "prep-81",
    "topic": "preposition",
    "language": "english",
    "number": 81,
    "question": "The retired professor decided ___ put ___ a job as an advisor of the Central ___ Bank.",
    "options": [
      "to, up, for",
      "to, in, to",
      "to, in, for",
      "to, up, with"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Collocation: 'decided to put in for a job' (apply for a post)."
  },
  {
    "id": "prep-82",
    "topic": "preposition",
    "language": "english",
    "number": 82,
    "question": "Several rivers in our country are going ___ the pangs of death.",
    "options": [
      "in",
      "by",
      "after",
      "through"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Phrasal verb: 'go through' means to experience or suffer hardship."
  },
  {
    "id": "prep-83",
    "topic": "preposition",
    "language": "english",
    "number": 83,
    "question": "Flowers have existed in the earth ___ prehistoric time.",
    "options": [
      "in",
      "of",
      "since",
      "for"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Point in distant past takes 'since' (since prehistoric time)."
  },
  {
    "id": "prep-84",
    "topic": "preposition",
    "language": "english",
    "number": 84,
    "question": "A good teacher never hankers ___ money.",
    "options": [
      "at",
      "on",
      "in",
      "after"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Phrasal verb: 'hanker after' means to crave or long for (especially money/fame)."
  },
  {
    "id": "prep-85",
    "topic": "preposition",
    "language": "english",
    "number": 85,
    "question": "For corrupt people, a nation will surely sink ___ oblivion.",
    "options": [
      "down",
      "of",
      "into",
      "in"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Directional change of state: 'sink into oblivion'."
  },
  {
    "id": "prep-86",
    "topic": "preposition",
    "language": "english",
    "number": 86,
    "question": "We have ___ us including people, houses, water, air etc. is called environment.",
    "options": [
      "in",
      "with",
      "around",
      "of"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Spatial preposition: 'around us' refers to our surrounding environment."
  },
  {
    "id": "prep-87",
    "topic": "preposition",
    "language": "english",
    "number": 87,
    "question": "He had to repent ___ what he has done.",
    "options": [
      "at",
      "of",
      "over",
      "for"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'repent of' means to feel remorse for past actions."
  },
  {
    "id": "prep-88",
    "topic": "preposition",
    "language": "english",
    "number": 88,
    "question": "Tomal behaves strangely at times and therefore nobody gets ___ him.",
    "options": [
      "about",
      "thought",
      "along",
      "up"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Phrasal verb: 'get along (with)' means to have a friendly relationship."
  },
  {
    "id": "prep-89",
    "topic": "preposition",
    "language": "english",
    "number": 89,
    "question": "Choose the appropriate preposition to complete the sentence: \"The baby clings ___ his mother's cloak.\"",
    "options": [
      "to",
      "with",
      "at",
      "from"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Appropriate preposition: 'cling to' means to hold on tightly to someone/something."
  },
  {
    "id": "prep-90",
    "topic": "preposition",
    "language": "english",
    "number": 90,
    "question": "You cannot get this book ___ such a price.",
    "options": [
      "for",
      "at",
      "with",
      "on"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Price/rate preposition: 'at such a price' / 'at a high price'."
  },
  {
    "id": "prep-91",
    "topic": "preposition",
    "language": "english",
    "number": 91,
    "question": "Do not quarrel over the money. Share it ___ the five of you.",
    "options": [
      "among",
      "between",
      "equally",
      "by"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Distribution among more than two people takes 'among' (five of you)."
  },
  {
    "id": "prep-92",
    "topic": "preposition",
    "language": "english",
    "number": 92,
    "question": "We pondered deeply ___ the best course of action to be taken.",
    "options": [
      "about",
      "over",
      "upon",
      "as to"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Verb collocation: 'ponder over' means to think deeply about something."
  },
  {
    "id": "prep-93",
    "topic": "preposition",
    "language": "english",
    "number": 93,
    "question": "The man who connives ___ the faults of his children is their worst enemy.",
    "options": [
      "with",
      "at",
      "of",
      "on"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'connive at' means to overlook or pretend not to notice faults."
  },
  {
    "id": "prep-94",
    "topic": "preposition",
    "language": "english",
    "number": 94,
    "question": "The passengers were very happy ___ the friendly and warm treatment given to them.",
    "options": [
      "by",
      "about",
      "from",
      "to"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Adjective collocation: 'happy about' a situation or treatment."
  },
  {
    "id": "prep-95",
    "topic": "preposition",
    "language": "english",
    "number": 95,
    "question": "Although ballet and modern dance are both concerned ___ the movement in space, training for ballet is more rigorous than for modern dance.",
    "options": [
      "with",
      "to",
      "in",
      "of"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Contextual collocation: 'concerned in' meaning involved in or connected with."
  },
  {
    "id": "prep-96",
    "topic": "preposition",
    "language": "english",
    "number": 96,
    "question": "Unfortunately we had to cancel it owing ___ the bad weather.",
    "options": [
      "in",
      "for",
      "of",
      "to"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Fixed phrase: 'owing to' means because of / due to."
  },
  {
    "id": "prep-97",
    "topic": "preposition",
    "language": "english",
    "number": 97,
    "question": "She was accustomed ___ plain living.",
    "options": [
      "to",
      "of",
      "in",
      "by"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Fixed preposition: 'accustomed to' (accustomed to plain living)."
  },
  {
    "id": "prep-98",
    "topic": "preposition",
    "language": "english",
    "number": 98,
    "question": "We must not approve ___ such a conduct.",
    "options": [
      "for",
      "to",
      "of",
      "with"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'approve of' means to consider acceptable or good."
  },
  {
    "id": "prep-99",
    "topic": "preposition",
    "language": "english",
    "number": 99,
    "question": "Which of the following sentences is correct?",
    "options": [
      "He agreed at my proposal.",
      "He agreed for my proposal.",
      "He agreed to my proposal.",
      "He agreed with my proposal."
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: 'agree to a proposal/plan' (vs 'agree with a person', 'agree on a point')."
  },
  {
    "id": "prep-100",
    "topic": "preposition",
    "language": "english",
    "number": 100,
    "question": "He was absorbed ___ his book that he didn't notice the time passing.",
    "options": [
      "with",
      "to",
      "in",
      "by"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'absorbed in' means deeply engrossed in an activity."
  },
  {
    "id": "prep-101",
    "topic": "preposition",
    "language": "english",
    "number": 101,
    "question": "They traveled ___ the mountains to reach the remote village.",
    "options": [
      "across",
      "over",
      "through",
      "around"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Movement across a high barrier takes 'over' (traveled over the mountains)."
  },
  {
    "id": "prep-102",
    "topic": "preposition",
    "language": "english",
    "number": 102,
    "question": "The ship is bound ___ Sri Lanka.",
    "options": [
      "for",
      "of",
      "to",
      "by"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Fixed preposition: 'bound for' a destination (the ship is bound for Sri Lanka)."
  },
  {
    "id": "prep-103",
    "topic": "preposition",
    "language": "english",
    "number": 103,
    "question": "You are to conform ___ the rules of the organization.",
    "options": [
      "of",
      "to",
      "on",
      "with"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'conform to' means to obey or follow rules/standards."
  },
  {
    "id": "prep-104",
    "topic": "preposition",
    "language": "english",
    "number": 104,
    "question": "Passengers are not allowed to use cell phones ___ airplanes.",
    "options": [
      "with",
      "at",
      "of",
      "on"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Transport surface/vehicle rule: 'on airplanes / on a bus / on a train'."
  },
  {
    "id": "prep-105",
    "topic": "preposition",
    "language": "english",
    "number": 105,
    "question": "He has been very indulgent ___ his children.",
    "options": [
      "to",
      "of",
      "by",
      "in"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Appropriate preposition: 'indulgent to' means overly lenient toward someone."
  },
  {
    "id": "prep-106",
    "topic": "preposition",
    "language": "english",
    "number": 106,
    "question": "Now it is ten o'clock ___ my watch.",
    "options": [
      "form",
      "by",
      "at",
      "off"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Watch/clock idiom: always 'by my watch' (never 'in' or 'on')."
  },
  {
    "id": "prep-107",
    "topic": "preposition",
    "language": "english",
    "number": 107,
    "question": "Credit Tk. 5000 ___ my account.",
    "options": [
      "in",
      "with",
      "to",
      "against"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Banking collocation: 'credit money to an account' (vs 'credit account with money')."
  },
  {
    "id": "prep-108",
    "topic": "preposition",
    "language": "english",
    "number": 108,
    "question": "The room is filled ___ smoke.",
    "options": [
      "by",
      "on",
      "to",
      "with"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Passive/adjective collocation: 'filled with' (smoke/water/joy)."
  },
  {
    "id": "prep-109",
    "topic": "preposition",
    "language": "english",
    "number": 109,
    "question": "He walked ___ the bank of the river.",
    "options": [
      "along",
      "over",
      "below",
      "on"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Movement parallel to a line/edge takes 'along' (walked along the bank)."
  },
  {
    "id": "prep-110",
    "topic": "preposition",
    "language": "english",
    "number": 110,
    "question": "Zakia parted ___ her parents in tears.",
    "options": [
      "by",
      "of",
      "from",
      "with"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: 'part from' a person (parents/friend); 'part with' a thing/money."
  },
  {
    "id": "prep-111",
    "topic": "preposition",
    "language": "english",
    "number": 111,
    "question": "Keep clear ___ wicked boys.",
    "options": [
      "of",
      "from",
      "out",
      "with"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Idiomatic phrase: 'keep clear of' means to stay away from / avoid."
  },
  {
    "id": "prep-112",
    "topic": "preposition",
    "language": "english",
    "number": 112,
    "question": "Rahim's speech pointed ___ some of our defects.",
    "options": [
      "to",
      "towards",
      "on",
      "at"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Directional phrase: 'pointed towards' means directed attention toward."
  },
  {
    "id": "prep-113",
    "topic": "preposition",
    "language": "english",
    "number": 113,
    "question": "Karim's story is devoid ___ truth.",
    "options": [
      "from",
      "to",
      "of",
      "through"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'devoid of' means completely lacking something."
  },
  {
    "id": "prep-114",
    "topic": "preposition",
    "language": "english",
    "number": 114,
    "question": "There is no hindrance ___ his going there.",
    "options": [
      "over",
      "to",
      "at",
      "on"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Noun collocation: 'hindrance to' (an obstacle to progress/going)."
  },
  {
    "id": "prep-115",
    "topic": "preposition",
    "language": "english",
    "number": 115,
    "question": "I have distaste ___ publicity.",
    "options": [
      "for",
      "about",
      "against",
      "at"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Noun collocation: 'distaste for' means dislike of or aversion to."
  },
  {
    "id": "prep-116",
    "topic": "preposition",
    "language": "english",
    "number": 116,
    "question": "He should be ashamed ___ his misconduct.",
    "options": [
      "of",
      "to",
      "at",
      "for"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'ashamed of' means feeling guilt or embarrassment about."
  },
  {
    "id": "prep-117",
    "topic": "preposition",
    "language": "english",
    "number": 117,
    "question": "I have a passion ___ art and music.",
    "options": [
      "about",
      "of",
      "in",
      "for"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Noun collocation: 'passion for' means strong enthusiasm or love for."
  },
  {
    "id": "prep-118",
    "topic": "preposition",
    "language": "english",
    "number": 118,
    "question": "He is definitely blind ___ his faults.",
    "options": [
      "of",
      "to",
      "with",
      "in"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: 'blind to' faults/reality (ignores); 'blind of/in' an eye (physical blindness)."
  },
  {
    "id": "prep-119",
    "topic": "preposition",
    "language": "english",
    "number": 119,
    "question": "A private secretary cannot have authority ___ his boss.",
    "options": [
      "on",
      "for",
      "over",
      "in"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: 'authority over' a person; 'authority on' a subject."
  },
  {
    "id": "prep-120",
    "topic": "preposition",
    "language": "english",
    "number": 120,
    "question": "I have credited Tk 5000 ___ your account.",
    "options": [
      "in",
      "with",
      "against",
      "to"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Banking collocation: 'credit Tk 5000 to your account'."
  },
  {
    "id": "prep-121",
    "topic": "preposition",
    "language": "english",
    "number": 121,
    "question": "He was charged ___ treason.",
    "options": [
      "with",
      "of",
      "off",
      "for"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'charged with' an offence or crime (treason)."
  },
  {
    "id": "prep-122",
    "topic": "preposition",
    "language": "english",
    "number": 122,
    "question": "He persisted ___ misunderstanding me.",
    "options": [
      "at",
      "on",
      "in",
      "about"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'persist in + V-ing' (vs 'insist on')."
  },
  {
    "id": "prep-123",
    "topic": "preposition",
    "language": "english",
    "number": 123,
    "question": "His conduct is bad, and his honesty is not ___ suspicion.",
    "options": [
      "above",
      "beyond",
      "under",
      "in"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Idiomatic phrase: 'above suspicion' means too honest to be suspected."
  },
  {
    "id": "prep-124",
    "topic": "preposition",
    "language": "english",
    "number": 124,
    "question": "Fate smiles ___ those who untiringly grapple with stark realities of life.",
    "options": [
      "with",
      "over",
      "on",
      "round"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Idiomatic phrase: 'smile on/upon' means to favor or bring good fortune."
  },
  {
    "id": "prep-125",
    "topic": "preposition",
    "language": "english",
    "number": 125,
    "question": "'Among' is a preposition used when ___ persons are involved.",
    "options": [
      "one",
      "two",
      "three or more",
      "none of these"
    ],
    "correctIndex": 2,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Grammar rule: 'between' for two; 'among' for three or more persons/things."
  },
  {
    "id": "prep-126",
    "topic": "preposition",
    "language": "english",
    "number": 126,
    "question": "I was alarmed ___ the news of my brother's illness.",
    "options": [
      "in",
      "at",
      "of",
      "on"
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Appropriate preposition: 'alarmed at' bad news or an event."
  },
  {
    "id": "prep-127",
    "topic": "preposition",
    "language": "english",
    "number": 127,
    "question": "A great writer adopts a style appropriate ___ his subject.",
    "options": [
      "to",
      "by",
      "with",
      "over"
    ],
    "correctIndex": 0,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Appropriate preposition: 'appropriate to' (or for) a subject/occasion."
  },
  {
    "id": "prep-128",
    "topic": "preposition",
    "language": "english",
    "number": 128,
    "question": "Which sentence uses the correct preposition?",
    "options": [
      "The pen is into the chair.",
      "The pen is under the chair.",
      "The pen is with chair.",
      "The pen is below of the chair."
    ],
    "correctIndex": 1,
    "exams": [
      "Eminent 7 in 1"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Basic spatial preposition: 'under the chair'."
  },
  {
    "id": "prep-129",
    "topic": "preposition",
    "language": "english",
    "number": 129,
    "question": "The principal made an inquiry ___ the case.",
    "options": [
      "at",
      "in",
      "of",
      "into"
    ],
    "correctIndex": 3,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Noun collocation: 'inquiry into' means formal investigation of a case."
  },
  {
    "id": "prep-130",
    "topic": "preposition",
    "language": "english",
    "number": 130,
    "question": "You must apologize ___ him ___ your rudeness.",
    "options": [
      "with, by",
      "for, to",
      "to, of",
      "at, for",
      "to, for"
    ],
    "correctIndex": 4,
    "exams": [
      "Eminent 7 in 1 (Bank & Job)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Double preposition rule: 'apologize to [person] for [mistake/rudeness]'."
  },
  {
    "id": "sent-1",
    "topic": "sentence",
    "language": "english",
    "number": 1,
    "question": "The correct simple sentence of 'Although he spoke clumsily, I listened to him very carefully.'",
    "options": [
      "Though his speech is was clumsy, I listened to him carefully.",
      "Despite the clumsiness of his speech, I listened to him carefully.",
      "He spoke clumsily, then I listened to him carefully.",
      "Despite speaking clumsy manner, I listened to him carefully."
    ],
    "correctIndex": 1,
    "exams": [
      "RU (K) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: 'Though/Although' (Complex) or 'but' (Compound) becomes 'In spite of / Despite + noun/V-ing' in a Simple sentence."
  },
  {
    "id": "sent-2",
    "topic": "sentence",
    "language": "english",
    "number": 2,
    "question": "Compound form of 'I will kill you if you don't speak the truth.'",
    "options": [
      "Speak the truth or I will kill you.",
      "I will kill you, if you do not speak the truth.",
      "I will not kill you if you speak the truth.",
      "Speak the truth, then I will not kill you."
    ],
    "correctIndex": 0,
    "exams": [
      "JU (G) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-3",
    "topic": "sentence",
    "language": "english",
    "number": 3,
    "question": "Simple form of 'The boy was diligent, so the teacher praised him.'",
    "options": [
      "The boy was diligence as the teacher praised him.",
      "The teacher praised the boy for his diligent.",
      "The teacher praised the boy for his diligence.",
      "The boy was praised by the teacher for his diligence."
    ],
    "correctIndex": 2,
    "exams": [
      "JU (G) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-4",
    "topic": "sentence",
    "language": "english",
    "number": 4,
    "question": "Choose the correct complex form: 'Weather permitting, the match will be held tomorrow afternoon.'",
    "options": [
      "As weather permits, the match will be held tomorrow afternoon.",
      "Because weather permits, the match will be held tomorrow afternoon.",
      "If weather permitted, the match would be held tomorrow afternoon.",
      "If weather permits, the match will be held tomorrow afternoon."
    ],
    "correctIndex": 3,
    "exams": [
      "JnU (A) 16-17"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-5",
    "topic": "sentence",
    "language": "english",
    "number": 5,
    "question": "Which one is the correct sentence?",
    "options": [
      "Although he is poor, he is honest.",
      "Although he is poor, so he is honest.",
      "Although he is poor, but he is honest.",
      "Although he is poor and he is honest."
    ],
    "correctIndex": 0,
    "exams": [
      "JnU (D) 16-17"
    ],
    "repeatCount": 5,
    "importance": 3,
    "explanation": "Rule: Subordinating conjunction 'Though / Although' introduces a Complex sentence showing contrast."
  },
  {
    "id": "sent-6",
    "topic": "sentence",
    "language": "english",
    "number": 6,
    "question": "Simple form of 'It is certain that he will come.'",
    "options": [
      "He will certainly come.",
      "Surely he will come.",
      "His coming is more than certain.",
      "There is a certainty in his coming."
    ],
    "correctIndex": 0,
    "exams": [
      "IU (C) 14-15"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-7",
    "topic": "sentence",
    "language": "english",
    "number": 7,
    "question": "Simple form of 'When the sun set we reached home.'",
    "options": [
      "The sun having set we reached home.",
      "The sun set in we reached home.",
      "The sun being set we reached home.",
      "We reached home after setting the sun."
    ],
    "correctIndex": 3,
    "exams": [
      "IU (C) 14-15"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Rule: Time/reason clauses transform between Participle/Nominative Absolute (Simple), 'When/Since/As' (Complex), and 'and/so' (Compound)."
  },
  {
    "id": "sent-8",
    "topic": "sentence",
    "language": "english",
    "number": 8,
    "question": "'You should not be a borrower or lender.' Make it compound without changing meaning.",
    "options": [
      "Do not be a borrower and a lender.",
      "Never be a borrower and a lender.",
      "Neither a borrower nor a lender be.",
      "Do not borrow and lent."
    ],
    "correctIndex": 2,
    "exams": [
      "RU (Darshan) 05-06"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: Negative conditional ('If you do not / Unless') converts to Compound using 'Imperative + or / else'."
  },
  {
    "id": "sent-9",
    "topic": "sentence",
    "language": "english",
    "number": 9,
    "question": "Choose the simple one for 'Speak the truth and I shall pardon you.'",
    "options": [
      "If you speak the truth, and I shall pardon you.",
      "In the event of your speaking truth, I shall pardon you.",
      "Speak the truth, and I shall pardon you.",
      "When you speak the truth, then I shall pardon you."
    ],
    "correctIndex": 1,
    "exams": [
      "RU (04-05)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-10",
    "topic": "sentence",
    "language": "english",
    "number": 10,
    "question": "Find the compound form of 'If you do not move, you will die.'",
    "options": [
      "Move and die.",
      "You cannot move and die.",
      "Move or die.",
      "Let him move or he will die."
    ],
    "correctIndex": 2,
    "exams": [
      "CU (A) 19-20"
    ],
    "repeatCount": 5,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-11",
    "topic": "sentence",
    "language": "english",
    "number": 11,
    "question": "'He appeared at the examination but failed.' Transform into complex.",
    "options": [
      "Though he appeared at the examination but failed.",
      "He was appeared at the examination but failed.",
      "Having he appeared at the examination but failed.",
      "Being he appeared at the examination but failed."
    ],
    "correctIndex": 0,
    "exams": [
      "RU (B) 19-20"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: Contrastive Complex ('Though/Although') transforms to Compound with coordinating conjunction 'but'."
  },
  {
    "id": "sent-12",
    "topic": "sentence",
    "language": "english",
    "number": 12,
    "question": "Correct simple sentence of 'I know that Jim is an honest boy.'",
    "options": [
      "I know Jim to be an honest boy.",
      "I know the reason of Jim's honesty.",
      "I know Jim to is an honest boy.",
      "I know Jim's honesty."
    ],
    "correctIndex": 0,
    "exams": [
      "RU (B) 18-19"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-13",
    "topic": "sentence",
    "language": "english",
    "number": 13,
    "question": "'You have done a mistake and I know it.' (Make it simple)",
    "options": [
      "I know your mistake.",
      "I know the mistake that you have done.",
      "Do not do the mistake any more.",
      "Do you know your mistake?"
    ],
    "correctIndex": 0,
    "exams": [
      "RU (B) 18-19"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-14",
    "topic": "sentence",
    "language": "english",
    "number": 14,
    "question": "'Ten years have passed since his father died.' Make it simple.",
    "options": [
      "His father died since ten years.",
      "His father has died ten years ago.",
      "His father died ten years ago.",
      "His father has died for ten years."
    ],
    "correctIndex": 2,
    "exams": [
      "RU (A1) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: Time/reason clauses transform between Participle/Nominative Absolute (Simple), 'When/Since/As' (Complex), and 'and/so' (Compound)."
  },
  {
    "id": "sent-15",
    "topic": "sentence",
    "language": "english",
    "number": 15,
    "question": "'I know him.' Correct complex sentence:",
    "options": [
      "I know who was he.",
      "I know who he is.",
      "Who is he I know.",
      "I know what is he."
    ],
    "correctIndex": 1,
    "exams": [
      "RU (B) 16-17"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-16",
    "topic": "sentence",
    "language": "english",
    "number": 16,
    "question": "Compound form of 'Without doing you will die.'",
    "options": [
      "Do and then die.",
      "Either do or die.",
      "Do or you will die.",
      "Do or die."
    ],
    "correctIndex": 3,
    "exams": [
      "IU (H) 17-18"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Rule: Negative conditional ('If you do not / Unless') converts to Compound using 'Imperative + or / else'."
  },
  {
    "id": "sent-17",
    "topic": "sentence",
    "language": "english",
    "number": 17,
    "question": "'When we woke up, it was raining.' (Make it simple)",
    "options": [
      "At the time of his waking it was raining.",
      "He woke up and it was raining.",
      "He was wokeing up and it was raining.",
      "He was woke up and at the same time it was raining."
    ],
    "correctIndex": 0,
    "exams": [
      "RU (I) 16-17"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: Time/reason clauses transform between Participle/Nominative Absolute (Simple), 'When/Since/As' (Complex), and 'and/so' (Compound)."
  },
  {
    "id": "sent-18",
    "topic": "sentence",
    "language": "english",
    "number": 18,
    "question": "Complex form of 'They cried out at the top of their voice.'",
    "options": [
      "They cried out so loudly that their voice weakened.",
      "They cried out as highly as they expected.",
      "They cried out as loudly as they could.",
      "They cried out as loudly as was possible."
    ],
    "correctIndex": 2,
    "exams": [
      "IU (B) 15-16"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-19",
    "topic": "sentence",
    "language": "english",
    "number": 19,
    "question": "'You must work hard to succeed' (into compound one)",
    "options": [
      "If you work hard you will not fail.",
      "You must work hard not for failing.",
      "You must work hard to avoid failing.",
      "You must work hard or you will fail."
    ],
    "correctIndex": 3,
    "exams": [
      "JnU (D) 14-15"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Rule: Negative conditional ('If you do not / Unless') converts to Compound using 'Imperative + or / else'."
  },
  {
    "id": "sent-20",
    "topic": "sentence",
    "language": "english",
    "number": 20,
    "question": "'I do not know the cause of his silence.' Make it complex.",
    "options": [
      "I do not know why he is silent.",
      "I do not know why he was silent.",
      "I know nothing why he is silent.",
      "None of these."
    ],
    "correctIndex": 0,
    "exams": [
      "CU (G) 08-09"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-21",
    "topic": "sentence",
    "language": "english",
    "number": 21,
    "question": "'His silence proves that he is guilty.' Its simple form is:",
    "options": [
      "His silent proves his guiltiness.",
      "His silence proves his guilt.",
      "He is silent because he is guilty.",
      "His silence shows him guilty."
    ],
    "correctIndex": 1,
    "exams": [
      "MASTER (Grammar Practice)"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-22",
    "topic": "sentence",
    "language": "english",
    "number": 22,
    "question": "Choose the appropriate simple sentence of 'The student was disobedient and so the teacher punished him.'",
    "options": [
      "The teacher punished the student because he was disobedient.",
      "As the student was disobedient teacher punished him.",
      "The teacher punished the student for disobedience.",
      "The teacher punished the student since he was disobedient."
    ],
    "correctIndex": 2,
    "exams": [
      "BEZA (AM) 18"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-23",
    "topic": "sentence",
    "language": "english",
    "number": 23,
    "question": "'He gave a dress which was expensive.' (Simple)",
    "options": [
      "He gave me a dress expensive.",
      "He gave me dress and it was expensive.",
      "He gave me a expensive dress.",
      "He gave me an expensive dress."
    ],
    "correctIndex": 3,
    "exams": [
      "14th Teacher Reg. 17"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-24",
    "topic": "sentence",
    "language": "english",
    "number": 24,
    "question": "Simple sentence of 'Munir is a boy who is good.'",
    "options": [
      "Munir is being a good boy.",
      "Munir is not an ugly boy.",
      "Muir has been a good boy.",
      "Munir is a good boy."
    ],
    "correctIndex": 3,
    "exams": [
      "BRTA Motor Inspector 17"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-25",
    "topic": "sentence",
    "language": "english",
    "number": 25,
    "question": "'I saw him going to market.' (Compound)",
    "options": [
      "I saw him and he was going to market.",
      "I saw him who was going to market.",
      "I saw him and he to go to market.",
      "I go to market which he was."
    ],
    "correctIndex": 0,
    "exams": [
      "14th Teacher Reg. 17"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-26",
    "topic": "sentence",
    "language": "english",
    "number": 26,
    "question": "'He worked very hard so that he could succeed in life.' (Compound)",
    "options": [
      "He worked very hard but he could not succeed in life.",
      "He worked very hard and he succeeded in life.",
      "He worked very hard in order to succeed in life.",
      "He wanted to succeed in life and so he worked very hard."
    ],
    "correctIndex": 3,
    "exams": [
      "13th Teacher Reg. (2) 16"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: Negative conditional ('If you do not / Unless') converts to Compound using 'Imperative + or / else'."
  },
  {
    "id": "sent-27",
    "topic": "sentence",
    "language": "english",
    "number": 27,
    "question": "Complex form of 'Study hard or you will fail.'",
    "options": [
      "If you do not study hard, you will fail.",
      "If you study hard, you will fail.",
      "If you not study hard, you will fail.",
      "In case of your study hard, you will fail."
    ],
    "correctIndex": 0,
    "exams": [
      "MASTER (Grammar Practice)"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Rule: Conditional Simple ('By / Without + V-ing') expands into Complex ('If...') or Compound ('and / or')."
  },
  {
    "id": "sent-28",
    "topic": "sentence",
    "language": "english",
    "number": 28,
    "question": "Choose the correct sentence.",
    "options": [
      "Though he is strong but he is lazy.",
      "Though he is strong, he is lazy.",
      "Though he is strong, yet he is lazy.",
      "Though he is strong or he is lazy."
    ],
    "correctIndex": 1,
    "exams": [
      "JnU (Jan) 14-15"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: Subordinating conjunction 'Though / Although' introduces a Complex sentence showing contrast."
  },
  {
    "id": "sent-29",
    "topic": "sentence",
    "language": "english",
    "number": 29,
    "question": "'Though he is poor, he is honest.' (Simple)",
    "options": [
      "Despite his poor, he is honest.",
      "In spite of having poor, he is honest.",
      "Despite his poverty, he is honest.",
      "Despite his honesty, he is poor."
    ],
    "correctIndex": 2,
    "exams": [
      "8th Teacher Reg. 12"
    ],
    "repeatCount": 5,
    "importance": 3,
    "explanation": "Rule: 'Though/Although' (Complex) or 'but' (Compound) becomes 'In spite of / Despite + noun/V-ing' in a Simple sentence."
  },
  {
    "id": "sent-30",
    "topic": "sentence",
    "language": "english",
    "number": 30,
    "question": "Convert to complex: 'You are too young to understand.'",
    "options": [
      "You are very young that you do not understand.",
      "You are so young that you do not understand.",
      "You are not old so you cannot understand.",
      "You are so young that you cannot understand."
    ],
    "correctIndex": 3,
    "exams": [
      "Foreign Ministry 06"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: 'too + adj + to + V1' (Simple) transforms to 'so + adj + that + subject + cannot/could not + V1' (Complex)."
  },
  {
    "id": "sent-31",
    "topic": "sentence",
    "language": "english",
    "number": 31,
    "question": "Change into complex: 'Tell me your name.'",
    "options": [
      "Tell me what is your name.",
      "Tell me the name you bear.",
      "Tell me what your name.",
      "Tell me what your name is."
    ],
    "correctIndex": 3,
    "exams": [
      "Govt. Asst. Teacher 98"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-32",
    "topic": "sentence",
    "language": "english",
    "number": 32,
    "question": "'A rolling stone gathers no moss.' The complex form of the sentence is:",
    "options": [
      "Since a stone is rolling, it gathers no moss.",
      "Though a stone is rolls, it gathers no moss.",
      "A stone what rolls gathers no moss.",
      "A stone that rolls gathers no moss."
    ],
    "correctIndex": 3,
    "exams": [
      "37th BCS"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-33",
    "topic": "sentence",
    "language": "english",
    "number": 33,
    "question": "Select the right compound structure of 'Though he is poor, he is honest.'",
    "options": [
      "He is poor and honest.",
      "As he is poor, he is honest.",
      "He is poor but honest.",
      "Since he is poor, he is honest."
    ],
    "correctIndex": 2,
    "exams": [
      "38th BCS"
    ],
    "repeatCount": 5,
    "importance": 3,
    "explanation": "Rule: Contrastive Complex ('Though/Although') transforms to Compound with coordinating conjunction 'but'."
  },
  {
    "id": "sent-34",
    "topic": "sentence",
    "language": "english",
    "number": 34,
    "question": "'Move or die.' (Simple)",
    "options": [
      "You move, you will die.",
      "In case of your failure to move, you will die.",
      "If you move, you will die.",
      "Move and die."
    ],
    "correctIndex": 1,
    "exams": [
      "16th Teacher Reg. 19"
    ],
    "repeatCount": 5,
    "importance": 3,
    "explanation": "Rule: Negative condition ('If...not / Unless / Or') becomes 'In case of failure to / Without + V-ing' in Simple."
  },
  {
    "id": "sent-35",
    "topic": "sentence",
    "language": "english",
    "number": 35,
    "question": "'Do or die' (Make it simple)",
    "options": [
      "By doing you will die.",
      "Without doing you will die.",
      "By doing you won't die.",
      "Without doing you won't die."
    ],
    "correctIndex": 1,
    "exams": [
      "MASTER (Grammar Practice)"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Rule: Negative condition ('If...not / Unless / Or') becomes 'In case of failure to / Without + V-ing' in Simple."
  },
  {
    "id": "sent-36",
    "topic": "sentence",
    "language": "english",
    "number": 36,
    "question": "'I went there to seek a job.' (Compound)",
    "options": [
      "I went there and seeked a job.",
      "I went there so that I could seek a job.",
      "I went there for seeking a job.",
      "I went there and sought a job."
    ],
    "correctIndex": 3,
    "exams": [
      "MASTER (Grammar Practice)"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-37",
    "topic": "sentence",
    "language": "english",
    "number": 37,
    "question": "'Unless you work hard, you will not succeed.' (Compound)",
    "options": [
      "Without working hard and you will not succeed.",
      "Work hard or you will not succeed.",
      "Work hard and you will not succeed.",
      "You work hard and will not succeed."
    ],
    "correctIndex": 1,
    "exams": [
      "MASTER (Grammar Practice)"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Rule: Negative conditional ('If you do not / Unless') converts to Compound using 'Imperative + or / else'."
  },
  {
    "id": "sent-38",
    "topic": "sentence",
    "language": "english",
    "number": 38,
    "question": "Which is the complex sentence: 'Unfortunately, he failed'?",
    "options": [
      "He is unfortunately failed.",
      "It is unfortunately that he failed.",
      "He is failed unfortunately.",
      "It is unfortunate that he failed."
    ],
    "correctIndex": 3,
    "exams": [
      "MASTER (Grammar Practice)"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-39",
    "topic": "sentence",
    "language": "english",
    "number": 39,
    "question": "Change into complex: 'Without your help he can do nothing.'",
    "options": [
      "Without your help what can he do.",
      "Unless you help him he can do nothing.",
      "He can do nothing without your help.",
      "He cannot do anything unless you help him."
    ],
    "correctIndex": 1,
    "exams": [
      "MASTER (Grammar Practice)"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Rule: Conditional Simple ('By / Without + V-ing') expands into Complex ('If...') or Compound ('and / or')."
  },
  {
    "id": "sent-40",
    "topic": "sentence",
    "language": "english",
    "number": 40,
    "question": "Choose the simple sentence of 'This is the needle with which she knits.'",
    "options": [
      "This is her knitting needle.",
      "This is the needle the she uses for knitting.",
      "This is the needle for knitting.",
      "This needle can be used for knitting."
    ],
    "correctIndex": 0,
    "exams": [
      "MASTER (Grammar Practice)"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-41",
    "topic": "sentence",
    "language": "english",
    "number": 41,
    "question": "'It is beyond doubt that he is a brave man.' (Simple)",
    "options": [
      "It is doubtless that he is a brave man.",
      "There is no doubt that he is a brave man.",
      "Undoubtedly he is a brave man.",
      "He is a brave man and there is no doubt about it."
    ],
    "correctIndex": 2,
    "exams": [
      "MASTER (Grammar Practice)"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-42",
    "topic": "sentence",
    "language": "english",
    "number": 42,
    "question": "'Certainly, I shall stand by you.' (Complex)",
    "options": [
      "I shall stand by you and it is certain.",
      "It is certain that I shall stand by you.",
      "It is certainly that I shall stand by you.",
      "There is no doubt that I shall stand by you."
    ],
    "correctIndex": 1,
    "exams": [
      "MASTER (Grammar Practice)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-43",
    "topic": "sentence",
    "language": "english",
    "number": 43,
    "question": "'It is man who is the maker of his own fortune.' (Simple)",
    "options": [
      "Man is the maker of his own fortune.",
      "Man makes his own fortune.",
      "Men are makers of his own fortune.",
      "Men make his own fortune."
    ],
    "correctIndex": 0,
    "exams": [
      "6th Teacher Reg. 10"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-44",
    "topic": "sentence",
    "language": "english",
    "number": 44,
    "question": "'I have no money that I can spare.' (Simple sentence is)",
    "options": [
      "I have no money to spare.",
      "I have not so money to be spared.",
      "I have money but not to spare."
    ],
    "correctIndex": 0,
    "exams": [
      "MASTER (Grammar Practice)"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-45",
    "topic": "sentence",
    "language": "english",
    "number": 45,
    "question": "Proper simple form of 'Only those who are the fittest will survive.'",
    "options": [
      "Only the fittest will survive.",
      "None but the fittests will survive.",
      "The fittest people will survive.",
      "The unfit will die."
    ],
    "correctIndex": 0,
    "exams": [
      "BU B 15-16"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Affirmative-to-Negative rule: 'Only / Alone' for a person becomes 'None but', and for things becomes 'Nothing but'."
  },
  {
    "id": "sent-46",
    "topic": "sentence",
    "language": "english",
    "number": 46,
    "question": "Identify the correct transformation of 'Health is wealth' into complex.",
    "options": [
      "Health and wealth are the same.",
      "It is health which is wealth.",
      "Health is wealthy.",
      "Health is a good wealth."
    ],
    "correctIndex": 1,
    "exams": [
      "DU C 00-01"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-47",
    "topic": "sentence",
    "language": "english",
    "number": 47,
    "question": "Complex: 'He confessed his guilt.'",
    "options": [
      "He confessed when he became guilty.",
      "He confessed that he was guilty.",
      "He confessed because he was guilty.",
      "He confessed though he was not guilty."
    ],
    "correctIndex": 1,
    "exams": [
      "RU (E, Joda) 16-17"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-48",
    "topic": "sentence",
    "language": "english",
    "number": 48,
    "question": "The correct complex sentence of 'I know the reason of his silence.'",
    "options": [
      "I know why he is silent.",
      "I know what he silent for.",
      "I know why is he silent.",
      "Why is he silent I know?"
    ],
    "correctIndex": 0,
    "exams": [
      "RU (B) 12-13"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-49",
    "topic": "sentence",
    "language": "english",
    "number": 49,
    "question": "Which one is the correct simple form of 'He said that he was innocent.'",
    "options": [
      "He announced that he was innocent.",
      "He expressed his innocence.",
      "He told about his innocence.",
      "He declared his innocence."
    ],
    "correctIndex": 3,
    "exams": [
      "NU 07-08"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-50",
    "topic": "sentence",
    "language": "english",
    "number": 50,
    "question": "'I don't know his father's name.' Make it a complex sentence.",
    "options": [
      "I do not know his father name.",
      "I do not know what name his father has.",
      "I do not know what his father's name is.",
      "I do not know that what his father's name is."
    ],
    "correctIndex": 2,
    "exams": [
      "RU 07-08"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-51",
    "topic": "sentence",
    "language": "english",
    "number": 51,
    "question": "'He died in the village where he was born.' The simple form is:",
    "options": [
      "He died in his village.",
      "He was born in a village and died in the same village.",
      "He died in his native village.",
      "He died in a village where his birth took place."
    ],
    "correctIndex": 2,
    "exams": [
      "JU 10-11"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-52",
    "topic": "sentence",
    "language": "english",
    "number": 52,
    "question": "She is — to reach the shelf.",
    "options": [
      "so tall",
      "tall as",
      "tall enough",
      "too tall"
    ],
    "correctIndex": 2,
    "exams": [
      "Drug Control 13"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-53",
    "topic": "sentence",
    "language": "english",
    "number": 53,
    "question": "He is working hard ____.",
    "options": [
      "as he can shine in life",
      "that he can shine in life",
      "to shine in life",
      "so that he can shine in life"
    ],
    "correctIndex": 3,
    "exams": [
      "10th Teacher Reg. 18"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: Conditional Simple ('By / Without + V-ing') expands into Complex ('If...') or Compound ('and / or')."
  },
  {
    "id": "sent-54",
    "topic": "sentence",
    "language": "english",
    "number": 54,
    "question": "'In spring, the cuckoo sings.' Make it complex.",
    "options": [
      "When it is spring, the cuckoo sings.",
      "The cuckoo sings in spring.",
      "The cuckoo sings only in spring.",
      "When the spring comes, the cuckoo sings."
    ],
    "correctIndex": 0,
    "exams": [
      "RU LS 08-09"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-55",
    "topic": "sentence",
    "language": "english",
    "number": 55,
    "question": "Does he wish me to go. Which one is complex?",
    "options": [
      "Does he want that I should go?",
      "Does he wish my going?",
      "Does he wish that I should go?",
      "Does he wish that I may go?"
    ],
    "correctIndex": 2,
    "exams": [
      "IU (B) 10-11"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-56",
    "topic": "sentence",
    "language": "english",
    "number": 56,
    "question": "'He wants that I should go.' (Make it simple)",
    "options": [
      "He wants my going.",
      "He wants me to go.",
      "He wants that I must go.",
      "He wants that I might go."
    ],
    "correctIndex": 1,
    "exams": [
      "RU 09-10"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-57",
    "topic": "sentence",
    "language": "english",
    "number": 57,
    "question": "Complex form of 'They admitted their guilt.'",
    "options": [
      "They admitted that they were guilty.",
      "They admitted when they were guilty.",
      "They admitted because they were guilty.",
      "They admitted, they have guiltiness."
    ],
    "correctIndex": 0,
    "exams": [
      "BRUR (B) 12-13"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-58",
    "topic": "sentence",
    "language": "english",
    "number": 58,
    "question": "'I know her name.' (Make it complex)",
    "options": [
      "What her name I know.",
      "I know what is her name.",
      "I know what her name is.",
      "Her name I know."
    ],
    "correctIndex": 2,
    "exams": [
      "RU 07-08"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-59",
    "topic": "sentence",
    "language": "english",
    "number": 59,
    "question": "'If he does not do, he will die.' (Compound)",
    "options": [
      "Do and die.",
      "Do or die.",
      "He cannot do and die.",
      "Let him do or he will die."
    ],
    "correctIndex": 3,
    "exams": [
      "RU 08-09"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-60",
    "topic": "sentence",
    "language": "english",
    "number": 60,
    "question": "'Move and die.' (Make it simple)",
    "options": [
      "Move or Die.",
      "In case of your moving you will die.",
      "Move unless you die.",
      "Move never you will die."
    ],
    "correctIndex": 1,
    "exams": [
      "RU (G) 12-13"
    ],
    "repeatCount": 5,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-61",
    "topic": "sentence",
    "language": "english",
    "number": 61,
    "question": "'Move or die.' (Make it simple)",
    "options": [
      "You shall move to die.",
      "In case of your failure to move you will die.",
      "If you don't move you will die.",
      "You will to move to die."
    ],
    "correctIndex": 1,
    "exams": [
      "JnU (A) 15-16"
    ],
    "repeatCount": 5,
    "importance": 3,
    "explanation": "Rule: Negative condition ('If...not / Unless / Or') becomes 'In case of failure to / Without + V-ing' in Simple."
  },
  {
    "id": "sent-62",
    "topic": "sentence",
    "language": "english",
    "number": 62,
    "question": "Choose the simple form: 'If you help me, I will help you.'",
    "options": [
      "In case of your helping me I will help you.",
      "In case you help me I will help you.",
      "By your help I will help you.",
      "Despite your help I will help you."
    ],
    "correctIndex": 0,
    "exams": [
      "JnU (A) 15-16"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-63",
    "topic": "sentence",
    "language": "english",
    "number": 63,
    "question": "The complex sentence of 'He is too weak to walk.'",
    "options": [
      "He is so weak that he cannot walk.",
      "He is very weak to walk.",
      "He is so weak to walk.",
      "He is to weak to walk."
    ],
    "correctIndex": 0,
    "exams": [
      "RU (F1) 12-13"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Rule: 'too + adj + to + V1' (Simple) transforms to 'so + adj + that + subject + cannot/could not + V1' (Complex)."
  },
  {
    "id": "sent-64",
    "topic": "sentence",
    "language": "english",
    "number": 64,
    "question": "'The man is so weak that he cannot walk.' (Simple)",
    "options": [
      "The man is too weak to walk.",
      "The man is so weak to walk.",
      "The man is too weak for him to walk.",
      "The man is so weak for him to walk."
    ],
    "correctIndex": 0,
    "exams": [
      "10th Teacher Reg. (2) 18"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-65",
    "topic": "sentence",
    "language": "english",
    "number": 65,
    "question": "'He is so dishonest that he cannot speak the truth.' (Simple)",
    "options": [
      "He is too dishonest that he cannot speak the truth.",
      "He is too dishonest to be spoken the truth.",
      "He is too dishonest to speak the truth.",
      "He is very dishonest and cannot speak the truth."
    ],
    "correctIndex": 2,
    "exams": [
      "11th Teacher Reg. 18"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-66",
    "topic": "sentence",
    "language": "english",
    "number": 66,
    "question": "'The grass was so wet that we could not sit on it.' Make it simple.",
    "options": [
      "The grass was very wet to sit on.",
      "The grass was too wet for us to sit on.",
      "The grass was wet enough for us to sit on.",
      "The grass was much wet for us to sit on."
    ],
    "correctIndex": 1,
    "exams": [
      "JKKNIU (AL) 18-19"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-67",
    "topic": "sentence",
    "language": "english",
    "number": 67,
    "question": "'He is poor but honest.' (Make it simple)",
    "options": [
      "In spite of his poverty he is honest.",
      "He is poor and honest.",
      "Though he is poor but honest also.",
      "He is poor, so he is honest."
    ],
    "correctIndex": 0,
    "exams": [
      "RU 03-04"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Rule: 'Though/Although' (Complex) or 'but' (Compound) becomes 'In spite of / Despite + noun/V-ing' in a Simple sentence."
  },
  {
    "id": "sent-68",
    "topic": "sentence",
    "language": "english",
    "number": 68,
    "question": "'He is rich, but he is unhappy.' Make it simple.",
    "options": [
      "Although he is rich but he is unhappy.",
      "In spite of his richness, he is unhappy.",
      "In spite of his riches, he is unhappy.",
      "Though he is rich, he is unhappy."
    ],
    "correctIndex": 2,
    "exams": [
      "RU 07-08"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Rule: 'Though/Although' (Complex) or 'but' (Compound) becomes 'In spite of / Despite + noun/V-ing' in a Simple sentence."
  },
  {
    "id": "sent-69",
    "topic": "sentence",
    "language": "english",
    "number": 69,
    "question": "'Though he is rich, he is not happy.' (Make it simple)",
    "options": [
      "He is rich but not happy.",
      "In spite of being a rich man, he is not happy.",
      "In spite of a rich man, he is not happy.",
      "In spite of a rich man, he is happy."
    ],
    "correctIndex": 1,
    "exams": [
      "RU 07-08"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Rule: 'Though/Although' (Complex) or 'but' (Compound) becomes 'In spite of / Despite + noun/V-ing' in a Simple sentence."
  },
  {
    "id": "sent-70",
    "topic": "sentence",
    "language": "english",
    "number": 70,
    "question": "'In spite of being old, he was young at heart.' The compound sentence of it is:",
    "options": [
      "Though he was old he was young at heart.",
      "He was too old to be young at heart.",
      "He was old but young at heart.",
      "All of the above."
    ],
    "correctIndex": 2,
    "exams": [
      "RU 09-10"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: 'Though/Although' (Complex) or 'but' (Compound) becomes 'In spite of / Despite + noun/V-ing' in a Simple sentence."
  },
  {
    "id": "sent-71",
    "topic": "sentence",
    "language": "english",
    "number": 71,
    "question": "'Move and die.' (Simple)",
    "options": [
      "If you move, you will die.",
      "By moving you will die.",
      "Without moving you will die.",
      "If you do not move, you will die."
    ],
    "correctIndex": 1,
    "exams": [
      "7th Teacher Reg. 11"
    ],
    "repeatCount": 5,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-72",
    "topic": "sentence",
    "language": "english",
    "number": 72,
    "question": "Give the simple form of 'Study well or you will fail.'",
    "options": [
      "In case of your studying you will fail.",
      "In case of your not studying well you will fail.",
      "Despite your studying well you will fail.",
      "In spite of your studying well you will fail."
    ],
    "correctIndex": 1,
    "exams": [
      "JnU (D) 15-16"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Rule: Negative condition ('If...not / Unless / Or') becomes 'In case of failure to / Without + V-ing' in Simple."
  },
  {
    "id": "sent-73",
    "topic": "sentence",
    "language": "english",
    "number": 73,
    "question": "'I had done the work and went home.' (Simple)",
    "options": [
      "Having done the work, I went home.",
      "Being done the work, I went home.",
      "Because of being done the work, I went home.",
      "As I had done the work, I went home."
    ],
    "correctIndex": 0,
    "exams": [
      "Special Teacher Reg. 10"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: Negative conditional ('If you do not / Unless') converts to Compound using 'Imperative + or / else'."
  },
  {
    "id": "sent-74",
    "topic": "sentence",
    "language": "english",
    "number": 74,
    "question": "'Since the water was hot, I could not drink it.' Correct simple sentence:",
    "options": [
      "The water was very hot, so I could not drink it.",
      "The water being very hot, I could not drink it.",
      "As the water being very hot, I could not drink it.",
      "I could not drink the water because it was hot."
    ],
    "correctIndex": 1,
    "exams": [
      "RU (F) 14-15"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: Time/reason clauses transform between Participle/Nominative Absolute (Simple), 'When/Since/As' (Complex), and 'and/so' (Compound)."
  },
  {
    "id": "sent-75",
    "topic": "sentence",
    "language": "english",
    "number": 75,
    "question": "'He shut the door and went out.' (Make it simple)",
    "options": [
      "Shutting the door, he went out.",
      "He shutting the door before went out.",
      "He went out shutting door.",
      "Closing the door he went out."
    ],
    "correctIndex": 0,
    "exams": [
      "RU 06-07"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-76",
    "topic": "sentence",
    "language": "english",
    "number": 76,
    "question": "'The man said this and went away.' (Complex)",
    "options": [
      "Saying this the man went away.",
      "Having said this the man went away.",
      "The man went away after he had said this.",
      "None of the above."
    ],
    "correctIndex": 2,
    "exams": [
      "KU (BBA) 11-12"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-77",
    "topic": "sentence",
    "language": "english",
    "number": 77,
    "question": "'Though he is poor, he is happy.' (Simple)",
    "options": [
      "Despite his poverty, he is happy.",
      "In spite of his being poor, he is unhappy.",
      "He is poor but happy.",
      "In spite of his poorness, he is happy."
    ],
    "correctIndex": 0,
    "exams": [
      "6th Teacher Reg. 10"
    ],
    "repeatCount": 5,
    "importance": 3,
    "explanation": "Rule: 'Though/Although' (Complex) or 'but' (Compound) becomes 'In spite of / Despite + noun/V-ing' in a Simple sentence."
  },
  {
    "id": "sent-78",
    "topic": "sentence",
    "language": "english",
    "number": 78,
    "question": "'Though he tried hard, he failed.' (Compound)",
    "options": [
      "He tried and failed.",
      "In spite of his trying hard, he failed.",
      "He tried hard but failed.",
      "But for his trying hard, he failed."
    ],
    "correctIndex": 2,
    "exams": [
      "7th Teacher Reg. 11"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: Contrastive Complex ('Though/Although') transforms to Compound with coordinating conjunction 'but'."
  },
  {
    "id": "sent-79",
    "topic": "sentence",
    "language": "english",
    "number": 79,
    "question": "Find the complex form of 'He is poor but honest.'",
    "options": [
      "Although he is poor he is honest.",
      "He being poor is honest.",
      "Despite his poverty he is honest.",
      "In spite his honesty he is poor."
    ],
    "correctIndex": 0,
    "exams": [
      "JnU (B) 10-11"
    ],
    "repeatCount": 5,
    "importance": 3,
    "explanation": "Rule: Subordinating conjunction 'Though / Although' introduces a Complex sentence showing contrast."
  },
  {
    "id": "sent-80",
    "topic": "sentence",
    "language": "english",
    "number": 80,
    "question": "Which is a compound sentence?",
    "options": [
      "Work hard and you will succeed.",
      "Work hard for success.",
      "If you work hard, you will succeed.",
      "You need to be hard working to succeed."
    ],
    "correctIndex": 0,
    "exams": [
      "RU (G, Science) 16-17"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-81",
    "topic": "sentence",
    "language": "english",
    "number": 81,
    "question": "'The man with a stick in his hand was walking across the road.' This sentence is an example of",
    "options": [
      "a simple sentence",
      "an imperative sentence",
      "a complex sentence",
      "an exclamatory sentence"
    ],
    "correctIndex": 0,
    "exams": [
      "COU (B) 15-16"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Simple sentence has exactly one subject and one finite verb (one independent clause)."
  },
  {
    "id": "sent-82",
    "topic": "sentence",
    "language": "english",
    "number": 82,
    "question": "Which one is a simple sentence?",
    "options": [
      "If I make a promise I keep it.",
      "You can talk as much as you like.",
      "While there is life there is hope.",
      "He will pay only under compulsion."
    ],
    "correctIndex": 3,
    "exams": [
      "BSMRSTU (E) 13-14"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-83",
    "topic": "sentence",
    "language": "english",
    "number": 83,
    "question": "'You must work for success.' (Make it compound without changing meaning)",
    "options": [
      "Work hard for the success.",
      "Work hard for success.",
      "Work hard to succeed.",
      "Work hard and you will succeed."
    ],
    "correctIndex": 3,
    "exams": [
      "RU 04-05",
      "RU 10-11"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Rule: Negative conditional ('If you do not / Unless') converts to Compound using 'Imperative + or / else'."
  },
  {
    "id": "sent-84",
    "topic": "sentence",
    "language": "english",
    "number": 84,
    "question": "'Because of illness, he could not attend the meeting.' This is a ____ sentence.",
    "options": [
      "simple",
      "complex",
      "compound",
      "multiple"
    ],
    "correctIndex": 0,
    "exams": [
      "IU (BBA) 11-12"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: A sentence with one finite verb (using participle, 'because of', or prepositional phrase) is a Simple sentence."
  },
  {
    "id": "sent-85",
    "topic": "sentence",
    "language": "english",
    "number": 85,
    "question": "'I saw that the boy was playing.' It is an example of a",
    "options": [
      "complex sentence",
      "compound sentence",
      "simple sentence",
      "exclamatory sentence"
    ],
    "correctIndex": 0,
    "exams": [
      "IU (C) 09-10"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-86",
    "topic": "sentence",
    "language": "english",
    "number": 86,
    "question": "'If we don't read we become trapped in our own individual minds' is a",
    "options": [
      "compound sentence",
      "complex sentence",
      "simple sentence",
      "clause"
    ],
    "correctIndex": 1,
    "exams": [
      "RU (A, Joda) 15-16"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-87",
    "topic": "sentence",
    "language": "english",
    "number": 87,
    "question": "'Besides robbing the poor child, he also murdered her' is",
    "options": [
      "a compound sentence",
      "a simple sentence",
      "a complex sentence",
      "an optative sentence"
    ],
    "correctIndex": 1,
    "exams": [
      "RU (Economics) 09-10"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Simple sentence has exactly one subject and one finite verb (one independent clause)."
  },
  {
    "id": "sent-88",
    "topic": "sentence",
    "language": "english",
    "number": 88,
    "question": "'The tiger having fallen, he climbed down from the tree.'",
    "options": [
      "complex sentence",
      "simple sentence",
      "compound sentence",
      "negative sentence"
    ],
    "correctIndex": 1,
    "exams": [
      "RU (E) 11-12"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: A sentence with one finite verb (using participle, 'because of', or prepositional phrase) is a Simple sentence."
  },
  {
    "id": "sent-89",
    "topic": "sentence",
    "language": "english",
    "number": 89,
    "question": "Pattern of 'Besides making a promise, he kept it.'",
    "options": [
      "Complex sentence",
      "Compound sentence",
      "Simple sentence",
      "Negative sentence"
    ],
    "correctIndex": 2,
    "exams": [
      "CU (A) 06-07"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Simple sentence has exactly one subject and one finite verb (one independent clause)."
  },
  {
    "id": "sent-90",
    "topic": "sentence",
    "language": "english",
    "number": 90,
    "question": "'There is no meaning in what you say' — what type of sentence is it?",
    "options": [
      "simple sentence",
      "compound sentence",
      "positive sentence",
      "complex sentence"
    ],
    "correctIndex": 3,
    "exams": [
      "KU (BS) 12-13"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-91",
    "topic": "sentence",
    "language": "english",
    "number": 91,
    "question": "'Study hard otherwise you will fail.' What kind of sentence is this?",
    "options": [
      "Simple",
      "Compound",
      "Complex",
      "None of these"
    ],
    "correctIndex": 1,
    "exams": [
      "IU (B) 09-10"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Compound sentence contains two or more independent/co-ordinate clauses joined by coordinating conjunctions (and, but, or, therefore, else)."
  },
  {
    "id": "sent-92",
    "topic": "sentence",
    "language": "english",
    "number": 92,
    "question": "Choose the correct complex sentence.",
    "options": [
      "I wanted to see my ailing father and so I went home.",
      "I went home in order that I might see my ailing father.",
      "I went home to see my ailing father.",
      "I went seeing my ailing father."
    ],
    "correctIndex": 1,
    "exams": [
      "KU (Bio school) 09-10"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: Purpose infinitive ('to + V1') becomes 'so that / in order that + subject + may/might/can/could' in Complex."
  },
  {
    "id": "sent-93",
    "topic": "sentence",
    "language": "english",
    "number": 93,
    "question": "Which one is a complex sentence?",
    "options": [
      "The water being very hot, I couldn't drink it.",
      "Since the water was very hot, I couldn't drink it.",
      "Being poor, I couldn't buy a chain.",
      "Because of his playing well, he won the game."
    ],
    "correctIndex": 1,
    "exams": [
      "RU (E1) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-94",
    "topic": "sentence",
    "language": "english",
    "number": 94,
    "question": "'Though he was very rich, he was still very unhappy' is a",
    "options": [
      "simple sentence",
      "complex sentence",
      "compound sentence",
      "conditional sentence"
    ],
    "correctIndex": 1,
    "exams": [
      "JnU (A) 17-18"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Rule: Subordinating conjunction 'Though / Although' introduces a Complex sentence showing contrast."
  },
  {
    "id": "sent-95",
    "topic": "sentence",
    "language": "english",
    "number": 95,
    "question": "'He looked all around and disappeared.' The type of this sentence is",
    "options": [
      "simple",
      "compound",
      "complex",
      "negative"
    ],
    "correctIndex": 1,
    "exams": [
      "JnU (A) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Compound sentence contains two or more independent/co-ordinate clauses joined by coordinating conjunctions (and, but, or, therefore, else)."
  },
  {
    "id": "sent-96",
    "topic": "sentence",
    "language": "english",
    "number": 96,
    "question": "The sentence 'He ate rice and came to school' is",
    "options": [
      "Simple",
      "Complex",
      "Compound",
      "None"
    ],
    "correctIndex": 2,
    "exams": [
      "IU (D) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Compound sentence contains two or more independent/co-ordinate clauses joined by coordinating conjunctions (and, but, or, therefore, else)."
  },
  {
    "id": "sent-97",
    "topic": "sentence",
    "language": "english",
    "number": 97,
    "question": "'Killing the bird, the old man brought bad luck to the crew' is a",
    "options": [
      "complex sentence",
      "compound sentence",
      "simple sentence",
      "none of them"
    ],
    "correctIndex": 2,
    "exams": [
      "RU (E1) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Simple sentence has exactly one subject and one finite verb (one independent clause)."
  },
  {
    "id": "sent-98",
    "topic": "sentence",
    "language": "english",
    "number": 98,
    "question": "'Without working hard, you will not prosper in life' is a",
    "options": [
      "conditional sentence",
      "compound sentence",
      "complex sentence",
      "simple sentence"
    ],
    "correctIndex": 3,
    "exams": [
      "RU (E2) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: Conditional Simple ('By / Without + V-ing') expands into Complex ('If...') or Compound ('and / or')."
  },
  {
    "id": "sent-99",
    "topic": "sentence",
    "language": "english",
    "number": 99,
    "question": "'I saw a boy who was poor' is a",
    "options": [
      "simple sentence",
      "compound sentence",
      "complex sentence",
      "none of them"
    ],
    "correctIndex": 2,
    "exams": [
      "RU (E3) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-100",
    "topic": "sentence",
    "language": "english",
    "number": 100,
    "question": "'You should apologize for what you have done' is a",
    "options": [
      "complex sentence",
      "simple sentence",
      "compound sentence",
      "adverbial clause"
    ],
    "correctIndex": 0,
    "exams": [
      "BSMRSTU (D) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-101",
    "topic": "sentence",
    "language": "english",
    "number": 101,
    "question": "The girl who sat next to me is an architect. It is a:",
    "options": [
      "simple sentence",
      "complex sentence",
      "compound sentence",
      "complex-compound sentence"
    ],
    "correctIndex": 1,
    "exams": [
      "RU (A, Joda) 16-17"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-102",
    "topic": "sentence",
    "language": "english",
    "number": 102,
    "question": "A complex sentence is one which contains",
    "options": [
      "one independent clause and one subordinate clause",
      "two subordinate clauses",
      "two independent clauses",
      "neither of the above"
    ],
    "correctIndex": 0,
    "exams": [
      "IU (C) 17-18"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-103",
    "topic": "sentence",
    "language": "english",
    "number": 103,
    "question": "'He is diligent, therefore he will succeed' is a",
    "options": [
      "compound-complex sentence",
      "compound sentence",
      "simple sentence",
      "complex sentence"
    ],
    "correctIndex": 1,
    "exams": [
      "NU (Humanities) 08-09"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Compound sentence contains two or more independent/co-ordinate clauses joined by coordinating conjunctions (and, but, or, therefore, else)."
  },
  {
    "id": "sent-104",
    "topic": "sentence",
    "language": "english",
    "number": 104,
    "question": "'He is a boy who has his merit.' This sentence is",
    "options": [
      "exclamatory",
      "compound",
      "complex",
      "simple"
    ],
    "correctIndex": 2,
    "exams": [
      "KU (Bio school) 15-16"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-105",
    "topic": "sentence",
    "language": "english",
    "number": 105,
    "question": "Which of the following is a compound sentence?",
    "options": [
      "After he came here, he talked to him.",
      "He came here but I did not talk to him.",
      "He stopped to talked to him.",
      "He could not but talked to him."
    ],
    "correctIndex": 1,
    "exams": [
      "JnU (A) 16-17"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-106",
    "topic": "sentence",
    "language": "english",
    "number": 106,
    "question": "'If you read, you will learn.' This sentence is a",
    "options": [
      "simple sentence",
      "complex sentence",
      "compound sentence",
      "negative sentence"
    ],
    "correctIndex": 1,
    "exams": [
      "RU 07-08"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-107",
    "topic": "sentence",
    "language": "english",
    "number": 107,
    "question": "'She spoke very strongly and you listened to her.' It is an example of",
    "options": [
      "a complex sentence",
      "a compound sentence",
      "simple sentence",
      "both simple and complex"
    ],
    "correctIndex": 1,
    "exams": [
      "BTV & Advertising 06-07"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Compound sentence contains two or more independent/co-ordinate clauses joined by coordinating conjunctions (and, but, or, therefore, else)."
  },
  {
    "id": "sent-108",
    "topic": "sentence",
    "language": "english",
    "number": 108,
    "question": "'One day the sailors saw an albatross flying towards the ship.' It is an example of",
    "options": [
      "Complex sentence",
      "Compound sentence",
      "Simple sentence",
      "None of them"
    ],
    "correctIndex": 2,
    "exams": [
      "IU 09-10"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Simple sentence has exactly one subject and one finite verb (one independent clause)."
  },
  {
    "id": "sent-109",
    "topic": "sentence",
    "language": "english",
    "number": 109,
    "question": "Identify the complex sentence.",
    "options": [
      "He confessed his crime.",
      "The management is thoroughly bad.",
      "He finished his exercise and put away his books.",
      "He bought the library which belonged to his uncle."
    ],
    "correctIndex": 3,
    "exams": [
      "Customs 00-01"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-110",
    "topic": "sentence",
    "language": "english",
    "number": 110,
    "question": "'A hundred percent marks in English is too high to achieve.' is a ____ sentence.",
    "options": [
      "Simple",
      "Complex",
      "Incorrect",
      "Compound"
    ],
    "correctIndex": 0,
    "exams": [
      "Secondary Asst. 01"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: 'too + adj + to + V1' (Simple) transforms to 'so + adj + that + subject + cannot/could not + V1' (Complex)."
  },
  {
    "id": "sent-111",
    "topic": "sentence",
    "language": "english",
    "number": 111,
    "question": "'He had many acquaintances but few really close friends.' This is an example of",
    "options": [
      "Compound sentence",
      "Complex sentence",
      "Simple sentence",
      "Contracted sentence"
    ],
    "correctIndex": 0,
    "exams": [
      "RU C 19-20"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Compound sentence contains two or more independent/co-ordinate clauses joined by coordinating conjunctions (and, but, or, therefore, else)."
  },
  {
    "id": "sent-112",
    "topic": "sentence",
    "language": "english",
    "number": 112,
    "question": "Which one is a complex sentence?",
    "options": [
      "This is the act of a wise man.",
      "This is an act and a wise man does it.",
      "This act is done by a wise man.",
      "This is the act that a wise man does."
    ],
    "correctIndex": 3,
    "exams": [
      "KU B 19-20"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-113",
    "topic": "sentence",
    "language": "english",
    "number": 113,
    "question": "'She was not so young as I expected' is an example of",
    "options": [
      "compound sentence",
      "complex sentence",
      "simple sentence",
      "conditional sentence"
    ],
    "correctIndex": 1,
    "exams": [
      "RU (A2) 18-19"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-114",
    "topic": "sentence",
    "language": "english",
    "number": 114,
    "question": "The South Pole is too cold for human beings to live in. It is a:",
    "options": [
      "simple sentence",
      "complex sentence",
      "compound sentence",
      "multiple sentence"
    ],
    "correctIndex": 0,
    "exams": [
      "KU (B) 18-19"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: 'too + adj + to + V1' (Simple) transforms to 'so + adj + that + subject + cannot/could not + V1' (Complex)."
  },
  {
    "id": "sent-115",
    "topic": "sentence",
    "language": "english",
    "number": 115,
    "question": "Which is a simple sentence?",
    "options": [
      "Tell me what you mean by this.",
      "He always does not speak as he thinks.",
      "If I make a promise, I keep it.",
      "The machine is working beyond our expectation."
    ],
    "correctIndex": 3,
    "exams": [
      "IU (C) 03-04",
      "KU 06-07",
      "RU (C1) 18-19"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-116",
    "topic": "sentence",
    "language": "english",
    "number": 116,
    "question": "'All that glitters is not gold.' This sentence is",
    "options": [
      "simple",
      "complex",
      "compound",
      "complex-compound"
    ],
    "correctIndex": 1,
    "exams": [
      "RU (E1) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-117",
    "topic": "sentence",
    "language": "english",
    "number": 117,
    "question": "Which one is a compound sentence?",
    "options": [
      "Seeing the police the thief ran away.",
      "The thief saw the police while he ran away.",
      "When the thief saw the police, he ran away.",
      "The thief saw the police and ran away."
    ],
    "correctIndex": 3,
    "exams": [
      "RU (E1) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-118",
    "topic": "sentence",
    "language": "english",
    "number": 118,
    "question": "A compound sentence has ---",
    "options": [
      "A subject and a finite verb",
      "One principal clause and one sub-ordinate clause",
      "Two or more co-ordinate clauses",
      "Two or more sub-ordinate clauses"
    ],
    "correctIndex": 2,
    "exams": [
      "Cooperative Officer 17"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-119",
    "topic": "sentence",
    "language": "english",
    "number": 119,
    "question": "A compound sentence must have --- principal clause.",
    "options": [
      "More than one",
      "Three",
      "Four",
      "None"
    ],
    "correctIndex": 0,
    "exams": [
      "Cooperative Officer 08"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-120",
    "topic": "sentence",
    "language": "english",
    "number": 120,
    "question": "Identify the compound sentence.",
    "options": [
      "If you read you will learn",
      "Turning to the left you will see the shop",
      "I shall work or I shall fail",
      "Had I the wings of a bird"
    ],
    "correctIndex": 2,
    "exams": [
      "RU (F1) 12-13"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-121",
    "topic": "sentence",
    "language": "english",
    "number": 121,
    "question": "'Do or die' is a",
    "options": [
      "complex sentence",
      "compound sentence",
      "simple sentence",
      "conditional sentence"
    ],
    "correctIndex": 1,
    "exams": [
      "JUST F 15-16"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Rule: Conditional Simple ('By / Without + V-ing') expands into Complex ('If...') or Compound ('and / or')."
  },
  {
    "id": "sent-122",
    "topic": "sentence",
    "language": "english",
    "number": 122,
    "question": "Which one is a compound sentence?",
    "options": [
      "As I am weak I cannot walk.",
      "Owing to weakness I cannot walk.",
      "I am weak but I can walk.",
      "I can walk although I am weak."
    ],
    "correctIndex": 2,
    "exams": [
      "IU (Law) 04-05"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-123",
    "topic": "sentence",
    "language": "english",
    "number": 123,
    "question": "'We must not be late, else we will miss the train.' This is a",
    "options": [
      "compound sentence",
      "complex sentence",
      "simple sentence",
      "interrogative sentence"
    ],
    "correctIndex": 0,
    "exams": [
      "40th BCS"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Compound sentence contains two or more independent/co-ordinate clauses joined by coordinating conjunctions (and, but, or, therefore, else)."
  },
  {
    "id": "sent-124",
    "topic": "sentence",
    "language": "english",
    "number": 124,
    "question": "'Do or die' is a/an ____ sentence.",
    "options": [
      "simple",
      "complex",
      "compound",
      "interrogative"
    ],
    "correctIndex": 2,
    "exams": [
      "COU (A) 19-20"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Rule: Conditional Simple ('By / Without + V-ing') expands into Complex ('If...') or Compound ('and / or')."
  },
  {
    "id": "sent-125",
    "topic": "sentence",
    "language": "english",
    "number": 125,
    "question": "What type of sentence is 'Work or you will fail'?",
    "options": [
      "a complex sentence",
      "a compound sentence",
      "an optative sentence",
      "a simple sentence"
    ],
    "correctIndex": 1,
    "exams": [
      "Bangladesh Railway 18"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: Conditional Simple ('By / Without + V-ing') expands into Complex ('If...') or Compound ('and / or')."
  },
  {
    "id": "sent-126",
    "topic": "sentence",
    "language": "english",
    "number": 126,
    "question": "'Jumping up he ran away' This sentence is",
    "options": [
      "simple",
      "compound",
      "complex",
      "gerund"
    ],
    "correctIndex": 0,
    "exams": [
      "Ministry Quota 18"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Simple sentence has exactly one subject and one finite verb (one independent clause)."
  },
  {
    "id": "sent-127",
    "topic": "sentence",
    "language": "english",
    "number": 127,
    "question": "All the following sentences are compound except:",
    "options": [
      "He was ill, therefore, he could not come.",
      "Speak the truth and I shall pardon you.",
      "He must return the goods or pay the bill.",
      "I offended him as did this."
    ],
    "correctIndex": 3,
    "exams": [
      "Pally Sanchay Bank 18"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-128",
    "topic": "sentence",
    "language": "english",
    "number": 128,
    "question": "'Learn English and get a good job.' It is a/an ____.",
    "options": [
      "complex sentence",
      "simple sentence",
      "compound sentence",
      "exclamatory sentence"
    ],
    "correctIndex": 2,
    "exams": [
      "Narcotics 18"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Compound sentence contains two or more independent/co-ordinate clauses joined by coordinating conjunctions (and, but, or, therefore, else)."
  },
  {
    "id": "sent-129",
    "topic": "sentence",
    "language": "english",
    "number": 129,
    "question": "'There is nothing nobler than love' is a/an",
    "options": [
      "assertive sentence",
      "simple sentence",
      "compound sentence",
      "complex sentence"
    ],
    "correctIndex": 3,
    "exams": [
      "Population Dept. 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-130",
    "topic": "sentence",
    "language": "english",
    "number": 130,
    "question": "'I know what his name is' is a ____ sentence.",
    "options": [
      "compound",
      "complex",
      "simple",
      "exclamatory"
    ],
    "correctIndex": 1,
    "exams": [
      "Post Office 18"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-131",
    "topic": "sentence",
    "language": "english",
    "number": 131,
    "question": "'Though, Although, Because, Since, As' implies the —",
    "options": [
      "Negative sentence",
      "Complex sentence",
      "Compound sentence",
      "None"
    ],
    "correctIndex": 1,
    "exams": [
      "JU (D3) 13-14"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: Subordinating conjunction 'Though / Although' introduces a Complex sentence showing contrast."
  },
  {
    "id": "sent-132",
    "topic": "sentence",
    "language": "english",
    "number": 132,
    "question": "Although he is rich, he is an honest man. This is a",
    "options": [
      "simple sentence",
      "complex sentence",
      "compound sentence",
      "multiple sentence"
    ],
    "correctIndex": 1,
    "exams": [
      "IU (C) 11-12"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "Rule: Subordinating conjunction 'Though / Although' introduces a Complex sentence showing contrast."
  },
  {
    "id": "sent-133",
    "topic": "sentence",
    "language": "english",
    "number": 133,
    "question": "'Fight till you die' — what kind of sentence is it?",
    "options": [
      "Simple",
      "Complex",
      "Compound",
      "Complex-Compound"
    ],
    "correctIndex": 1,
    "exams": [
      "PM Office 17"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-134",
    "topic": "sentence",
    "language": "english",
    "number": 134,
    "question": "If it rains, the match will be postponed. The type of sentence is:",
    "options": [
      "simple",
      "negative",
      "complex",
      "compound"
    ],
    "correctIndex": 2,
    "exams": [
      "JnU (A) 17-18"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-135",
    "topic": "sentence",
    "language": "english",
    "number": 135,
    "question": "'What is lotted cannot be blotted.' This is a",
    "options": [
      "Simple sentence",
      "Compound sentence",
      "Complex sentence",
      "Multiple sentence"
    ],
    "correctIndex": 2,
    "exams": [
      "RU (B-Law) 16-17"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Complex sentence has one principal clause and one or more subordinate clauses (who, which, that, what, if, when, though, because, till)."
  },
  {
    "id": "sent-136",
    "topic": "sentence",
    "language": "english",
    "number": 136,
    "question": "Which one is a complex sentence?",
    "options": [
      "Some students like to study in the morning.",
      "I hate running, but like walking.",
      "They are studying because they have a test in the afternoon.",
      "Too many cooks spoil the broth."
    ],
    "correctIndex": 2,
    "exams": [
      "JnU (D) 14-15"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-137",
    "topic": "sentence",
    "language": "english",
    "number": 137,
    "question": "Which one is a complex sentence?",
    "options": [
      "Despite his poverty, he is honest.",
      "Having reached in London, he will attend a conference.",
      "He is poor but honest.",
      "The man who came here this morning is my brother."
    ],
    "correctIndex": 3,
    "exams": [
      "JnU (D) 11-12"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-138",
    "topic": "sentence",
    "language": "english",
    "number": 138,
    "question": "Which one is a complex sentence?",
    "options": [
      "Though Rajib is ill, he regularly attends classes.",
      "Despite his illness, he regularly attends classes.",
      "In spite his illness, he regularly attends classes.",
      "Rajib is ill, but regularly attends classes."
    ],
    "correctIndex": 0,
    "exams": [
      "JnU (A) 10-11"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "Rule: Subordinating conjunction 'Though / Although' introduces a Complex sentence showing contrast."
  },
  {
    "id": "sent-139",
    "topic": "sentence",
    "language": "english",
    "number": 139,
    "question": "A simple sentence has —",
    "options": [
      "Only one subject and many verbs.",
      "Only one subject and one finite verb.",
      "Only one subject and two verbs.",
      "A subordinate clause."
    ],
    "correctIndex": 1,
    "exams": [
      "RU 04-05"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-140",
    "topic": "sentence",
    "language": "english",
    "number": 140,
    "question": "A simple sentence consists of —",
    "options": [
      "one clause",
      "more than one clause",
      "two clauses",
      "more than two clauses"
    ],
    "correctIndex": 0,
    "exams": [
      "BSMRSTU (B) 11-12"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-141",
    "topic": "sentence",
    "language": "english",
    "number": 141,
    "question": "What is a simple sentence?",
    "options": [
      "A small sentence",
      "An assertive sentence",
      "An one-clause sentence",
      "An easy-to-understand sentence"
    ],
    "correctIndex": 2,
    "exams": [
      "RU C 19-20"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-142",
    "topic": "sentence",
    "language": "english",
    "number": 142,
    "question": "Simple sentence —",
    "options": [
      "I saw that he was reading.",
      "I saw him reading.",
      "I saw him when he was reading.",
      "I saw a man who was lame."
    ],
    "correctIndex": 1,
    "exams": [
      "IU (D) 12-13"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-143",
    "topic": "sentence",
    "language": "english",
    "number": 143,
    "question": "Which is the correct simple sentence?",
    "options": [
      "The sun rose and the fog dispersed.",
      "The fog being dispersed, the sun rose.",
      "When the sun rose, the fog dispersed.",
      "The sun having risen, the fog dispersed."
    ],
    "correctIndex": 3,
    "exams": [
      "KU (Arts) 11-12"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Rule: Time/reason clauses transform between Participle/Nominative Absolute (Simple), 'When/Since/As' (Complex), and 'and/so' (Compound)."
  },
  {
    "id": "sent-144",
    "topic": "sentence",
    "language": "english",
    "number": 144,
    "question": "Which of the following sentences is a simple sentence?",
    "options": [
      "In spite of his poverty he is happy.",
      "I know that he is rich.",
      "Do ro die.",
      "I respect him as he loves me."
    ],
    "correctIndex": 0,
    "exams": [
      "Cooperative Officer 97"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Rule: 'Though/Although' (Complex) or 'but' (Compound) becomes 'In spite of / Despite + noun/V-ing' in a Simple sentence."
  },
  {
    "id": "sent-145",
    "topic": "sentence",
    "language": "english",
    "number": 145,
    "question": "A complex sentence has —",
    "options": [
      "One principal/main clause and one or more subordinate clauses.",
      "One subject and more subordinate clauses.",
      "One principal verb and one clause.",
      "None."
    ],
    "correctIndex": 0,
    "exams": [
      "DU (IER) 07-08"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-146",
    "topic": "sentence",
    "language": "english",
    "number": 146,
    "question": "'When I was reading a book, he came.' It is a —",
    "options": [
      "Simple sentence",
      "Complex sentence",
      "Compound sentence",
      "Exclamatory sentence"
    ],
    "correctIndex": 1,
    "exams": [
      "Health Ministry 16"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: A sentence with one principal clause and a subordinate clause introduced by 'when/since/as/because/who/that' is Complex."
  },
  {
    "id": "sent-147",
    "topic": "sentence",
    "language": "english",
    "number": 147,
    "question": "Write the name of the sentence 'The cow is more useful than most other animals.'",
    "options": [
      "Assertive sentence",
      "Compound sentence",
      "Complex sentence",
      "Simple sentence"
    ],
    "correctIndex": 0,
    "exams": [
      "RAKUB 2015"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Degree / Sentence type transformation preserving original meaning without altering sense."
  },
  {
    "id": "sent-148",
    "topic": "sentence",
    "language": "english",
    "number": 148,
    "question": "He is the best boy in the class. (Make it negative)",
    "options": [
      "No other boy in the class is so good as he.",
      "None other than he is a good boy in the class.",
      "He is not the best boy in the class.",
      "He is nothing but the best boy in the class."
    ],
    "correctIndex": 0,
    "exams": [
      "Islami Bank 2025"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Degree / Sentence type transformation preserving original meaning without altering sense."
  },
  {
    "id": "sent-149",
    "topic": "sentence",
    "language": "english",
    "number": 149,
    "question": "Which one is a complex sentence?",
    "options": [
      "Go away!",
      "Although if rained, we went out.",
      "It rained.",
      "I went home."
    ],
    "correctIndex": 1,
    "exams": [
      "Grameen Bank 2025"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: Subordinating conjunction 'Though / Although' introduces a Complex sentence showing contrast."
  },
  {
    "id": "sent-150",
    "topic": "sentence",
    "language": "english",
    "number": 150,
    "question": "Comparative/superlative: the comparative degree of 'Prettiest' is:",
    "options": [
      "Prettyer",
      "Prestier",
      "Prettier",
      "Pretty"
    ],
    "correctIndex": 2,
    "exams": [
      "Janata Bank 2020"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Degree / Sentence type transformation preserving original meaning without altering sense."
  },
  {
    "id": "sent-151",
    "topic": "sentence",
    "language": "english",
    "number": 151,
    "question": "'We can gain nothing without labour.' The positive form is:",
    "options": [
      "Nothing is not be gained without labour.",
      "Nothing is to be gained without labour by us.",
      "Nothing is to be gained by is without labour.",
      "Nothing can be gained without labour."
    ],
    "correctIndex": 3,
    "exams": [
      "Islami Bank 2019"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: Negative condition ('If...not / Unless / Or') becomes 'In case of failure to / Without + V-ing' in Simple."
  },
  {
    "id": "sent-152",
    "topic": "sentence",
    "language": "english",
    "number": 152,
    "question": "Make simple: 'Work hard to avoid failure.'",
    "options": [
      "Work hard or fail.",
      "Working hard for avoiding failure.",
      "Work hard, unless you fail.",
      "Without working hard you cannot avoid failure."
    ],
    "correctIndex": 3,
    "exams": [
      "PKB Officer 2021"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "Rule: Negative condition ('If...not / Unless / Or') becomes 'In case of failure to / Without + V-ing' in Simple."
  },
  {
    "id": "sent-153",
    "topic": "sentence",
    "language": "english",
    "number": 153,
    "question": "Transform without changing meaning: 'Beena is a meritorious girl.'",
    "options": [
      "Beena is a girl who had merit.",
      "Beena is a girl who has her merit.",
      "Beena is not a foolish girl.",
      "What a meritorious girl Beena was!"
    ],
    "correctIndex": 2,
    "exams": [
      "Bangladesh Bank 2019"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Rule: Conditional Simple ('By / Without + V-ing') expands into Complex ('If...') or Compound ('and / or')."
  },
  {
    "id": "sent-154",
    "topic": "sentence",
    "language": "english",
    "number": 154,
    "question": "Change into negative: 'He is the only person fit for the job.' The best answer is: ___ fit for the job.",
    "options": [
      "He is not the only one",
      "No other person but he is",
      "No other person buy you are",
      "He is none but"
    ],
    "correctIndex": 3,
    "exams": [
      "Agrani Bank 2017"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Affirmative-to-Negative rule: 'Only / Alone' for a person becomes 'None but', and for things becomes 'Nothing but'."
  },
  {
    "id": "sent-155",
    "topic": "sentence",
    "language": "english",
    "number": 155,
    "question": "The negative form of 'Man is mortal.' is",
    "options": [
      "Man is not mortal.",
      "Man cannot be mortal.",
      "Man is not immortal.",
      "Man will not be mortal."
    ],
    "correctIndex": 2,
    "exams": [
      "BHBFC 2017"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Affirmative-to-Negative rule: Use 'not + antonym' (mortal -> not immortal; meritorious -> not foolish) to keep meaning unchanged."
  },
  {
    "id": "sent-156",
    "topic": "sentence",
    "language": "english",
    "number": 156,
    "question": "The negative form of 'A child likes sweets only.' is",
    "options": [
      "A child likes none but sweets.",
      "A child likes nothing but sweets.",
      "A child likes but sweets.",
      "A child likes not more sweets."
    ],
    "correctIndex": 1,
    "exams": [
      "BKB 2017"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "Affirmative-to-Negative rule: 'Only / Alone' for a person becomes 'None but', and for things becomes 'Nothing but'."
  },
  {
    "id": "sent-157",
    "topic": "sentence",
    "language": "english",
    "number": 157,
    "question": "'May Allah help you.' It is an",
    "options": [
      "optative sentence",
      "exclamatory sentence",
      "assertive sentence",
      "none of the above"
    ],
    "correctIndex": 0,
    "exams": [
      "BKB 2017"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "A sentence expressing a wish or prayer ('May...') is an Optative sentence."
  },
  {
    "id": "sent-158",
    "topic": "sentence",
    "language": "english",
    "number": 158,
    "question": "As soon as he saw me, he ran away. Choose the negative form.",
    "options": [
      "No sooner had he seen me he ran away.",
      "No sooner had he seen me than he ran away.",
      "No sooner he saw me than he ran away.",
      "He did not see me and he ran away."
    ],
    "correctIndex": 1,
    "exams": [
      "Combined 8 Banks 2026"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Affirmative-to-Negative rule: 'As soon as' becomes 'No sooner had + subject + V3 ... than + past indefinite'."
  },
  {
    "id": "sent-159",
    "topic": "sentence",
    "language": "english",
    "number": 159,
    "question": "The complex form of 'The management of the bank is thoroughly meticulous.'",
    "options": [
      "The management of the bank is as meticulous as it could be.",
      "The management of the bank is very meticulous.",
      "The management of the bank is very much meticulous as it could be.",
      "The management of the bank is very much meticulous."
    ],
    "correctIndex": 2,
    "exams": [
      "Sonali Bank 2018"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sent-160",
    "topic": "sentence",
    "language": "english",
    "number": 160,
    "question": "Identify the correctly transformed sentence of 'The mangoes are too cheap to be good.'",
    "options": [
      "The mangoes are very cheap, so they are not good.",
      "The mangoes are so cheap that they cannot be good.",
      "The mangoes being cheap cannot be good.",
      "The mangoes are cheap they are not good."
    ],
    "correctIndex": 1,
    "exams": [
      "BKB 2017"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Rule: 'too + adj + to + V1' (Simple) transforms to 'so + adj + that + subject + cannot/could not + V1' (Complex)."
  },
  {
    "id": "sent-161",
    "topic": "sentence",
    "language": "english",
    "number": 161,
    "question": "Choose the correct sentence (Fetch water).",
    "options": [
      "Go to fetch some water for me.",
      "Go and fetch some water for me.",
      "Fetch and bring some water for me.",
      "Fetch some water for me."
    ],
    "correctIndex": 3,
    "exams": [
      "Islami Bank 2025"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "Standard English sentence transformation rule preserving grammatical equivalence and meaning."
  },
  {
    "id": "sandhi-1",
    "topic": "sandhi",
    "language": "bangla",
    "number": 1,
    "question": "কোন শব্দে স্বরে-ব্যঞ্জনে সন্ধি হয়েছে?",
    "options": [
      "মহর্ষি",
      "গবাদি",
      "দিগন্ত",
      "পরিচ্ছেদ"
    ],
    "correctIndex": 3,
    "exams": [
      "Janata Bank, Officer (RC), 2025",
      "ঔষধ প্রশাসন-২৪",
      "BRDB-২৩ (মুখচ্ছবি)"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "স্বরধ্বনির পর ছ থাকলে উক্ত ব্যঞ্জনধ্বনিটি দ্বিত্ব (চ্ছ) হয়। যেমন- পরি+ছেদ = পরিচ্ছেদ, মুখ+ছবি = মুখচ্ছবি।"
  },
  {
    "id": "sandhi-2",
    "topic": "sandhi",
    "language": "bangla",
    "number": 2,
    "question": "সন্ধিতে ই/ঈ এর পরে অ/আ থাকলে কী হয়? (যেমন: ঈ + অ = ?)",
    "options": [
      "ও-কার (ও + অ)",
      "এ-কার (এ + অ)",
      "য-ফলা (য়্ + অ)",
      "র-ফলা (র্ + অ)"
    ],
    "correctIndex": 2,
    "exams": [
      "8 Banks & 1 FI, SO, 2025",
      "BB, AD, 2018 (Arts Faculty)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "ই/ঈ-কারের পর ভিন্ন স্বর (অ/আ) থাকলে ই/ঈ স্থানে 'য়' বা য-ফলা হয়। যেমন: নদী+অম্বু = নদ্যম্বু (ঈ+অ = য়্+অ), অতি+অন্ত = অত্যন্ত।"
  },
  {
    "id": "sandhi-3",
    "topic": "sandhi",
    "language": "bangla",
    "number": 3,
    "question": "বিসর্গ সন্ধির একটি উদাহরণ হলো-",
    "options": [
      "সংস্কৃত",
      "আচ্ছন্ন",
      "জ্যোতিরিন্দ্র",
      "গোষ্পদ"
    ],
    "correctIndex": 2,
    "exams": [
      "4 Banks & 1 FI, OC, 2018 (Arts Faculty)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "জ্যোতিঃ + ইন্দ্র = জ্যোতিরিন্দ্র বিসর্গ সন্ধি। সংস্কৃত (বিশেষ নিয়মে ব্যঞ্জন) ও গোষ্পদ (নিপাতনে সিদ্ধ ব্যঞ্জন)।"
  },
  {
    "id": "sandhi-4",
    "topic": "sandhi",
    "language": "bangla",
    "number": 4,
    "question": "'সংহার' শব্দটির সন্ধি বিচ্ছেদ-",
    "options": [
      "সং + হার",
      "সম্ + হার",
      "সঙ + গার",
      "সন্ + হার"
    ],
    "correctIndex": 1,
    "exams": [
      "Wage Earners' Board, AD, 2024 (Arts Faculty)",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ম্ + অন্তঃস্থ/শিষধ্বনি = ং। যেমন- সম্+হার = সংহার, সম্+যম = সংযম।"
  },
  {
    "id": "sandhi-5",
    "topic": "sandhi",
    "language": "bangla",
    "number": 5,
    "question": "নিপাতনে সিদ্ধ সন্ধির উদাহরণ কোনটি?",
    "options": [
      "দুষ্কর",
      "তস্কর",
      "গবেষণা",
      "মহর্ষি"
    ],
    "correctIndex": 1,
    "exams": [
      "Agrani Bank, OC, 2017 (Arts Faculty)",
      "DPDC-২৫"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "নিয়ম না মেনে সাধিত হলে নিপাতনে সিদ্ধ সন্ধি হয়: তৎ+কর = তস্কর, গো+পদ = গোষ্পদ।"
  },
  {
    "id": "sandhi-6",
    "topic": "sandhi",
    "language": "bangla",
    "number": 6,
    "question": "'নির্ভয়া' শব্দটির গঠনের সঙ্গে কোনটি সম্পর্কিত নয়?",
    "options": [
      "উপসর্গ",
      "সন্ধি",
      "প্রত্যয়",
      "প্রকৃতি"
    ],
    "correctIndex": 1,
    "exams": [
      "BKB, OC, 2017 (Arts Faculty)"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "নির্ভয়া শব্দের মূল শব্দ নির্ভয়; এটি উপসর্গ ও প্রত্যয় যোগে গঠিত, সন্ধি দ্বারা নয়।"
  },
  {
    "id": "sandhi-7",
    "topic": "sandhi",
    "language": "bangla",
    "number": 7,
    "question": "সন্ধিতে কিসের মিলন ও সংকোচন হয়?",
    "options": [
      "বর্ণের",
      "শব্দের",
      "পদের",
      "ধ্বনির"
    ],
    "correctIndex": 3,
    "exams": [
      "Combined 9 Banks & 2 FI, SO, 2026",
      "Combined 5 Banks, OC, 2025",
      "Pubali Bank, PO, 2023 (SUST)"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "পাশাপাশি অবস্থিত দুটি ধ্বনির মিলনকে সন্ধি বলে; এতে ধ্বনির সংকোচন ও মাধুর্য সৃষ্টি হয়।"
  },
  {
    "id": "sandhi-8",
    "topic": "sandhi",
    "language": "bangla",
    "number": 8,
    "question": "'অন্তরঙ্গ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "অন্ত + রঙ্গ",
      "অন্তর + অঙ্গ",
      "অন্তঃ + রঙ্গ",
      "অন্তঃ + অঙ্গ"
    ],
    "correctIndex": 3,
    "exams": [
      "Combined 9 Banks & 2 FI, SO, 2026 (FBS)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "অন্তঃ + অঙ্গ = অন্তরঙ্গ (বিসর্গ র্ হয়ে পরবর্তী অ-তে যুক্ত হয়)।"
  },
  {
    "id": "sandhi-9",
    "topic": "sandhi",
    "language": "bangla",
    "number": 9,
    "question": "সন্ধির নিয়মানুসারে কোন বানানটি ভুল?",
    "options": [
      "মস্যাধার",
      "প্রত্যেক",
      "নদ্যম্বু",
      "প্রত্যুষ"
    ],
    "correctIndex": 3,
    "exams": [
      "Combined 8 Banks, OG, 2026 (FBS)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "প্রতি + ঊষ = প্রত্যূষ (দীর্ঘ ঊ-কার হবে; 'প্রত্যুষ' হ্রস্ব উ-কারে ভুল)।"
  },
  {
    "id": "sandhi-10",
    "topic": "sandhi",
    "language": "bangla",
    "number": 10,
    "question": "'দ্বৈপায়ন' শব্দের শুদ্ধ সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "দ্বীপ + আয়ন",
      "দ্বীপ + অয়ন",
      "দ্বি + অনট",
      "দ্বীপ + অনট"
    ],
    "correctIndex": 0,
    "exams": [
      "৩৫তম বিসিএস",
      "Combined 6 Banks, OC, 2026 (FBS)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "'জাত' অর্থে সংস্কৃত তদ্ধিত প্রত্যয়ে দ্বীপ + আয়ন = দ্বৈপায়ন (ব্যাংক ২০২৬); তবে ৩৫তম বিসিএস অনুযায়ী সন্ধি-বিচ্ছেদ 'দ্বীপ + অয়ন'।"
  },
  {
    "id": "sandhi-11",
    "topic": "sandhi",
    "language": "bangla",
    "number": 11,
    "question": "'তাৎক্ষণিক' শব্দের সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "তৎ + ক্ষণিক",
      "তাৎ + ক্ষণিক",
      "তৎক্ষণ + ইক",
      "তৎক্ষন + ইক"
    ],
    "correctIndex": 2,
    "exams": [
      "Combined 6 Banks, OC, 2026 (FBS)",
      "সহকারী থানা শিক্ষা অফিসার-০৯",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "তৎক্ষণ + ইক = তাৎক্ষণিক।"
  },
  {
    "id": "sandhi-12",
    "topic": "sandhi",
    "language": "bangla",
    "number": 12,
    "question": "নিপাতনে সিদ্ধ ব্যঞ্জন সন্ধি কোনটি?",
    "options": [
      "কিন্তু",
      "একাদশ",
      "কুলটা",
      "নিশ্চয়"
    ],
    "correctIndex": 1,
    "exams": [
      "9 Banks & 2 FI, SO, 2025 (FBS)",
      "সহকারী জজ-০৭"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "এক + দশ = একাদশ নিপাতনে সিদ্ধ ব্যঞ্জনসন্ধি (কুলটা নিপাতনে সিদ্ধ স্বরসন্ধি)।"
  },
  {
    "id": "sandhi-13",
    "topic": "sandhi",
    "language": "bangla",
    "number": 13,
    "question": "নিচের কোনটি নিপাতনে সিদ্ধ তদ্ধিত প্রত্যয়ের উদাহরণ?",
    "options": [
      "নৈষ্ঠিক",
      "শৈশব",
      "সাহিত্যিক",
      "ঢাকাই"
    ],
    "correctIndex": 0,
    "exams": [
      "9 Banks & 2 FI, SO, 2025 (FBS)"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "নিপাতনে সিদ্ধ তদ্ধিত প্রত্যয় হলো নৈষ্ঠিক ও সৌর।"
  },
  {
    "id": "sandhi-14",
    "topic": "sandhi",
    "language": "bangla",
    "number": 14,
    "question": "কোনটি 'সংগীত' শব্দের সঠিক সন্ধি বিচ্ছেদ?",
    "options": [
      "সম্ + গীত",
      "সং + গীত",
      "সংগীত + ত",
      "সংগ + ইত"
    ],
    "correctIndex": 0,
    "exams": [
      "Combined 5 Banks, OC, 2025",
      "BCS Analysis"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ম্-এর পর কণ্ঠ্য ধ্বনি থাকলে ম্ স্থানে ং হয়: সম্ + গীত = সংগীত।"
  },
  {
    "id": "sandhi-15",
    "topic": "sandhi",
    "language": "bangla",
    "number": 15,
    "question": "'দ্যুলোক' শব্দের যথার্থ সন্ধি বিচ্ছেদ কোনটি? (সতর্কতা: 'দু + লোক' ভুল রূপ)",
    "options": [
      "দুঃ + লোক",
      "দিব্ + লোক",
      "দ্বি + লোক",
      "দ্বিঃ + লোক"
    ],
    "correctIndex": 1,
    "exams": [
      "১৫তম বিসিএস",
      "SPCBL, AM (G), 2021 (DU)",
      "Sonali Bank (IT), 2016",
      "Janata Bank (FO), 2015"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "নিপাতনে সিদ্ধ ব্যঞ্জনসন্ধি: দিব্ + লোক = দ্যুলোক। ব্যাংক পরীক্ষায় 'দু + লোক = দ্যুলোক' ভুল বিকল্প হিসেবে বারবার এসেছে।"
  },
  {
    "id": "sandhi-16",
    "topic": "sandhi",
    "language": "bangla",
    "number": 16,
    "question": "পাশাপাশি অবস্থিত দুটি বর্ণ বা ধ্বনির মিলনকে কী বলে?",
    "options": [
      "সন্ধি",
      "সমাস",
      "উপসর্গ",
      "অনুসর্গ"
    ],
    "correctIndex": 0,
    "exams": [
      "Combined 5 Banks, OC, 2025",
      "NSI-১৭",
      "BB, AD, 2001 (BIBM)"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "পাশাপাশি অবস্থিত দুটি ধ্বনির মিলনকে সন্ধি বলে।"
  },
  {
    "id": "sandhi-17",
    "topic": "sandhi",
    "language": "bangla",
    "number": 17,
    "question": "'প্রাতঃকাল' এর সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "প্রাতঃ + কাল",
      "প্রাত + কাল",
      "প্রাত্ + কাল",
      "প্রাতশ + কাল"
    ],
    "correctIndex": 0,
    "exams": [
      "BKB, OG, 2017 (FBS)",
      "SBC, AM, 2024"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "প্রাতঃ + কাল = প্রাতঃকাল (এখানে বিসর্গ লোপ পায় না)।"
  },
  {
    "id": "sandhi-18",
    "topic": "sandhi",
    "language": "bangla",
    "number": 18,
    "question": "'ষষ্ঠ' এর সঠিক সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "ষষ্ঠ + ষ",
      "ষষ্ + থ",
      "ষষ্ট + ষ",
      "ষষ্ + ট"
    ],
    "correctIndex": 1,
    "exams": [
      "নির্বাচন কমিশন-২৫",
      "Agrani Bank, SO, 2017 (FBS)",
      "BCS Analysis"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "ষ্-এর পর ত বা থ থাকলে যথাক্রমে ট্ ও ঠ্ হয়: ষষ্ + থ = ষষ্ঠ।"
  },
  {
    "id": "sandhi-19",
    "topic": "sandhi",
    "language": "bangla",
    "number": 19,
    "question": "'মৃত্যুঞ্জয়' শব্দটির সন্ধিবিচ্ছেদ কী?",
    "options": [
      "মৃতঃ + জয়",
      "মৃত্যুম্ + জয়",
      "মৃত্যুঃ + জয়",
      "মৃত + জয়"
    ],
    "correctIndex": 1,
    "exams": [
      "8 Banks, Officer (G), 2022 (DU)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ম্-এর পর বর্গীয় ধ্বনি থাকলে ম্ সেই বর্গের নাসিক্য ধ্বনি হয়: মৃত্যুম্ + জয় = মৃত্যুঞ্জয়।"
  },
  {
    "id": "sandhi-20",
    "topic": "sandhi",
    "language": "bangla",
    "number": 20,
    "question": "'শিক্ষক + অন' মিলে কী হবে?",
    "options": [
      "শিক্ষণ",
      "শিক্ষক",
      "শিক্ষকন",
      "শিক্ষন"
    ],
    "correctIndex": 0,
    "exams": [
      "PKB, EO (G), 2017 (FBS)"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "শিক্ষক + অন = শিক্ষণ।"
  },
  {
    "id": "sandhi-21",
    "topic": "sandhi",
    "language": "bangla",
    "number": 21,
    "question": "'মনীষা' শব্দের সঠিক সন্ধি বিচ্ছেদ কী?",
    "options": [
      "মন + ঈসা",
      "মনঃ + ইষা",
      "মনস্ + ঈষা",
      "মনো + ঈষা"
    ],
    "correctIndex": 2,
    "exams": [
      "পাবনা স্বাস্থ্য-২৪",
      "Janata Bank, RC, 2023",
      "Sonali Bank, OG, 2018 (FBS)",
      "সহকারী জজ-০৭",
      "BCS Analysis"
    ],
    "repeatCount": 5,
    "importance": 3,
    "explanation": "নিপাতনে সিদ্ধ ব্যঞ্জনসন্ধি: মনস্ + ঈষা = মনীষা।"
  },
  {
    "id": "sandhi-22",
    "topic": "sandhi",
    "language": "bangla",
    "number": 22,
    "question": "'অন্বেষণ' শব্দের সন্ধি বিচ্ছেদ হচ্ছে-",
    "options": [
      "অনু + এষণ",
      "অনুঃ + ষণ",
      "অন + এষন",
      "অনু + এষণা"
    ],
    "correctIndex": 0,
    "exams": [
      "Sonali Bank, OG, 2018 (FBS)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "উ/ঊ-কারের পর ভিন্ন স্বর থাকলে ব-ফলা হয়: অনু + এষণ = অন্বেষণ।"
  },
  {
    "id": "sandhi-23",
    "topic": "sandhi",
    "language": "bangla",
    "number": 23,
    "question": "সঠিক সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "পত + অঞ্জলি = পতঞ্জলি",
      "অন্তঃ + লিন = অন্তর্লীণ",
      "ষট্ + আনন = ষড়ানন",
      "তথা + এবচ = অতৈবচ"
    ],
    "correctIndex": 2,
    "exams": [
      "BKB, SO, 2017 (FBS)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ট্ + স্বরধ্বনি = ড্(ড়্)+স্বরধ্বনি: ষট্ + আনন = ষড়ানন।"
  },
  {
    "id": "sandhi-24",
    "topic": "sandhi",
    "language": "bangla",
    "number": 24,
    "question": "পৌ + অক = ?",
    "options": [
      "পবক",
      "পৌবক",
      "পাবন",
      "পাবক"
    ],
    "correctIndex": 3,
    "exams": [
      "8 Banks, SO, 2018 (FBS)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ঔ-কারের পর স্বরধ্বনি থাকলে ঔ স্থানে আব্ হয়: পৌ + অক = পাবক।"
  },
  {
    "id": "sandhi-25",
    "topic": "sandhi",
    "language": "bangla",
    "number": 25,
    "question": "'স্বাধীন'-এর সন্ধি বিচ্ছেদ কী?",
    "options": [
      "সবা + ধীন",
      "স্বা + অধীন",
      "স্ব + অধীন",
      "সা + অধীন"
    ],
    "correctIndex": 2,
    "exams": [
      "PSC-২৫",
      "বেসামরিক বিমান-২৫ (স্বাধীনতা)",
      "ICB, Cashier, 2018 (FBS)"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "অ + অ = আ; স্ব + অধীন = স্বাধীন এবং স্ব + অধীনতা = স্বাধীনতা।"
  },
  {
    "id": "sandhi-26",
    "topic": "sandhi",
    "language": "bangla",
    "number": 26,
    "question": "'পর্যালোচনা'-এর সঠিক সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "পর্য + আলোচনা",
      "পরি + আলোচনা",
      "পর্যা + লোচনা",
      "পর্যালো + চনা"
    ],
    "correctIndex": 1,
    "exams": [
      "পরিবার পরিকল্পনা-২২",
      "BB, AD, 2013 (Social Sciences)",
      "BB, Officer (C), 2011"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "ই/ঈ + ভিন্ন স্বর = য্ + স্বর: পরি + আলোচনা = পর্যালোচনা।"
  },
  {
    "id": "sandhi-27",
    "topic": "sandhi",
    "language": "bangla",
    "number": 27,
    "question": "কোনটি শুদ্ধ?",
    "options": [
      "মরু+উদ্যান = মরুদ্যান",
      "পরি+ইক্ষা = পরীক্ষা",
      "প্রতি+ঊষ = প্রত্যুষ",
      "গঙ্গা + ঊর্মি = গঙ্গোর্মি"
    ],
    "correctIndex": 3,
    "exams": [
      "BB, Officer (C), 2016 (Social Sciences)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "আ+ঊ = ও (গঙ্গোর্মি)। বাকিগুলোর শুদ্ধ রূপ: মরূদ্যান, পরি+ঈক্ষা = পরীক্ষা, প্রতি+ঊষ = প্রত্যূষ।"
  },
  {
    "id": "sandhi-28",
    "topic": "sandhi",
    "language": "bangla",
    "number": 28,
    "question": "'দণ্ডকারণ্য' শব্দের শুদ্ধ সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "দণ্ড + কারণ্য",
      "দণ্ডক + অরণ্য",
      "দণ্ড + অরণ্য",
      "দণ্ডক্য + বণ্য"
    ],
    "correctIndex": 1,
    "exams": [
      "Combined 7 Banks, OC, 2026 (CTI)"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "দণ্ডক + অরণ্য = দণ্ডকারণ্য (অ+অ = আ)।"
  },
  {
    "id": "sandhi-29",
    "topic": "sandhi",
    "language": "bangla",
    "number": 29,
    "question": "সন্ধির প্রধান সুবিধা কী?",
    "options": [
      "উচ্চারণের সুবিধা",
      "লেখার সুবিধা",
      "শোনার সুবিধা",
      "পড়ার সুবিধা"
    ],
    "correctIndex": 0,
    "exams": [
      "১৮তম বিসিএস",
      "Janata Bank (Cash), 2020",
      "BB, AD, 2015 (BIBM)",
      "BASIC, AO, 2014"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "সন্ধির প্রধান উদ্দেশ্য ও সুবিধা হলো স্বাভাবিক উচ্চারণের সুবিধা ও ধ্বনিগত মাধুর্য সম্পাদন।"
  },
  {
    "id": "sandhi-30",
    "topic": "sandhi",
    "language": "bangla",
    "number": 30,
    "question": "নিচের কোনটি নিপাতনে সিদ্ধ সন্ধি নয়?",
    "options": [
      "দ্যুলোক",
      "গবাক্ষ",
      "একাদশ",
      "সংস্কার"
    ],
    "correctIndex": 3,
    "exams": [
      "NSI, AD, 2025 (IBA)"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "সংস্কার (সম্ + কার) বিশেষ নিয়মে সাধিত ব্যঞ্জনসন্ধি; দ্যুলোক, গবাক্ষ ও একাদশ নিপাতনে সিদ্ধ।"
  },
  {
    "id": "sandhi-31",
    "topic": "sandhi",
    "language": "bangla",
    "number": 31,
    "question": "'অহর্নিশ' শব্দের সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "অহ + নিশ",
      "অহঃ + নিশা",
      "অহোঃ + নিশ",
      "অঃ + নিশ"
    ],
    "correctIndex": 1,
    "exams": [
      "SBC, AM, 2024 (IBA)",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "বিশেষ বিসর্গসন্ধি: অহঃ + নিশা = অহর্নিশ।"
  },
  {
    "id": "sandhi-32",
    "topic": "sandhi",
    "language": "bangla",
    "number": 32,
    "question": "'নিরাময়' এর সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "নিরা + ময়",
      "নির্ + আময়",
      "নির + ময়",
      "নিঃ + আময়"
    ],
    "correctIndex": 3,
    "exams": [
      "Petrobangla, AM, 2024 (IBA)",
      "Pubali Bank, JO, 2023 (SUST)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "অ/আ ভিন্ন স্বরের পর বিসর্গ + স্বর = র্ + স্বর: নিঃ + আময় = নিরাময়।"
  },
  {
    "id": "sandhi-33",
    "topic": "sandhi",
    "language": "bangla",
    "number": 33,
    "question": "'নিরপেক্ষ' এর সঠিক সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "নিঃ + অপেক্ষ",
      "নির + পেক্ষ",
      "নিঃ + পেক্ষ",
      "নীর + পেক্ষ"
    ],
    "correctIndex": 0,
    "exams": [
      "Bangladesh Bank, AD, 2023 (BIBM)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "নিঃ + অপেক্ষ = নিরপেক্ষ।"
  },
  {
    "id": "sandhi-34",
    "topic": "sandhi",
    "language": "bangla",
    "number": 34,
    "question": "'সদ্যোজাত' শব্দের শুদ্ধ সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সৎ + জাত",
      "সদ্যো + জাত",
      "সদ্যঃ + জাত",
      "সদ্য + জাত"
    ],
    "correctIndex": 2,
    "exams": [
      "৩৮তম বিসিএস",
      "Combined 10 Banks & FI, SO, 2023"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "অঃ + বর্গের ৩য় ধ্বনি = ও-কার: সদ্যঃ + জাত = সদ্যোজাত।"
  },
  {
    "id": "sandhi-35",
    "topic": "sandhi",
    "language": "bangla",
    "number": 35,
    "question": "'বৃষ্টি' এর সন্ধি বিচ্ছেদ কী হবে?",
    "options": [
      "বৃ + টি",
      "বৃশ + টি",
      "বৃষ + টি",
      "বৃষ্ + তি"
    ],
    "correctIndex": 3,
    "exams": [
      "BB, AD, 2011",
      "BB, AD, 2001 (BIBM)",
      "RAKUB, SO, 2015"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "ষ্-এর পর ত থাকলে ত্ স্থানে ট্ হয়: বৃষ্ + তি = বৃষ্টি।"
  },
  {
    "id": "sandhi-36",
    "topic": "sandhi",
    "language": "bangla",
    "number": 36,
    "question": "'মনোরম' শব্দের সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "মনঃ + রম",
      "মন + রম",
      "মনো + রম",
      "মনো + অম"
    ],
    "correctIndex": 0,
    "exams": [
      "Janata Bank, Officer (RC), 2024 (BIBM)",
      "৩৮তম বিসিএস (ব্যাখ্যা)"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "মনঃ + রম = মনোরম (অঃ + র = ও)।"
  },
  {
    "id": "sandhi-37",
    "topic": "sandhi",
    "language": "bangla",
    "number": 37,
    "question": "নিচের কোন সন্ধি বিচ্ছেদটি সঠিক?",
    "options": [
      "নূন্য = নি + উন",
      "নিচেষ্ট = নি + চেষ্ট",
      "নয়ন = ন + অন",
      "তন্মধ্যে = তদ্ + মধ্যে"
    ],
    "correctIndex": 3,
    "exams": [
      "Combined 7 Banks, Officer (Cash), 2024 (BIBM)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "তদ্ + মধ্যে = তন্মধ্যে। শুদ্ধ রূপগুলো: ন্যূন = নি+ঊন, নিশ্চেষ্ট = নিঃ+চেষ্ট, নয়ন = নে+অন।"
  },
  {
    "id": "sandhi-38",
    "topic": "sandhi",
    "language": "bangla",
    "number": 38,
    "question": "'সদাশয়' এর সন্ধি বিচ্ছেদ-",
    "options": [
      "সদ + আশায়",
      "সৎ + আশয়",
      "সদা + শয়",
      "সৎ + শয়"
    ],
    "correctIndex": 1,
    "exams": [
      "Combined 10 Banks & FI, Officer (G), 2024 (BIBM)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ত্ + স্বরধ্বনি = দ্ + স্বরধ্বনি: সৎ + আশয় = সদাশয়।"
  },
  {
    "id": "sandhi-39",
    "topic": "sandhi",
    "language": "bangla",
    "number": 39,
    "question": "'আবির্ভাব' শব্দটি গঠিত হয়েছে-",
    "options": [
      "প্রত্যয় দ্বারা",
      "উপসর্গ দ্বারা",
      "সন্ধি দ্বারা",
      "বিভক্তি দ্বারা"
    ],
    "correctIndex": 2,
    "exams": [
      "Combined 10 Banks & FI, Officer (G), 2024 (BIBM)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "আবিঃ + ভাব = আবির্ভাব (বিসর্গ সন্ধি দ্বারা গঠিত)।"
  },
  {
    "id": "sandhi-40",
    "topic": "sandhi",
    "language": "bangla",
    "number": 40,
    "question": "নিচের কোনটি ভাষার ধ্বনিগত মাধুর্য স্থাপন ও সম্পাদন করে?",
    "options": [
      "সমাস",
      "কারক",
      "সন্ধি",
      "ধ্বনি"
    ],
    "correctIndex": 2,
    "exams": [
      "Combined 9 Banks & 1 FI, Officer (G), 2023 (BIBM)",
      "মাদকদ্রব্য-২১"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "সন্ধির দুটি প্রধান উদ্দেশ্যের একটি হলো ভাষার ধ্বনিগত মাধুর্য সৃষ্টি।"
  },
  {
    "id": "sandhi-41",
    "topic": "sandhi",
    "language": "bangla",
    "number": 41,
    "question": "'সন্ধি' ব্যাকরণের কোন অংশের আলোচ্য বিষয়?",
    "options": [
      "রূপতত্ত্ব",
      "ধ্বনিতত্ত্ব",
      "পদক্রম",
      "বাক্য প্রকরণ"
    ],
    "correctIndex": 1,
    "exams": [
      "১৮তম বিসিএস",
      "৭ম বিজেএস-১২",
      "RAKUB, SO, 2011 (BIBM)"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "সন্ধি ব্যাকরণের ধ্বনিতত্ত্ব অংশে আলোচিত হয়।"
  },
  {
    "id": "sandhi-42",
    "topic": "sandhi",
    "language": "bangla",
    "number": 42,
    "question": "'স্বৈর' শব্দটির সন্ধি বিচ্ছেদ করলে পাওয়া যায়-",
    "options": [
      "স্বর + ইর",
      "স + ঈর",
      "স্বীয় + ইর",
      "স্ব + ঈর"
    ],
    "correctIndex": 3,
    "exams": [
      "৪৯তম বিসিএস বিশেষ",
      "BB, AD, 2022 (BIBM)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "নিপাতনে সিদ্ধ স্বরসন্ধি: স্ব + ঈর = স্বৈর।"
  },
  {
    "id": "sandhi-43",
    "topic": "sandhi",
    "language": "bangla",
    "number": 43,
    "question": "'দুরবস্থা' শব্দটির সন্ধি বিচ্ছেদ কী?",
    "options": [
      "দুঃ + অবস্থা",
      "দূর + অবস্থা",
      "দুর + বস্থা",
      "দুর + অবস্থা"
    ],
    "correctIndex": 0,
    "exams": [
      "৩৯তম বিসিএস",
      "BB, AD, 2022 (BIBM)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "দুঃ + অবস্থা = দুরবস্থা।"
  },
  {
    "id": "sandhi-44",
    "topic": "sandhi",
    "language": "bangla",
    "number": 44,
    "question": "'উত্তীর্ণ' এর সঠিক সন্ধি-বিচ্ছেদ কোনটি?",
    "options": [
      "উৎ + তীর্ণ",
      "উত + তীর্ণ",
      "উদ্ + তীর্ণ",
      "কোনোটিই নয়"
    ],
    "correctIndex": 0,
    "exams": [
      "সিকিউরিটি প্রিন্টিং-২৩",
      "SPCBL, AM (Production), 2023 (BIBM)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "উৎ + তীর্ণ = উত্তীর্ণ।"
  },
  {
    "id": "sandhi-45",
    "topic": "sandhi",
    "language": "bangla",
    "number": 45,
    "question": "'ষড়ঋতু' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ষড় + ঋতু",
      "ষড়্ + ঋতু",
      "ষট + ঋতু",
      "ষট্ + ঋতু"
    ],
    "correctIndex": 3,
    "exams": [
      "১৭তম বিসিএস",
      "RAKUB, Officer (G), 2014 (BIBM)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "ট্ + ঋ = ড্(ড়্)+ঋ: ষট্ + ঋতু = ষড়ঋতু।"
  },
  {
    "id": "sandhi-46",
    "topic": "sandhi",
    "language": "bangla",
    "number": 46,
    "question": "'সংসার' এর সন্ধি বিচ্ছেদ-",
    "options": [
      "সং + সার",
      "সাং + সার",
      "সম্ + সার",
      "সম + সার"
    ],
    "correctIndex": 2,
    "exams": [
      "LGED-২৩",
      "Janata Bank Ltd, RC, 2023 (BIBM)",
      "২৭তম বিসিএস (ব্যাখ্যা)",
      "BCS Analysis"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "সম্ + সার = সংসার।"
  },
  {
    "id": "sandhi-47",
    "topic": "sandhi",
    "language": "bangla",
    "number": 47,
    "question": "'গায়ক' শব্দের সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "গা + অক",
      "গৈ + অক",
      "গা + য়ক",
      "গো + অক"
    ],
    "correctIndex": 1,
    "exams": [
      "Combined 9 Banks & 1 FI, Officer (G), 2023 (BIBM)",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "ঐ স্থানে আয়্ হয়: গৈ + অক = গায়ক।"
  },
  {
    "id": "sandhi-48",
    "topic": "sandhi",
    "language": "bangla",
    "number": 48,
    "question": "'দ্রবণ' শব্দটি সন্ধি বিচ্ছেদ করলে পাওয়া যায়-",
    "options": [
      "দ্র + অন",
      "দ্রো + অন",
      "দ্র + ওন",
      "দ্রো + বন"
    ],
    "correctIndex": 1,
    "exams": [
      "Combined 8 Banks & 1 FI, SO (G), 2023 (BIBM)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ও স্থানে অব্ হয়: দ্রো + অন = দ্রবণ।"
  },
  {
    "id": "sandhi-49",
    "topic": "sandhi",
    "language": "bangla",
    "number": 49,
    "question": "নিচের কোন জোড়াটির সন্ধি বিচ্ছেদ সঠিক?",
    "options": [
      "বন্ + পতি = বনস্পতি",
      "অহঃ + রহ = অহরহ",
      "সং + সার = সংসার",
      "ছেলে + মি = ছেলেমি"
    ],
    "correctIndex": 0,
    "exams": [
      "প্রাণিসম্পদ-২৫",
      "১৮তম নিবন্ধন প্রভাষক-২৪",
      "Global Islami Bank PLC, PO, 2022 (BIBM)",
      "BCS Analysis"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "বন্ / বন + পতি = বনস্পতি (নিপাতনে সিদ্ধ)। শুদ্ধ রূপ: অহঃ+অহ, সম্+সার, ছেলে+আমি।"
  },
  {
    "id": "sandhi-50",
    "topic": "sandhi",
    "language": "bangla",
    "number": 50,
    "question": "'মাথায়' শব্দটির সঠিক সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "মাথা + আয়",
      "মাথা + য়",
      "মাথা + অয়",
      "মাথা + এ"
    ],
    "correctIndex": 3,
    "exams": [
      "AB Bank PLC, AO, 2014 (E-Zone)",
      "RPCL-২৫ (মাথা+য় রূপে)"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "বাংলা সন্ধির নিয়মে মাথা + এ = মাথায় (তবে RPCL-২৫ প্রশ্নে 'মাথা + য়' উত্তর নেওয়া হয়েছে)।"
  },
  {
    "id": "sandhi-51",
    "topic": "sandhi",
    "language": "bangla",
    "number": 51,
    "question": "কোনটি ব্যঞ্জনসন্ধির নিয়মে হয়েছে?",
    "options": [
      "রমেশ",
      "দিগন্ত",
      "মনোযোগ",
      "বিদ্যালয়"
    ],
    "correctIndex": 1,
    "exams": [
      "Pubali Bank Ltd, SO, 2023 (SUST)"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "দিক্ + অন্ত = দিগন্ত ব্যঞ্জনসন্ধি (রমেশ ও বিদ্যালয় স্বরসন্ধি; মনোযোগ বিসর্গ সন্ধি)।"
  },
  {
    "id": "sandhi-52",
    "topic": "sandhi",
    "language": "bangla",
    "number": 52,
    "question": "'ষোড়শ' শব্দের সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "সড় + শ",
      "ষোড় + শ",
      "ষোড় + অশ",
      "ষট্ + দশ"
    ],
    "correctIndex": 3,
    "exams": [
      "গ্রামীণ ব্যাংক-২৩",
      "Grameen Bank, PO, 2023",
      "BCS Analysis"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "নিপাতনে সিদ্ধ ব্যঞ্জনসন্ধি: ষট্ + দশ = ষোড়শ।"
  },
  {
    "id": "sandhi-53",
    "topic": "sandhi",
    "language": "bangla",
    "number": 53,
    "question": "'শীতার্ত' শব্দটির সঠিক সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "শীত + ঋত",
      "শীত + আর্ত",
      "শিত + ঋত",
      "শিত + অর্ভ"
    ],
    "correctIndex": 0,
    "exams": [
      "পল্লী দারিদ্র্য-২৫",
      "Karmasangsthan Bank, AO, 2012",
      "BCS Analysis"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "অ/আ + ঋ = আর হয়: শীত + ঋত = শীতার্ত।"
  },
  {
    "id": "sandhi-54",
    "topic": "sandhi",
    "language": "bangla",
    "number": 54,
    "question": "নিপাতনে সিদ্ধ স্বরসন্ধির দৃষ্টান্ত কোনটি?",
    "options": [
      "গো + অক্ষ = গবাক্ষ",
      "পৌ + অক = পাবক",
      "বি + অঙ্গ = বঙ্গ",
      "যতি + ইন্দ্র = যতীন্দ্র"
    ],
    "correctIndex": 0,
    "exams": [
      "৪৪তম বিসিএস",
      "ডাক বিভাগ-২৩",
      "ফায়ার সার্ভিস-২২",
      "BCS Analysis"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "গবাক্ষ (গো+অক্ষ) নিপাতনে সিদ্ধ স্বরসন্ধি।"
  },
  {
    "id": "sandhi-55",
    "topic": "sandhi",
    "language": "bangla",
    "number": 55,
    "question": "'রবীন্দ্র'-এর সঠিক সন্ধি বিচ্ছেদ কোনটি?",
    "options": [
      "রবী + ইন্দ্র",
      "রবী + ঈন্দ্র",
      "রবি + ইন্দ্র",
      "রবি + ঈন্দ্র"
    ],
    "correctIndex": 2,
    "exams": [
      "৩৬তম বিসিএস",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "ই + ই = ঈ; রবি + ইন্দ্র = রবীন্দ্র।"
  },
  {
    "id": "sandhi-56",
    "topic": "sandhi",
    "language": "bangla",
    "number": 56,
    "question": "সন্ধি সাধিত শব্দ 'পরস্পর' (পর + পর) কোন ধরনের সন্ধির দৃষ্টান্ত?",
    "options": [
      "ব্যঞ্জন ধ্বনি",
      "স্বরধ্বনি",
      "নিপাতনে সিদ্ধ",
      "বিসর্গ সন্ধি"
    ],
    "correctIndex": 2,
    "exams": [
      "৩৩তম বিসিএস",
      "৩১তম বিসিএস",
      "২৭তম বিসিএস",
      "মোংলা বন্দর-২৩"
    ],
    "repeatCount": 4,
    "importance": 3,
    "explanation": "পর + পর = পরস্পর নিপাতনে সিদ্ধ ব্যঞ্জনসন্ধি।"
  },
  {
    "id": "sandhi-57",
    "topic": "sandhi",
    "language": "bangla",
    "number": 57,
    "question": "'বাগাড়ম্বর' শব্দের সন্ধি-বিচ্ছেদ-",
    "options": [
      "বাগ + অম্বর",
      "বাগ + আড়ম্বর",
      "বাক্ + অম্বর",
      "বাক্ + আড়ম্বর"
    ],
    "correctIndex": 3,
    "exams": [
      "৩০তম বিসিএস",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "বাক্ + আড়ম্বর = বাগাড়ম্বর (ক্ + আ = গ্ + আ)।"
  },
  {
    "id": "sandhi-58",
    "topic": "sandhi",
    "language": "bangla",
    "number": 58,
    "question": "'জনৈক' শব্দটির সন্ধি-বিচ্ছেদ-",
    "options": [
      "জনৈ + এক",
      "জন + এক",
      "জন + ইক",
      "জন + ঈক"
    ],
    "correctIndex": 1,
    "exams": [
      "২৯তম বিসিএস",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "অ + এ = ঐ; জন + এক = জনৈক।"
  },
  {
    "id": "sandhi-59",
    "topic": "sandhi",
    "language": "bangla",
    "number": 59,
    "question": "'নবান্ন' শব্দটি কোন প্রক্রিয়ায় গঠিত?",
    "options": [
      "সমাস",
      "সন্ধি",
      "প্রত্যয়",
      "উপসর্গ"
    ],
    "correctIndex": 1,
    "exams": [
      "২৬তম বিসিএস",
      "NSI-২৫",
      "পরিবেশ-২৩"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "নব + অন্ন = নবান্ন (স্বরসন্ধি)।"
  },
  {
    "id": "sandhi-60",
    "topic": "sandhi",
    "language": "bangla",
    "number": 60,
    "question": "'প্রাতরাশ' এর সন্ধি-বিচ্ছেদ-",
    "options": [
      "প্রাত + রাশ",
      "প্রাতঃ + আশ",
      "প্রাতঃ + রাশ",
      "প্রাঃ + রাশ"
    ],
    "correctIndex": 1,
    "exams": [
      "২৩তম বিসিএস",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "প্রাতঃ + আশ = প্রাতরাশ।"
  },
  {
    "id": "sandhi-61",
    "topic": "sandhi",
    "language": "bangla",
    "number": 61,
    "question": "'রত্নাকর' শব্দটির সন্ধি-বিচ্ছেদ-",
    "options": [
      "রত্ন + কর",
      "রত্ন + কার",
      "রত্না + আকর",
      "রত্ন + আকর"
    ],
    "correctIndex": 3,
    "exams": [
      "১০ম বিসিএস",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "অ + আ = আ; রত্ন + আকর = রত্নাকর।"
  },
  {
    "id": "sandhi-62",
    "topic": "sandhi",
    "language": "bangla",
    "number": 62,
    "question": "'নীরব' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "নি + রব",
      "নীর + রব",
      "নিঃ + রব",
      "নীঃ + রব"
    ],
    "correctIndex": 2,
    "exams": [
      "৪৯তম বিসিএস",
      "গণপূর্ত-২৫"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "অ/আ ভিন্ন স্বরের পর ঃ + র থাকলে ঃ লোপ পায় ও পূর্বস্বর দীর্ঘ হয়: নিঃ + রব = নীরব, নিঃ + রস = নীরস।"
  },
  {
    "id": "sandhi-63",
    "topic": "sandhi",
    "language": "bangla",
    "number": 63,
    "question": "'শিরচ্ছেদ' / 'শিরশ্ছেদ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "শিরঃ + ছেদ",
      "শিরঃ + চ্ছেদ",
      "শির + চ্ছেদ",
      "শিরস্ + ছেদ"
    ],
    "correctIndex": 0,
    "exams": [
      "৪৬তম বিসিএস",
      "LGED-২৩"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "বিসর্গ শ-এ পরিণত হয়ে শিরঃ + ছেদ = শিরশ্ছেদ বা শিরচ্ছেদ হয়।"
  },
  {
    "id": "sandhi-64",
    "topic": "sandhi",
    "language": "bangla",
    "number": 64,
    "question": "নিচের কোন শব্দটি প্রত্যয়যোগে গঠিত হয়নি (স্বরসন্ধিযোগে গঠিত)?",
    "options": [
      "তন্বী",
      "শুভেচ্ছা",
      "মৃন্ময়",
      "সাহচর্য"
    ],
    "correctIndex": 1,
    "exams": [
      "৩৬তম বিসিএস"
    ],
    "repeatCount": 1,
    "importance": 3,
    "explanation": "শুভ + ইচ্ছা = শুভেচ্ছা (অ + ই = এ, স্বরসন্ধি); এটি প্রত্যয়যোগে গঠিত নয়।"
  },
  {
    "id": "sandhi-65",
    "topic": "sandhi",
    "language": "bangla",
    "number": 65,
    "question": "'সাহচর্য' শব্দটির সঠিক গঠন কোনটি?",
    "options": [
      "সহ + চর্য",
      "সহচর + য",
      "সাহ + চর্য",
      "সহ + চর + য"
    ],
    "correctIndex": 1,
    "exams": [
      "৩০তম বিসিএস"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "সহচর + য = সাহচর্য (তদ্ধিত প্রত্যয়যোগে গঠিত)।"
  },
  {
    "id": "sandhi-66",
    "topic": "sandhi",
    "language": "bangla",
    "number": 66,
    "question": "'সংবিধান' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সং + বিধান",
      "সম্ + বিধান",
      "সঃ + বিধান",
      "সন + বিধান"
    ],
    "correctIndex": 1,
    "exams": [
      "৭ম বিজেএস-১২",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ম্-এর পর ব থাকলে ম্ স্থানে ং হয়: সম্ + বিধান = সংবিধান।"
  },
  {
    "id": "sandhi-67",
    "topic": "sandhi",
    "language": "bangla",
    "number": 67,
    "question": "'দৈনিক' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "দিন + ইক",
      "দিন + ঐক",
      "দিন + এক",
      "দৈন + ইক"
    ],
    "correctIndex": 2,
    "exams": [
      "৫ম বিজেএস-১০",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "সন্ধিতে দিন + এক = দৈনিক; প্রকৃতি-প্রত্যয়ে দিন + ষ্ণিক।"
  },
  {
    "id": "sandhi-68",
    "topic": "sandhi",
    "language": "bangla",
    "number": 68,
    "question": "'ততোধিক' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "তত + অধিক",
      "ততঃ + অধিক",
      "ততো + ধিক",
      "ততঃ + ধিক"
    ],
    "correctIndex": 1,
    "exams": [
      "সহকারী জজ-০৭",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "অঃ + স্বর = ও-কার: ততঃ + অধিক = ততোধিক।"
  },
  {
    "id": "sandhi-69",
    "topic": "sandhi",
    "language": "bangla",
    "number": 69,
    "question": "সন্ধির প্রধান কাজ কী?",
    "options": [
      "বাক্য গঠন",
      "অর্থ পরিবর্তন",
      "ধ্বনি পরিবর্তন",
      "শব্দ রূপান্তর"
    ],
    "correctIndex": 2,
    "exams": [
      "ভূমি রেকর্ড-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "সন্ধির প্রধান কাজ হলো পাশাপাশি দুটি ধ্বনির মিলনের মাধ্যমে ধ্বনি পরিবর্তন ঘটানো।"
  },
  {
    "id": "sandhi-70",
    "topic": "sandhi",
    "language": "bangla",
    "number": 70,
    "question": "'সূর্যোদয়' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সূর্য + দয়",
      "সূর্য + উদয়",
      "সূর্যো + উদয়",
      "সূর্যঃ + উদয়"
    ],
    "correctIndex": 1,
    "exams": [
      "ভূমি রেকর্ড-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "অ + উ = ও; সূর্য + উদয় = সূর্যোদয়, সূর্য + অস্ত = সূর্যাস্ত।"
  },
  {
    "id": "sandhi-71",
    "topic": "sandhi",
    "language": "bangla",
    "number": 71,
    "question": "'কটাক্ষ' শব্দের সন্ধিবিচ্ছেদ কোনটি (PSC-২৫ অনুযায়ী)?",
    "options": [
      "কট + অক্ষ",
      "কটু + অক্ষ",
      "কটা + অক্ষ",
      "কট + আক্ষ"
    ],
    "correctIndex": 1,
    "exams": [
      "PSC মেডিক্যাল অফিসার-২৫"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "PSC মেডিক্যাল অফিসার-২৫ পরীক্ষায় 'কটু + অক্ষ' উত্তর নেওয়া হয়েছে (প্রচলিত স্বরসন্ধি রূপ কট + অক্ষ)।"
  },
  {
    "id": "sandhi-72",
    "topic": "sandhi",
    "language": "bangla",
    "number": 72,
    "question": "'সন্ধান' শব্দের সঠিক সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সম্ + ধান",
      "সন্ + ধান",
      "সং + ধান",
      "সম + ধান"
    ],
    "correctIndex": 0,
    "exams": [
      "প্রশাসনিক কর্মকর্তা-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ম্ + ধ = ন্ধ: সম্ + ধান = সন্ধান।"
  },
  {
    "id": "sandhi-73",
    "topic": "sandhi",
    "language": "bangla",
    "number": 73,
    "question": "'দুর্ঘটনা' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "দুর + ঘটনা",
      "দুর্ + ঘটনা",
      "দুঃ + ঘটনা",
      "দুঃ + অঘটনা"
    ],
    "correctIndex": 2,
    "exams": [
      "পররাষ্ট্র-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "বিসর্গ রেফ (র্)-এ রূপান্তরিত হয়: দুঃ + ঘটনা = দুর্ঘটনা।"
  },
  {
    "id": "sandhi-74",
    "topic": "sandhi",
    "language": "bangla",
    "number": 74,
    "question": "'পিত্রনুমতি' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "পিত্র + অনুমতি",
      "পিতৃ + অনুমতি",
      "পিতৃঃ + অনুমতি",
      "পিতা + অনুমতি"
    ],
    "correctIndex": 1,
    "exams": [
      "পরমাণু শক্তি-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ঋ + অ = র; পিতৃ + অনুমতি = পিত্রনুমতি, পিতৃ + অর্থে = পিত্রর্থে।"
  },
  {
    "id": "sandhi-75",
    "topic": "sandhi",
    "language": "bangla",
    "number": 75,
    "question": "'পৃথগন্ন' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "পৃথগ + অন্ন",
      "পৃথক + অন্ন",
      "পৃথক্ + অন্ন",
      "পৃথগ্ + অন্ন"
    ],
    "correctIndex": 2,
    "exams": [
      "মাদকদ্রব্য-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "বর্গের ১ম বর্ণ ক্ + স্বর = ৩য় বর্ণ গ্: পৃথক্ + অন্ন = পৃথগন্ন।"
  },
  {
    "id": "sandhi-76",
    "topic": "sandhi",
    "language": "bangla",
    "number": 76,
    "question": "'মহর্ষি' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "মহা + ঋষি",
      "মহ + ঋষি",
      "মহর্ + ষি",
      "মহা + অর্ষি"
    ],
    "correctIndex": 0,
    "exams": [
      "সিভিল সার্জন কুষ্টিয়া-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "আ + ঋ = অর; মহা + ঋষি = মহর্ষি, দেব + ঋষি = দেবর্ষি।"
  },
  {
    "id": "sandhi-77",
    "topic": "sandhi",
    "language": "bangla",
    "number": 77,
    "question": "'বিদ্যালয়' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "বিদ্য + আলয়",
      "বিদ্যা + আলয়",
      "বিদ্যা + লয়",
      "বিদ্ + আলয়"
    ],
    "correctIndex": 1,
    "exams": [
      "বিমান বাংলাদেশ-২৫"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "আ + আ = আ; বিদ্যা + আলয় = বিদ্যালয়।"
  },
  {
    "id": "sandhi-78",
    "topic": "sandhi",
    "language": "bangla",
    "number": 78,
    "question": "'সজ্জন' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সজ্ + জন",
      "সৎ + জন",
      "সদ্ + জন",
      "সজ + জন"
    ],
    "correctIndex": 1,
    "exams": [
      "পরমাণু শক্তি-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ৎ + জ = জ্জ; সৎ + জন = সজ্জন।"
  },
  {
    "id": "sandhi-79",
    "topic": "sandhi",
    "language": "bangla",
    "number": 79,
    "question": "'দুরাত্মা' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "দুর + আত্মা",
      "দূঃ + আত্মা",
      "দুঃ + আত্মা",
      "দুর্ + আত্মা"
    ],
    "correctIndex": 2,
    "exams": [
      "শিক্ষা প্রকৌশল-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "দুঃ + আত্মা = দুরাত্মা; একই নিয়মে দুরুক্তি (দুঃ+উক্তি), দুরূহ (দুঃ+ঊহ)।"
  },
  {
    "id": "sandhi-80",
    "topic": "sandhi",
    "language": "bangla",
    "number": 80,
    "question": "'পবিত্র' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "পো + ইত্র",
      "পব + ইত্র",
      "পৌ + ইত্র",
      "পা + ইত্র"
    ],
    "correctIndex": 0,
    "exams": [
      "পরমাণু শক্তি-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ও + স্বর = অব্ + স্বর: পো + ইত্র = পবিত্র, পো + অন = পবন।"
  },
  {
    "id": "sandhi-81",
    "topic": "sandhi",
    "language": "bangla",
    "number": 81,
    "question": "'ভয়ার্ত' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ভয় + আর্ত",
      "ভয় + ঋত",
      "ভয়া + ঋত",
      "ভঃ + আর্ত"
    ],
    "correctIndex": 1,
    "exams": [
      "পরমাণু শক্তি-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "অ + ঋ = আর; ভয় + ঋত = ভয়ার্ত।"
  },
  {
    "id": "sandhi-82",
    "topic": "sandhi",
    "language": "bangla",
    "number": 82,
    "question": "'তৃষ্ণার্ত' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "তৃষ্ণা + ঋত",
      "তৃষ্ণা + আর্ত",
      "তৃষ্ণ + আর্ত",
      "তৃষ্ণ + ঋত"
    ],
    "correctIndex": 0,
    "exams": [
      "পাওয়ার গ্রিড-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "আ + ঋ = আর; তৃষ্ণা + ঋত = তৃষ্ণার্ত।"
  },
  {
    "id": "sandhi-83",
    "topic": "sandhi",
    "language": "bangla",
    "number": 83,
    "question": "'সন্তাপ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সন্ + তাপ",
      "সম্ + তাপ",
      "সং + তাপ",
      "সঃ + তাপ"
    ],
    "correctIndex": 1,
    "exams": [
      "শিশু বিষয়ক কর্মকর্তা-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "সম্ + তাপ = সন্তাপ (ব্যঞ্জনে-ব্যঞ্জনে সন্ধি)।"
  },
  {
    "id": "sandhi-84",
    "topic": "sandhi",
    "language": "bangla",
    "number": 84,
    "question": "'পিত্রালয়' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "পিতা + আলয়",
      "পিত্র + আলয়",
      "পিতৃ + আলয়",
      "পিতৃ + লয়"
    ],
    "correctIndex": 2,
    "exams": [
      "বিদ্যুৎ জ্বালানি-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ঋ + আ = রা; পিতৃ + আলয় = পিত্রালয়, পিতৃ + আদেশ = পিত্রাদেশ।"
  },
  {
    "id": "sandhi-85",
    "topic": "sandhi",
    "language": "bangla",
    "number": 85,
    "question": "'উচ্চারণ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "উচ্ + চারণ",
      "উৎ + চারণ",
      "উদ্ + চারণ",
      "উত + চারণ"
    ],
    "correctIndex": 1,
    "exams": [
      "মাদকদ্রব্য-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ৎ + চ = চ্চ; উৎ + চারণ = উচ্চারণ, সৎ + চরিত্র = সচ্চরিত্র।"
  },
  {
    "id": "sandhi-86",
    "topic": "sandhi",
    "language": "bangla",
    "number": 86,
    "question": "'নাবিক' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "না + ইক",
      "নো + ইক",
      "নৌ + ইক",
      "নৈ + ইক"
    ],
    "correctIndex": 2,
    "exams": [
      "পাওয়ার গ্রিড-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ঔ + স্বর = আব্ + স্বর: নৌ + ইক = নাবিক।"
  },
  {
    "id": "sandhi-87",
    "topic": "sandhi",
    "language": "bangla",
    "number": 87,
    "question": "'পরীক্ষা' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "পরি + ইক্ষা",
      "পরী + ইক্ষা",
      "পরি + ঈক্ষা",
      "পরী + ঈক্ষা"
    ],
    "correctIndex": 2,
    "exams": [
      "নির্বাচন কমিশন-২৫",
      "MES-২৫",
      "BB Officer (C) 2016"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "ই + ঈ = ঈ; পরি + ঈক্ষা = পরীক্ষা।"
  },
  {
    "id": "sandhi-88",
    "topic": "sandhi",
    "language": "bangla",
    "number": 88,
    "question": "'অহরহ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "অহঃ + অহ",
      "অহঃ + রহ",
      "অহ + অহ",
      "অহর্ + অহ"
    ],
    "correctIndex": 0,
    "exams": [
      "পর্যটন-২৫",
      "Global Islami (PO) 2022",
      "SBC (AM) 2024"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "বিশেষ বিসর্গসন্ধি: অহঃ + অহ = অহরহ।"
  },
  {
    "id": "sandhi-89",
    "topic": "sandhi",
    "language": "bangla",
    "number": 89,
    "question": "'নিষ্প্রভ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "নিষ্প + ভ",
      "নিঃ + প্রভ",
      "নিষ + প্রভ",
      "নির্ + প্রভ"
    ],
    "correctIndex": 1,
    "exams": [
      "PSC কৃষি-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "নিঃ + প্রভ = নিষ্প্রভ; একইভাবে নিস্তার (নিঃ+তার), নিষ্করুণ (নিঃ+করুণ)।"
  },
  {
    "id": "sandhi-90",
    "topic": "sandhi",
    "language": "bangla",
    "number": 90,
    "question": "'পশ্বাচার' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "পশ্ব + আচার",
      "পশু + আচার",
      "পশু + চার",
      "পশ্ব + চার"
    ],
    "correctIndex": 1,
    "exams": [
      "কেমিক্যাল ইন্ডাস্ট্রিজ-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "উ + আ = বা (ব-ফলা): পশু + আচার = পশ্বাচার।"
  },
  {
    "id": "sandhi-91",
    "topic": "sandhi",
    "language": "bangla",
    "number": 91,
    "question": "'হিমালয়' শব্দের সন্ধিবিচ্ছেদ কোনটি (স্বরসন্ধির উদাহরণ)?",
    "options": [
      "হিম + আলয়",
      "হিমা + লয়",
      "হি + মালয়",
      "হিম + লয়"
    ],
    "correctIndex": 0,
    "exams": [
      "NSI-২৫",
      "১২তম নিবন্ধন-১৫",
      "Combined 9 Banks 2026"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "অ + আ = আ; হিম + আলয় = হিমালয় (স্বরসন্ধি)।"
  },
  {
    "id": "sandhi-92",
    "topic": "sandhi",
    "language": "bangla",
    "number": 92,
    "question": "'ক্ষুধার্ত' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ক্ষুধা + আর্ত",
      "ক্ষুধ + আর্ত",
      "ক্ষুধা + ঋত",
      "ক্ষুধ্ + ঋত"
    ],
    "correctIndex": 2,
    "exams": [
      "আনসার-২৫",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "আ + ঋ = আর; ক্ষুধা + ঋত = ক্ষুধার্ত।"
  },
  {
    "id": "sandhi-93",
    "topic": "sandhi",
    "language": "bangla",
    "number": 93,
    "question": "'সংলাপ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সং + লাপ",
      "সম্ + লাপ",
      "সন্ + লাপ",
      "সম + লাপ"
    ],
    "correctIndex": 1,
    "exams": [
      "আনসার-২৫",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ম্ + ল = ং + ল; সম্ + লাপ = সংলাপ।"
  },
  {
    "id": "sandhi-94",
    "topic": "sandhi",
    "language": "bangla",
    "number": 94,
    "question": "'সন্ধি' শব্দের অর্থ কী?",
    "options": [
      "বিচ্ছেদ",
      "মিলন",
      "সমাস",
      "সংক্ষেপণ"
    ],
    "correctIndex": 1,
    "exams": [
      "MES-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "'সন্ধি' শব্দের অর্থ মিলন বা চুক্তি (বিপরীত শব্দ: বিগ্রহ/বিচ্ছেদ)।"
  },
  {
    "id": "sandhi-95",
    "topic": "sandhi",
    "language": "bangla",
    "number": 95,
    "question": "'দুঃস্থ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "দুঃ + স্থ",
      "দুঃ + থ",
      "দু + স্থ",
      "দুস্ + থ"
    ],
    "correctIndex": 1,
    "exams": [
      "DPDC-২৫"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "দুঃ + থ = দুঃস্থ / দুস্থ।"
  },
  {
    "id": "sandhi-96",
    "topic": "sandhi",
    "language": "bangla",
    "number": 96,
    "question": "'ইত্যাদি' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ইতি + আদি",
      "ইত্য + আদি",
      "ইত + আদি",
      "ইতি + দি"
    ],
    "correctIndex": 0,
    "exams": [
      "নৌবাহিনী-২৫",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ই + আ = যা (য-ফলা): ইতি + আদি = ইত্যাদি, অতি + উক্তি = অত্যুক্তি।"
  },
  {
    "id": "sandhi-97",
    "topic": "sandhi",
    "language": "bangla",
    "number": 97,
    "question": "'বারেক' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "বা + রেক",
      "বার + এক",
      "বারে + ক",
      "বার + ইক"
    ],
    "correctIndex": 1,
    "exams": [
      "নৌবাহিনী-২৫"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "বাংলা সন্ধির নিয়মে বার + এক = বারেক, কত + এক = কতেক।"
  },
  {
    "id": "sandhi-98",
    "topic": "sandhi",
    "language": "bangla",
    "number": 98,
    "question": "'কারাগার' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "কারা + গার",
      "কারা + আগার",
      "কার + আগার",
      "কারঃ + আগার"
    ],
    "correctIndex": 1,
    "exams": [
      "নৌবাহিনী-২৫"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "আ + আ = আ; কারা + আগার = কারাগার।"
  },
  {
    "id": "sandhi-99",
    "topic": "sandhi",
    "language": "bangla",
    "number": 99,
    "question": "'লবণ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ল + অন",
      "লো + অন",
      "লৌ + অন",
      "লব + অন"
    ],
    "correctIndex": 1,
    "exams": [
      "নৌবাহিনী-২৫",
      "বেসামরিক বিমান-২৪",
      "BCS Analysis"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "ও + অ = অব্ + অ: লো + অন = লবণ।"
  },
  {
    "id": "sandhi-100",
    "topic": "sandhi",
    "language": "bangla",
    "number": 100,
    "question": "'প্রত্যূষ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "প্রত্য + ঊষ",
      "প্রতি + উষ",
      "প্রতি + ঊষ",
      "প্রতী + ঊষ"
    ],
    "correctIndex": 2,
    "exams": [
      "স্বাস্থ্য ব্রাহ্মণবাড়িয়া-২৫",
      "সহকারী পল্লী উন্নয়ন-১৩",
      "BB Officer (C) 2016"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "ই + ঊ = যূ: প্রতি + ঊষ = প্রত্যূষ।"
  },
  {
    "id": "sandhi-101",
    "topic": "sandhi",
    "language": "bangla",
    "number": 101,
    "question": "'তিরস্কার' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "তির + কার",
      "তিরঃ + কার",
      "তিরস্ + কার",
      "তিরো + কার"
    ],
    "correctIndex": 1,
    "exams": [
      "প্রাণিসম্পদ-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "বিসর্গ স-এ পরিণত হয়: তিরঃ + কার = তিরস্কার।"
  },
  {
    "id": "sandhi-102",
    "topic": "sandhi",
    "language": "bangla",
    "number": 102,
    "question": "'অপেক্ষা' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "অপ + ইক্ষা",
      "অপে + ক্ষা",
      "অপ + ঈক্ষা",
      "অপি + ঈক্ষা"
    ],
    "correctIndex": 2,
    "exams": [
      "কারা অধিদপ্তর-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "অ + ঈ = এ; অপ + ঈক্ষা = অপেক্ষা।"
  },
  {
    "id": "sandhi-103",
    "topic": "sandhi",
    "language": "bangla",
    "number": 103,
    "question": "'গবেষণা' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "গব + এষণা",
      "গো + এষণা",
      "গৌ + এষণা",
      "গো + অষণা"
    ],
    "correctIndex": 1,
    "exams": [
      "বন অধিদপ্তর-২৫",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ও + এ = অব্ + এ: গো + এষণা = গবেষণা।"
  },
  {
    "id": "sandhi-104",
    "topic": "sandhi",
    "language": "bangla",
    "number": 104,
    "question": "'মৃদঙ্গ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "মৃদ্ + অঙ্গ",
      "মৃৎ + অঙ্গ",
      "মৃত + অঙ্গ",
      "মৃদ + অঙ্গ"
    ],
    "correctIndex": 1,
    "exams": [
      "ভূমি রেকর্ড-২৫"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ৎ + স্বর = দ্ + স্বর: মৃৎ + অঙ্গ = মৃদঙ্গ।"
  },
  {
    "id": "sandhi-105",
    "topic": "sandhi",
    "language": "bangla",
    "number": 105,
    "question": "'ব্যর্থ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ব্য + অর্থ",
      "বি + অর্থ",
      "বী + অর্থ",
      "ব্যঃ + অর্থ"
    ],
    "correctIndex": 1,
    "exams": [
      "MES-২৫",
      "BB Officer (C) 2016"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ই + অ = য: বি + অর্থ = ব্যর্থ।"
  },
  {
    "id": "sandhi-106",
    "topic": "sandhi",
    "language": "bangla",
    "number": 106,
    "question": "'মনোযোগ' কোন সন্ধির উদাহরণ?",
    "options": [
      "স্বরসন্ধি",
      "ব্যঞ্জনসন্ধি",
      "বিসর্গ সন্ধি",
      "নিপাতনে সিদ্ধ"
    ],
    "correctIndex": 2,
    "exams": [
      "সামরিক ভূমি-২৫",
      "বাংলাদেশ রেলওয়ে-০৭",
      "Pubali Bank (SO) 2023"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "মনঃ + যোগ = মনোযোগ (বিসর্গ সন্ধি)।"
  },
  {
    "id": "sandhi-107",
    "topic": "sandhi",
    "language": "bangla",
    "number": 107,
    "question": "'আশাহত' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "আশা + হত",
      "আশা + আহত",
      "আশ + আহত",
      "আশাঃ + হত"
    ],
    "correctIndex": 1,
    "exams": [
      "দিনাজপুর পল্লী বিদ্যুৎ-২৪"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "আ + আ = আ; আশা + আহত = আশাহত।"
  },
  {
    "id": "sandhi-108",
    "topic": "sandhi",
    "language": "bangla",
    "number": 108,
    "question": "'শান্ত' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "শা + ন্ত",
      "শাম্ + ত",
      "শান্ + ত",
      "শম্ + ত"
    ],
    "correctIndex": 1,
    "exams": [
      "কোল পাওয়ার-২৪"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "শাম্ + ত = শান্ত।"
  },
  {
    "id": "sandhi-109",
    "topic": "sandhi",
    "language": "bangla",
    "number": 109,
    "question": "'মীমাংসা' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "মীম + সা",
      "মীমান্ + সা",
      "মীমাং + সা",
      "মীমাম্ + সা"
    ],
    "correctIndex": 1,
    "exams": [
      "নেত্রকোনা পল্লী বিদ্যুৎ-২৪"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "মীমান্ + সা = মীমাংসা।"
  },
  {
    "id": "sandhi-110",
    "topic": "sandhi",
    "language": "bangla",
    "number": 110,
    "question": "'নবোঢ়া' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "নব + উঢ়া",
      "নব + ঊঢ়া",
      "নবো + ঢা",
      "নব + ওঢ়া"
    ],
    "correctIndex": 1,
    "exams": [
      "ডাক অধিদপ্তর-২৪"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "অ + ঊ = ও; নব + ঊঢ়া = নবোঢ়া।"
  },
  {
    "id": "sandhi-111",
    "topic": "sandhi",
    "language": "bangla",
    "number": 111,
    "question": "'মতৈক্য' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "মত + এক্য",
      "মত + ঐক্য",
      "মতো + ঐক্য",
      "মতা + ঐক্য"
    ],
    "correctIndex": 1,
    "exams": [
      "সিনিয়র স্টাফ নার্স-২৪"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "অ + ঐ = ঐ; মত + ঐক্য = মতৈক্য।"
  },
  {
    "id": "sandhi-112",
    "topic": "sandhi",
    "language": "bangla",
    "number": 112,
    "question": "'গঙ্গৌঘ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "গঙ্গা + ওঘ",
      "গঙ্গ + ওঘ",
      "গঙ্গা + ঔঘ",
      "গঙ্গো + ঘ"
    ],
    "correctIndex": 0,
    "exams": [
      "স্থলবন্দর-২৪"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "আ + ও = ঔ; গঙ্গা + ওঘ = গঙ্গৌঘ।"
  },
  {
    "id": "sandhi-113",
    "topic": "sandhi",
    "language": "bangla",
    "number": 113,
    "question": "'অত্যন্ত' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "অতি + অন্ত",
      "অত্য + অন্ত",
      "অতি + আন্ত",
      "অতী + অন্ত"
    ],
    "correctIndex": 0,
    "exams": [
      "কারিগরি শিক্ষা-২৪",
      "8 Banks & 1 FI 2025",
      "BCS Analysis"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "ই + অ = য; অতি + অন্ত = অত্যন্ত।"
  },
  {
    "id": "sandhi-114",
    "topic": "sandhi",
    "language": "bangla",
    "number": 114,
    "question": "'প্রত্যাবর্তন' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "প্রত্য + আবর্তন",
      "প্রতি + আবর্তন",
      "প্রতি + অবর্তন",
      "প্রতী + আবর্তন"
    ],
    "correctIndex": 1,
    "exams": [
      "কর্ণফুলী গ্যাস-২৪"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ই + আ = যা: প্রতি + আবর্তন = প্রত্যাবর্তন।"
  },
  {
    "id": "sandhi-115",
    "topic": "sandhi",
    "language": "bangla",
    "number": 115,
    "question": "'রক্তোষ্ঠ' (রক্ত + ওষ্ঠ) কোন ধরনের সন্ধি?",
    "options": [
      "ব্যঞ্জনসন্ধি",
      "বিসর্গ সন্ধি",
      "নিপাতনে সিদ্ধ স্বরসন্ধি",
      "বাংলা সন্ধি"
    ],
    "correctIndex": 2,
    "exams": [
      "পল্লী বিদ্যুতায়ন-২৪"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "স্বাভাবিক নিয়মে রক্ত + ওষ্ঠ = রক্তৌষ্ঠ হওয়ার কথা, কিন্তু ব্যতিক্রমীভাবে রক্তোষ্ঠ হয়েছে—তাই এটি নিপাতনে সিদ্ধ স্বরসন্ধি।"
  },
  {
    "id": "sandhi-116",
    "topic": "sandhi",
    "language": "bangla",
    "number": 116,
    "question": "'মনোহর' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "মন + হর",
      "মনো + হর",
      "মনঃ + হর",
      "মনস্ + হর"
    ],
    "correctIndex": 2,
    "exams": [
      "প্রাথমিক শিক্ষক ৩য় ধাপ-২৪",
      "৩৮তম বিসিএস (ব্যাখ্যা)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "অঃ + হ = ও-কার: মনঃ + হর = মনোহর।"
  },
  {
    "id": "sandhi-117",
    "topic": "sandhi",
    "language": "bangla",
    "number": 117,
    "question": "'প্রত্যেক' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "প্রত্য + এক",
      "প্রতি + এক",
      "প্রতি + অক",
      "প্রতী + এক"
    ],
    "correctIndex": 1,
    "exams": [
      "বেসামরিক বিমান-২৪",
      "Combined 8 Banks (OG) 2026"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "ই + এ = যে: প্রতি + এক = প্রত্যেক।"
  },
  {
    "id": "sandhi-118",
    "topic": "sandhi",
    "language": "bangla",
    "number": 118,
    "question": "'সতীশ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সতি + ইশ",
      "সতী + ইশ",
      "সতী + ঈশ",
      "সতি + ঈশ"
    ],
    "correctIndex": 2,
    "exams": [
      "১৮তম নিবন্ধন স্কুল ২-২৪",
      "MES-২৫"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "ঈ + ঈ = ঈ; সতী + ঈশ = সতীশ।"
  },
  {
    "id": "sandhi-119",
    "topic": "sandhi",
    "language": "bangla",
    "number": 119,
    "question": "'চলচ্চিত্র' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "চল + চিত্র",
      "চলৎ + চিত্র",
      "চলচ্ + চিত্র",
      "চলদ্ + চিত্র"
    ],
    "correctIndex": 1,
    "exams": [
      "১৮তম নিবন্ধন স্কুল-২৪",
      "খাদ্য-১২",
      "Combined 8 Banks 2023"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "ৎ + চ = চ্চ; চলৎ + চিত্র = চলচ্চিত্র।"
  },
  {
    "id": "sandhi-120",
    "topic": "sandhi",
    "language": "bangla",
    "number": 120,
    "question": "'স্বাগত' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "স্ব + আগত",
      "সু + আগত",
      "স + আগত",
      "স্বা + গত"
    ],
    "correctIndex": 1,
    "exams": [
      "পররাষ্ট্র-২৪",
      "PSC-২৫",
      "BCS Analysis"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "উ + আ = বা (ব-ফলা): সু + আগত = স্বাগত।"
  },
  {
    "id": "sandhi-121",
    "topic": "sandhi",
    "language": "bangla",
    "number": 121,
    "question": "'স্বার্থ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "স্ব + অর্থ",
      "সু + অর্থ",
      "স্বা + অর্থ",
      "স্ব + আর্থ"
    ],
    "correctIndex": 0,
    "exams": [
      "বেসামরিক বিমান-২৪"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "অ + অ = আ; স্ব + অর্থ = স্বার্থ।"
  },
  {
    "id": "sandhi-122",
    "topic": "sandhi",
    "language": "bangla",
    "number": 122,
    "question": "'উত্তমর্ণ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "উত্তম + ঋণ",
      "উত্তম + অর্ণ",
      "উৎ + তমর্ণ",
      "উত্তমঃ + ঋণ"
    ],
    "correctIndex": 0,
    "exams": [
      "বেসামরিক বিমান-২৪"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "অ + ঋ = অর; উত্তম + ঋণ = উত্তমর্ণ।"
  },
  {
    "id": "sandhi-123",
    "topic": "sandhi",
    "language": "bangla",
    "number": 123,
    "question": "'বধূৎসব' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "বধু + উৎসব",
      "বধূ + উৎসব",
      "বধূ + ঊৎসব",
      "বধ + উৎসব"
    ],
    "correctIndex": 1,
    "exams": [
      "DPDC-২৪"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ঊ + উ = ঊ; বধূ + উৎসব = বধূৎসব।"
  },
  {
    "id": "sandhi-124",
    "topic": "sandhi",
    "language": "bangla",
    "number": 124,
    "question": "'ক্ষুৎপিপাসা' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ক্ষুৎ + পিপাসা",
      "ক্ষুধা + পিপাসা",
      "ক্ষুধ্ + পিপাসা",
      "ক্ষুদ্ + পিপাসা"
    ],
    "correctIndex": 2,
    "exams": [
      "রেলওয়ে-২৪",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ব্যতিক্রম ব্যঞ্জনসন্ধি: ক্ষুধ্ + পিপাসা = ক্ষুৎপিপাসা।"
  },
  {
    "id": "sandhi-125",
    "topic": "sandhi",
    "language": "bangla",
    "number": 125,
    "question": "'নায়ক' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "না + অক",
      "নৈ + অক",
      "নে + অক",
      "নৌ + অক"
    ],
    "correctIndex": 1,
    "exams": [
      "বেসামরিক বিমান-২৪",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ঐ + স্বর = আয়্ + স্বর: নৈ + অক = নায়ক।"
  },
  {
    "id": "sandhi-126",
    "topic": "sandhi",
    "language": "bangla",
    "number": 126,
    "question": "'অতীব' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "অতি + ইব",
      "অতি + ঈব",
      "অতী + ইব",
      "অত + ইব"
    ],
    "correctIndex": 0,
    "exams": [
      "বেসামরিক বিমান-২৪"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ই + ই = ঈ; অতি + ইব = অতীব।"
  },
  {
    "id": "sandhi-127",
    "topic": "sandhi",
    "language": "bangla",
    "number": 127,
    "question": "'সার্বভৌম' শব্দের প্রকৃতি-প্রত্যয় কোনটি?",
    "options": [
      "সর্ব + ভৌম",
      "সর্বভূমি + ষ্ণ",
      "সার্ব + ভৌম",
      "সর্বভূম + ই"
    ],
    "correctIndex": 1,
    "exams": [
      "অর্থনৈতিক অঞ্চল-২৪"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "সর্বভূমি + ষ্ণ = সার্বভৌম (এটি সন্ধি নয়, তদ্ধিত প্রত্যয়জাত শব্দ)।"
  },
  {
    "id": "sandhi-128",
    "topic": "sandhi",
    "language": "bangla",
    "number": 128,
    "question": "'কুজ্ঝটিকা' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "কু + ঝটিকা",
      "কুৎ + ঝটিকা",
      "কুজ্ + ঝটিকা",
      "কুদ্ + ঝটিকা"
    ],
    "correctIndex": 1,
    "exams": [
      "NESCO-২৪"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ৎ + ঝ = জ্ঝ; কুৎ + ঝটিকা = কুজ্ঝটিকা।"
  },
  {
    "id": "sandhi-129",
    "topic": "sandhi",
    "language": "bangla",
    "number": 129,
    "question": "'দুষ্প্রাচ্য' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "দুঃ + প্রাচ্য",
      "দুষ্ + প্রাচ্য",
      "দু + প্রাচ্য",
      "দুঃ + অপ্রাচ্য"
    ],
    "correctIndex": 0,
    "exams": [
      "জাতীয় গৃহায়ন-২৩"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "দুঃ + প্রাচ্য = দুষ্প্রাচ্য।"
  },
  {
    "id": "sandhi-130",
    "topic": "sandhi",
    "language": "bangla",
    "number": 130,
    "question": "'দিগ্বিজয়' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "দিগ্ + বিজয়",
      "দিক্ + বিজয়",
      "দিগ + বিজয়",
      "দিক + ইজয়"
    ],
    "correctIndex": 1,
    "exams": [
      "জাতীয় গৃহায়ন-২৩"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ক্ + ব = গ্ + ব: দিক্ + বিজয় = দিগ্বিজয়।"
  },
  {
    "id": "sandhi-131",
    "topic": "sandhi",
    "language": "bangla",
    "number": 131,
    "question": "'নীরোগ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "নী + রোগ",
      "নি + রোগ",
      "নিঃ + রোগ",
      "নীর + ওগ"
    ],
    "correctIndex": 2,
    "exams": [
      "প্রত্নতত্ত্ব-২৩",
      "নির্বাচন কমিশন-২৫"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "নিঃ + রোগ = নীরোগ (ঃ লোপ পেয়ে হ্রস্ব ই দীর্ঘ ঈ হয়েছে)।"
  },
  {
    "id": "sandhi-132",
    "topic": "sandhi",
    "language": "bangla",
    "number": 132,
    "question": "'অত্যধিক' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "অত্য + অধিক",
      "অতি + অধিক",
      "অতী + অধিক",
      "অত + অধিক"
    ],
    "correctIndex": 1,
    "exams": [
      "বেসামরিক বিমান-২৩"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ই + অ = য; অতি + অধিক = অত্যধিক।"
  },
  {
    "id": "sandhi-133",
    "topic": "sandhi",
    "language": "bangla",
    "number": 133,
    "question": "'পুরাধ্যক্ষ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "পুরঃ + অধ্যক্ষ",
      "পুরা + অধ্যক্ষ",
      "পুর + অধ্যক্ষ",
      "পুরো + অধ্যক্ষ"
    ],
    "correctIndex": 2,
    "exams": [
      "কোল পাওয়ার-২৩",
      "Eminent p.117"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "অ + অ = আ; পুর + অধ্যক্ষ = পুরাধ্যক্ষ।"
  },
  {
    "id": "sandhi-134",
    "topic": "sandhi",
    "language": "bangla",
    "number": 134,
    "question": "'গোষ্পদ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "গৌ + পদ",
      "গোঃ + পদ",
      "গো + পদ",
      "গোষ্ + পদ"
    ],
    "correctIndex": 2,
    "exams": [
      "বেপজা-২৩",
      "DPDC-২৫",
      "4 Banks & 1 FI 2018"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "নিপাতনে সিদ্ধ ব্যঞ্জনসন্ধি: গো + পদ = গোষ্পদ।"
  },
  {
    "id": "sandhi-135",
    "topic": "sandhi",
    "language": "bangla",
    "number": 135,
    "question": "'মহৌষধি' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "মহ + ঔষধি",
      "মহা + ওষধি",
      "মহা + ঔষধি",
      "মহো + ষধি"
    ],
    "correctIndex": 2,
    "exams": [
      "সামরিক ভূমি-২৩",
      "NSI-১৯"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "আ + ঔ = ঔ; মহা + ঔষধি = মহৌষধি।"
  },
  {
    "id": "sandhi-136",
    "topic": "sandhi",
    "language": "bangla",
    "number": 136,
    "question": "নিচের কোনটি 'আ + ঈ = এ' সূত্রের ব্যতিক্রম (অ + ঈ = এ)?",
    "options": [
      "মহেশ",
      "রমেশ",
      "ঢাকেশ্বরী",
      "গণেশ"
    ],
    "correctIndex": 3,
    "exams": [
      "সামরিক ভূমি-২৩"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "গণ + ঈশ = গণেশ (অ+ঈ = এ); বাকি তিনটি (মহেশ, রমেশ, ঢাকেশ্বরী) আ+ঈ = এ।"
  },
  {
    "id": "sandhi-137",
    "topic": "sandhi",
    "language": "bangla",
    "number": 137,
    "question": "'নাস্ত্যর্থক' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "না + অর্থক",
      "না + অস্তি + অর্থক",
      "নাস্তি + অর্থক",
      "ন + অস্তি + অর্থক"
    ],
    "correctIndex": 1,
    "exams": [
      "সিকিউরিটি প্রিন্টিং-২৩"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "না + অস্তি + অর্থক = নাস্ত্যর্থক।"
  },
  {
    "id": "sandhi-138",
    "topic": "sandhi",
    "language": "bangla",
    "number": 138,
    "question": "'দেবালয়' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "দেবা + লয়",
      "দেব + আলয়",
      "দে + বালয়",
      "দেবঃ + আলয়"
    ],
    "correctIndex": 1,
    "exams": [
      "বিমান বাংলাদেশ-২৩"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "অ + আ = আ; দেব + আলয় = দেবালয়।"
  },
  {
    "id": "sandhi-139",
    "topic": "sandhi",
    "language": "bangla",
    "number": 139,
    "question": "কোন শব্দে বিসর্গ 'ও'-কার হয়ে গেছে?",
    "options": [
      "তিরোধান (তিরঃ+ধান)",
      "দুরবস্থা (দুঃ+অবস্থা)",
      "নীরস (নিঃ+রস)",
      "পুরস্কার (পুরঃ+কার)"
    ],
    "correctIndex": 0,
    "exams": [
      "বাণিজ্য-২৩",
      "৩৮তম বিসিএস (ব্যাখ্যা)"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "তিরঃ + ধান = তিরোধান (বিসর্গ ও-কার হয়েছে)।"
  },
  {
    "id": "sandhi-140",
    "topic": "sandhi",
    "language": "bangla",
    "number": 140,
    "question": "সম্ + তান = ?",
    "options": [
      "সম্তান",
      "সন্তান",
      "সন্তন",
      "সংতান"
    ],
    "correctIndex": 1,
    "exams": [
      "MRA-২৩"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ম্ + ত = ন্ত; সম্ + তান = সন্তান, নিঃ + সন্তান = নিঃসন্তান।"
  },
  {
    "id": "sandhi-141",
    "topic": "sandhi",
    "language": "bangla",
    "number": 141,
    "question": "'উত্থাপন' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "উৎ + থাপন",
      "উৎ + স্থাপন",
      "উদ্ + স্থাপন",
      "উত + স্থাপন"
    ],
    "correctIndex": 1,
    "exams": [
      "মোংলা বন্দর-২৩"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "বিশেষ নিয়মে সাধিত ব্যঞ্জনসন্ধি: উৎ + স্থাপন = উত্থাপন, উৎ + স্থান = উত্থান।"
  },
  {
    "id": "sandhi-142",
    "topic": "sandhi",
    "language": "bangla",
    "number": 142,
    "question": "'রাজ্ঞী' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "রা + জ্ঞী",
      "রাজ + নী",
      "রাজ্ + নী",
      "রাজা + নী"
    ],
    "correctIndex": 2,
    "exams": [
      "বন অধিদপ্তর-২৩",
      "CGDF-১৯"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "জ্ + ন = জ্ঞ; রাজ্ + নী = রাজ্ঞী।"
  },
  {
    "id": "sandhi-143",
    "topic": "sandhi",
    "language": "bangla",
    "number": 143,
    "question": "'পূর্ণেন্দু' (পূর্ণ + ইন্দু) কোন সন্ধির অন্তর্গত?",
    "options": [
      "ব্যঞ্জনসন্ধি",
      "বিসর্গ সন্ধি",
      "স্বরসন্ধি",
      "নিপাতনে সিদ্ধ"
    ],
    "correctIndex": 2,
    "exams": [
      "বন অধিদপ্তর-২৩"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "পূর্ণ + ইন্দু = পূর্ণেন্দু (অ + ই = এ, স্বরসন্ধি)।"
  },
  {
    "id": "sandhi-144",
    "topic": "sandhi",
    "language": "bangla",
    "number": 144,
    "question": "'জমানো' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "জম + আনো",
      "জমা + আনো",
      "জমা + নো",
      "জম + নো"
    ],
    "correctIndex": 1,
    "exams": [
      "বেসামরিক বিমান-২৩"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "জমা + আনো = জমানো।"
  },
  {
    "id": "sandhi-145",
    "topic": "sandhi",
    "language": "bangla",
    "number": 145,
    "question": "'দুরূহ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "দুর + ঊহ",
      "দুঃ + উহ",
      "দুঃ + ঊহ",
      "দুর্ + উহ"
    ],
    "correctIndex": 2,
    "exams": [
      "LGED-২৩",
      "শিক্ষা প্রকৌশল-২৫ (ব্যাখ্যা)"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "দুঃ + ঊহ = দুরূহ।"
  },
  {
    "id": "sandhi-146",
    "topic": "sandhi",
    "language": "bangla",
    "number": 146,
    "question": "'দুশ্চরিত্র' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "দুঃ + চরিত্র",
      "দুস্ + চরিত্র",
      "দুশ্ + চরিত্র",
      "দু + চরিত্র"
    ],
    "correctIndex": 0,
    "exams": [
      "স্বাস্থ্য প্রকৌশল-২৩",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "দুঃ + চরিত্র = দুশ্চরিত্র।"
  },
  {
    "id": "sandhi-147",
    "topic": "sandhi",
    "language": "bangla",
    "number": 147,
    "question": "'উচ্ছেদ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "উৎ + চ্ছেদ",
      "উৎ + ছেদ",
      "উদ্ + ছেদ",
      "উত + ছেদ"
    ],
    "correctIndex": 1,
    "exams": [
      "BSCIC-২৩",
      "BEZA-১৮",
      "২৭তম বিসিএস"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "ৎ + ছ = চ্ছ; উৎ + ছেদ = উচ্ছেদ।"
  },
  {
    "id": "sandhi-148",
    "topic": "sandhi",
    "language": "bangla",
    "number": 148,
    "question": "'অজন্তা' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "অজ + অন্তা",
      "অচ্ + অন্তা",
      "অৎ + অন্তা",
      "অজ্ + অন্তা"
    ],
    "correctIndex": 1,
    "exams": [
      "BSCIC-২৩"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "চ্ + স্বর = জ্ + স্বর: অচ্ + অন্তা = অজন্তা।"
  },
  {
    "id": "sandhi-149",
    "topic": "sandhi",
    "language": "bangla",
    "number": 149,
    "question": "বিসর্গ সন্ধিঘটিত শুদ্ধ শব্দ কোনটি?",
    "options": [
      "দুরন্ত",
      "নীরবতা",
      "আশাতীত",
      "সজ্জন"
    ],
    "correctIndex": 0,
    "exams": [
      "কারিগরি শিক্ষা-২৩"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "দুরন্ত (দুঃ + অন্ত) বিসর্গ সন্ধিঘটিত শুদ্ধ শব্দ।"
  },
  {
    "id": "sandhi-150",
    "topic": "sandhi",
    "language": "bangla",
    "number": 150,
    "question": "'মনস্তাপ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "মন + তাপ",
      "মনস্ + তাপ",
      "মনঃ + তাপ",
      "মনো + তাপ"
    ],
    "correctIndex": 2,
    "exams": [
      "বন অধিদপ্তর-২৩",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ঃ + ত = স্ত; মনঃ + তাপ = মনস্তাপ।"
  },
  {
    "id": "sandhi-151",
    "topic": "sandhi",
    "language": "bangla",
    "number": 151,
    "question": "'সন্ধি' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সন্ + ধি",
      "সম্ + ধি",
      "সং + ধি",
      "সম + ধি"
    ],
    "correctIndex": 1,
    "exams": [
      "স্বাস্থ্য অধিদপ্তর-২৩"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ম্ + ধ = ন্ধ; সম্ + ধি = সন্ধি।"
  },
  {
    "id": "sandhi-152",
    "topic": "sandhi",
    "language": "bangla",
    "number": 152,
    "question": "'পতঞ্জলি' (নিপাতনে সিদ্ধ) শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "পত + অঞ্জলি",
      "পতৎ + অঞ্জলি",
      "পতন্ + জলি",
      "পতদ্ + অঞ্জলি"
    ],
    "correctIndex": 1,
    "exams": [
      "নির্বাচন কমিশন-২৩",
      "গ্রামীণ ব্যাংক-২৩",
      "BKB (SO) 2017"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "নিপাতনে সিদ্ধ ব্যঞ্জনসন্ধি: পতৎ + অঞ্জলি = পতঞ্জলি।"
  },
  {
    "id": "sandhi-153",
    "topic": "sandhi",
    "language": "bangla",
    "number": 153,
    "question": "'চার্বাক' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "চার্ + বাক",
      "চারু + বাক",
      "চার + বাক",
      "চারূ + বাক"
    ],
    "correctIndex": 1,
    "exams": [
      "সামরিক ভূমি-২৩"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "চারু + বাক = চার্বাক।"
  },
  {
    "id": "sandhi-154",
    "topic": "sandhi",
    "language": "bangla",
    "number": 154,
    "question": "'সতীন্দ্র' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সতি + ইন্দ্র",
      "সতী + ইন্দ্র",
      "সতী + ঈন্দ্র",
      "সত + ইন্দ্র"
    ],
    "correctIndex": 1,
    "exams": [
      "ক্ষুদ্র কৃষক-২৩",
      "MES-২৫"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ঈ + ই = ঈ; সতী + ইন্দ্র = সতীন্দ্র।"
  },
  {
    "id": "sandhi-155",
    "topic": "sandhi",
    "language": "bangla",
    "number": 155,
    "question": "'অভীষ্ট' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "অভি + ইষ্ট",
      "অভী + ইষ্ট",
      "অভি + ঈষ্ট",
      "অভ + ইষ্ট"
    ],
    "correctIndex": 0,
    "exams": [
      "প্রাণিসম্পদ-২৩"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ই + ই = ঈ; অভি + ইষ্ট = অভীষ্ট।"
  },
  {
    "id": "sandhi-156",
    "topic": "sandhi",
    "language": "bangla",
    "number": 156,
    "question": "'দুর্লভ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "দুর + লভ",
      "দুর্ + লভ",
      "দুঃ + লভ",
      "দুঃ + অলভ"
    ],
    "correctIndex": 2,
    "exams": [
      "মাউশি-২৩"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "দুঃ + লভ = দুর্লভ।"
  },
  {
    "id": "sandhi-157",
    "topic": "sandhi",
    "language": "bangla",
    "number": 157,
    "question": "'উন্নীত' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "উৎ + নীত",
      "উন্ + নীত",
      "উদ্ + নীত",
      "উত + নীত"
    ],
    "correctIndex": 0,
    "exams": [
      "মন্ত্রিপরিষদ-২৩",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ৎ + ন = ন্ন; উৎ + নীত = উন্নীত।"
  },
  {
    "id": "sandhi-158",
    "topic": "sandhi",
    "language": "bangla",
    "number": 158,
    "question": "'আশাতীত' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "আশা + তীত",
      "আশা + অতীত",
      "আশ + অতীত",
      "আশাঃ + তীত"
    ],
    "correctIndex": 1,
    "exams": [
      "ডাক বিভাগ-২৩",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "আ + অ = আ; আশা + অতীত = আশাতীত।"
  },
  {
    "id": "sandhi-159",
    "topic": "sandhi",
    "language": "bangla",
    "number": 159,
    "question": "'সদ্ভাব' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সদ্ + ভাব",
      "সৎ + ভাব",
      "সত + ভাব",
      "সদা + ভাব"
    ],
    "correctIndex": 1,
    "exams": [
      "সমবায়-২৩"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "ৎ + ভ = দ্ভ; সৎ + ভাব = সদ্ভাব।"
  },
  {
    "id": "sandhi-160",
    "topic": "sandhi",
    "language": "bangla",
    "number": 160,
    "question": "খাঁটি বাংলায় কোন সন্ধি নেই?",
    "options": [
      "স্বরসন্ধি",
      "ব্যঞ্জনসন্ধি",
      "বিসর্গ সন্ধি",
      "তৎসম সন্ধি"
    ],
    "correctIndex": 2,
    "exams": [
      "পরিবার পরিকল্পনা-২৩",
      "পায়রা বন্দর-১৯"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "খাঁটি বাংলা সন্ধি দুই প্রকার—স্বরসন্ধি ও ব্যঞ্জনসন্ধি; বাংলায় বিসর্গ সন্ধি নেই।"
  },
  {
    "id": "sandhi-161",
    "topic": "sandhi",
    "language": "bangla",
    "number": 161,
    "question": "'তন্ময়' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "তন্ + ময়",
      "তৎ + ময়",
      "তদ + ময়",
      "তম্ + ময়"
    ],
    "correctIndex": 1,
    "exams": [
      "পরিবার পরিকল্পনা-২৩"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ৎ + ম = ন্ম; তৎ + ময় = তন্ময়।"
  },
  {
    "id": "sandhi-162",
    "topic": "sandhi",
    "language": "bangla",
    "number": 162,
    "question": "বিসর্গ সন্ধির ব্যতিক্রম কোনটি?",
    "options": [
      "অন্তঃ + করণ = অন্তঃকরণ",
      "দুঃ + চরিত্র = দুশ্চরিত্র",
      "নিঃ + চয় = নিশ্চয়",
      "মনঃ + রম = মনোরম"
    ],
    "correctIndex": 0,
    "exams": [
      "পরিবার পরিকল্পনা-২৩"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "অন্তঃ + করণ = অন্তঃকরণ (এখানে বিসর্গ অবিকৃত থাকে)।"
  },
  {
    "id": "sandhi-163",
    "topic": "sandhi",
    "language": "bangla",
    "number": 163,
    "question": "'মুক্ত' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "মুক্ + ত",
      "মুচ্ + ত",
      "মুচ + ত",
      "মুক + ত"
    ],
    "correctIndex": 1,
    "exams": [
      "PSC জুনিয়র ইন্সট্রাক্টর-২৩"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "মুচ্ + ত = মুক্ত (চ্ স্থানে ক্)।"
  },
  {
    "id": "sandhi-164",
    "topic": "sandhi",
    "language": "bangla",
    "number": 164,
    "question": "'ছেলেমি' (বাংলা স্বরসন্ধি) শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ছেলে + মি",
      "ছেলে + আমি",
      "ছেল + আমি",
      "ছেলে + এমি"
    ],
    "correctIndex": 1,
    "exams": [
      "বিমান বাংলাদেশ-২৩",
      "Global Islami Bank 2022"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "বাংলা স্বরসন্ধি: ছেলে + আমি = ছেলেমি।"
  },
  {
    "id": "sandhi-165",
    "topic": "sandhi",
    "language": "bangla",
    "number": 165,
    "question": "'প্রচ্ছদ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "প্র + চ্ছদ",
      "প্র + ছদ",
      "প্রঃ + ছদ",
      "প্রৎ + ছদ"
    ],
    "correctIndex": 1,
    "exams": [
      "PSC জুনিয়র ইন্সট্রাক্টর-২৩"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "স্বর + ছ = চ্ছ; প্র + ছদ = প্রচ্ছদ।"
  },
  {
    "id": "sandhi-166",
    "topic": "sandhi",
    "language": "bangla",
    "number": 166,
    "question": "'চতুষ্পদ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "চতু + পদ",
      "চতুঃ + পদ",
      "চতুষ্ + পদ",
      "চতুর + পদ"
    ],
    "correctIndex": 1,
    "exams": [
      "১৭তম নিবন্ধন কলেজ-২২",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "চতুঃ + পদ = চতুষ্পদ।"
  },
  {
    "id": "sandhi-167",
    "topic": "sandhi",
    "language": "bangla",
    "number": 167,
    "question": "'ঢাকেশ্বরী' (ঢাকা + ঈশ্বরী) কোন নিয়মে সাধিত?",
    "options": [
      "অ + ই = এ",
      "আ + ই = এ",
      "আ + ঈ = এ",
      "অ + ঈ = এ"
    ],
    "correctIndex": 2,
    "exams": [
      "১৭তম নিবন্ধন কলেজ-২২",
      "সামরিক ভূমি-২৩"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ঢাকা (আ) + ঈশ্বরী (ঈ) = ঢাকেশ্বরী (এ)।"
  },
  {
    "id": "sandhi-168",
    "topic": "sandhi",
    "language": "bangla",
    "number": 168,
    "question": "চ ও জ-এর পরে নাসিক্য ধ্বনি কী হয়?",
    "options": [
      "দন্ত্য",
      "মূর্ধন্য",
      "তালব্য",
      "ওষ্ঠ্য"
    ],
    "correctIndex": 2,
    "exams": [
      "১৭তম নিবন্ধন স্কুল-২২"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "চ ও জ-এর পরে নাসিক্য ধ্বনি তালব্য (ঞ) হয়: যাচ্ + না = যাচ্ঞা, যজ্ + ন = যজ্ঞ।"
  },
  {
    "id": "sandhi-169",
    "topic": "sandhi",
    "language": "bangla",
    "number": 169,
    "question": "'মোড়ক' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "মোড় + অক",
      "মুড়্ + অক",
      "মুড় + ক",
      "মোড় + ক"
    ],
    "correctIndex": 1,
    "exams": [
      "BRDB-২২",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 1,
    "explanation": "মুড়্ + অক = মোড়ক।"
  },
  {
    "id": "sandhi-170",
    "topic": "sandhi",
    "language": "bangla",
    "number": 170,
    "question": "নিপাতনে সিদ্ধ স্বরসন্ধি কোনটি?",
    "options": [
      "কুলটা",
      "নীরব",
      "সংস্কার",
      "দিগন্ত"
    ],
    "correctIndex": 0,
    "exams": [
      "CGA-২২",
      "9 Banks & 2 FI 2025",
      "SBC 2024"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "কুল + অটা = কুলটা নিপাতনে সিদ্ধ স্বরসন্ধি।"
  },
  {
    "id": "sandhi-171",
    "topic": "sandhi",
    "language": "bangla",
    "number": 171,
    "question": "'ঘ্রাণ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ঘ্রা + ন",
      "ঘ্রা + অন",
      "ঘ্র + আন",
      "ঘ্রাণ + অ"
    ],
    "correctIndex": 1,
    "exams": [
      "CGA-২২"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "ঘ্রা + অন = ঘ্রাণ।"
  },
  {
    "id": "sandhi-172",
    "topic": "sandhi",
    "language": "bangla",
    "number": 172,
    "question": "'যথার্থ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "যথা + অর্থ",
      "যথ + অর্থ",
      "যথা + আর্থ",
      "যথ + আর্থ"
    ],
    "correctIndex": 0,
    "exams": [
      "খাদ্য-২২",
      "Eminent p.117"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "আ + অ = আ; যথা + অর্থ = যথার্থ।"
  },
  {
    "id": "sandhi-173",
    "topic": "sandhi",
    "language": "bangla",
    "number": 173,
    "question": "নিপাতনে সিদ্ধ সন্ধির প্রয়োগ কোন শব্দে রয়েছে?",
    "options": [
      "স্বৈরিণী",
      "দিগ্বিজয়",
      "সন্ধি",
      "বিদ্যালয়"
    ],
    "correctIndex": 0,
    "exams": [
      "CGDF-২২"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "স্ব + ইরিণী/ঈরনী = স্বৈরিণী নিপাতনে সিদ্ধ স্বরসন্ধি।"
  },
  {
    "id": "sandhi-174",
    "topic": "sandhi",
    "language": "bangla",
    "number": 174,
    "question": "'অক্ষৌহিণী' (নিপাতনে সিদ্ধ) শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "অক্ষ + উহিনী",
      "অক্ষ + ঊহিনী",
      "অক্ষৌ + হিণী",
      "অক্ষ + ওহিনী"
    ],
    "correctIndex": 1,
    "exams": [
      "মাউশি-২১"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "নিপাতনে সিদ্ধ স্বরসন্ধি: অক্ষ + ঊহিনী = অক্ষৌহিণী।"
  },
  {
    "id": "sandhi-175",
    "topic": "sandhi",
    "language": "bangla",
    "number": 175,
    "question": "'নিষ্ঠুর' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "নিঃ + ঠুর",
      "নিষ্ + ঠুর",
      "নিঃ + স্থুর",
      "নি + ঠুর"
    ],
    "correctIndex": 0,
    "exams": [
      "বেসামরিক বিমান-২১"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "নিঃ + ঠুর = নিষ্ঠুর।"
  },
  {
    "id": "sandhi-176",
    "topic": "sandhi",
    "language": "bangla",
    "number": 176,
    "question": "'সংখ্যা' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সং + খ্যা",
      "সম্ + খ্যা",
      "সন্ + খ্যা",
      "সম + খ্যা"
    ],
    "correctIndex": 1,
    "exams": [
      "BNCC-২১"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ম্ + খ = ং + খ; সম্ + খ্যা = সংখ্যা।"
  },
  {
    "id": "sandhi-177",
    "topic": "sandhi",
    "language": "bangla",
    "number": 177,
    "question": "'মনঃকষ্ট' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "মন + কষ্ট",
      "মনঃ + কষ্ট",
      "মনো + কষ্ট",
      "মনস্ + কষ্ট"
    ],
    "correctIndex": 1,
    "exams": [
      "NSI-২১",
      "সহকারী থানা শিক্ষা অফিসার-০৬",
      "BCS Analysis"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "বিসর্গ লোপ না পেয়ে মনঃ + কষ্ট = মনঃকষ্ট হয়।"
  },
  {
    "id": "sandhi-178",
    "topic": "sandhi",
    "language": "bangla",
    "number": 178,
    "question": "'উদ্যম' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "উদ্ + যম",
      "উৎ + যম",
      "উদ + যম",
      "উত + যম"
    ],
    "correctIndex": 1,
    "exams": [
      "মাউশি-২১"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ৎ + য = দ্য; উৎ + যম = উদ্যম।"
  },
  {
    "id": "sandhi-179",
    "topic": "sandhi",
    "language": "bangla",
    "number": 179,
    "question": "'ইত্যাকার' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ইতি + আকার",
      "ইত্য + আকার",
      "ইত + আকার",
      "ইতি + কার"
    ],
    "correctIndex": 0,
    "exams": [
      "দুদক-২০"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ই + আ = যা: ইতি + আকার = ইত্যাকার।"
  },
  {
    "id": "sandhi-180",
    "topic": "sandhi",
    "language": "bangla",
    "number": 180,
    "question": "নিচের কোন সন্ধি-বিচ্ছেদটি সঠিক নয়?",
    "options": [
      "নে + অন = নয়ন",
      "রাজ্ + নী = রাজ্ঞী",
      "তদ্ + রূপ = অদ্রূপ",
      "তদ্ + কাল = তৎকাল"
    ],
    "correctIndex": 2,
    "exams": [
      "CGDF-১৯"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "সঠিক রূপ হলো তৎ + রূপ = তদ্রূপ ('তদ্+রূপ=অদ্রূপ' ভুল)।"
  },
  {
    "id": "sandhi-181",
    "topic": "sandhi",
    "language": "bangla",
    "number": 181,
    "question": "'নিরাকার' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "নিরা + কার",
      "নিঃ + আকার",
      "নির্ + আকার",
      "নির + আকার"
    ],
    "correctIndex": 1,
    "exams": [
      "দুর্যোগ ব্যবস্থাপনা-১৯"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "নিঃ + আকার = নিরাকার।"
  },
  {
    "id": "sandhi-182",
    "topic": "sandhi",
    "language": "bangla",
    "number": 182,
    "question": "'অন্যান্য' (অন্য + অন্য) কোন ধরনের সন্ধি?",
    "options": [
      "ব্যঞ্জনসন্ধি",
      "বিসর্গ সন্ধি",
      "নিপাতনে সিদ্ধ স্বরসন্ধি",
      "বাংলা সন্ধি"
    ],
    "correctIndex": 2,
    "exams": [
      "শিল্প মন্ত্রণালয়-১৯",
      "NSI-২৫",
      "Grameen Bank 2023"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "অন্য + অন্য = অন্যান্য নিপাতনে সিদ্ধ স্বরসন্ধি।"
  },
  {
    "id": "sandhi-183",
    "topic": "sandhi",
    "language": "bangla",
    "number": 183,
    "question": "'ভাস্কর' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ভাস্ + কর",
      "ভাঃ + কর",
      "ভা + কর",
      "ভাস + কর"
    ],
    "correctIndex": 1,
    "exams": [
      "১৫তম নিবন্ধন-১৯",
      "পর্যটন-২৫"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "বিশেষ বিসর্গসন্ধি: ভাঃ + কর = ভাস্কর।"
  },
  {
    "id": "sandhi-184",
    "topic": "sandhi",
    "language": "bangla",
    "number": 184,
    "question": "'উজ্জ্বল' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "উজ্ + জ্বল",
      "উৎ + জ্বল",
      "উদ্ + জ্বল",
      "উত + জ্বল"
    ],
    "correctIndex": 1,
    "exams": [
      "স্বাস্থ্য মন্ত্রণালয়-১৯",
      "৪৯তম বিসিএস (ব্যাখ্যা)"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ৎ + জ = জ্জ; উৎ + জ্বল = উজ্জ্বল।"
  },
  {
    "id": "sandhi-185",
    "topic": "sandhi",
    "language": "bangla",
    "number": 185,
    "question": "'সুধীন্দ্র' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সুধি + ইন্দ্র",
      "সুধী + ইন্দ্র",
      "সুধী + ঈন্দ্র",
      "সুধ + ইন্দ্র"
    ],
    "correctIndex": 1,
    "exams": [
      "মাদকদ্রব্য-১৮"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ঈ + ই = ঈ; সুধী + ইন্দ্র = সুধীন্দ্র।"
  },
  {
    "id": "sandhi-186",
    "topic": "sandhi",
    "language": "bangla",
    "number": 186,
    "question": "'জলৌকা' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "জল + ওকা",
      "জল + ঔকা",
      "জলো + কা",
      "জলা + ওকা"
    ],
    "correctIndex": 0,
    "exams": [
      "ট্যারিফ কমিশন-১৮"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "অ + ও = ঔ; জল + ওকা = জলৌকা।"
  },
  {
    "id": "sandhi-187",
    "topic": "sandhi",
    "language": "bangla",
    "number": 187,
    "question": "'নীরস' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "নী + রস",
      "নি + রস",
      "নিঃ + রস",
      "নীর + অস"
    ],
    "correctIndex": 2,
    "exams": [
      "বিমান বাংলাদেশ-১৮",
      "৪৯তম বিসিএস (ব্যাখ্যা)",
      "BCS Analysis"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "নিঃ + রস = নীরস।"
  },
  {
    "id": "sandhi-188",
    "topic": "sandhi",
    "language": "bangla",
    "number": 188,
    "question": "'ব্যাকরণ' শব্দের সঠিক ব্যুৎপত্তি কোনটি?",
    "options": [
      "ব্য + আ + করণ",
      "বি + আ + কৃ + অন",
      "বি + আকরণ",
      "ব্যা + কৃ + অন"
    ],
    "correctIndex": 1,
    "exams": [
      "প্রতিরক্ষা-১৮"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "বি + আ + কৃ + অন = ব্যাকরণ।"
  },
  {
    "id": "sandhi-189",
    "topic": "sandhi",
    "language": "bangla",
    "number": 189,
    "question": "'নিষ্পত্তি' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "নিষ্প + তি",
      "নিঃ + পতি",
      "নিষ্ + পতি",
      "নিঃ + পত্তি"
    ],
    "correctIndex": 1,
    "exams": [
      "পরিবার পরিকল্পনা-১৮"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "নিঃ + পতি = নিষ্পত্তি।"
  },
  {
    "id": "sandhi-190",
    "topic": "sandhi",
    "language": "bangla",
    "number": 190,
    "question": "'পর্যন্ত' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "পর্য + অন্ত",
      "পরি + অন্ত",
      "পর + অন্ত",
      "পরী + অন্ত"
    ],
    "correctIndex": 1,
    "exams": [
      "ডাক অধিদপ্তর-১৮"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ই + অ = য; পরি + অন্ত = পর্যন্ত।"
  },
  {
    "id": "sandhi-191",
    "topic": "sandhi",
    "language": "bangla",
    "number": 191,
    "question": "'বর্জন' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "বর্জ + অন",
      "বৃজ্ + অন",
      "বর + জন",
      "বৃজ + ন"
    ],
    "correctIndex": 1,
    "exams": [
      "জুট মিলস-১৭",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 1,
    "explanation": "বৃজ্ + অন = বর্জন।"
  },
  {
    "id": "sandhi-192",
    "topic": "sandhi",
    "language": "bangla",
    "number": 192,
    "question": "'নাজ্জামাই' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "নাজ্ + জামাই",
      "নাত + জামাই",
      "নাত্ + জামাই",
      "নাতি + জামাই"
    ],
    "correctIndex": 1,
    "exams": [
      "PSC-১৬"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "বাংলা ব্যঞ্জনসন্ধি: নাত + জামাই = নাজ্জামাই / নাতজামাই।"
  },
  {
    "id": "sandhi-193",
    "topic": "sandhi",
    "language": "bangla",
    "number": 193,
    "question": "'শশাঙ্ক' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "শশ + অঙ্ক",
      "শশা + অঙ্ক",
      "শশ + আঙ্ক",
      "শঃ + শঙ্ক"
    ],
    "correctIndex": 0,
    "exams": [
      "জনপ্রশাসন-১৬"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "অ + অ = আ; শশ + অঙ্ক = শশাঙ্ক।"
  },
  {
    "id": "sandhi-194",
    "topic": "sandhi",
    "language": "bangla",
    "number": 194,
    "question": "উৎ + শ্বাস (উচ্ছ্বাস) কোন ধরনের সন্ধি?",
    "options": [
      "স্বরসন্ধি",
      "ব্যঞ্জনসন্ধি",
      "বিসর্গ সন্ধি",
      "নিপাতনে সিদ্ধ"
    ],
    "correctIndex": 1,
    "exams": [
      "১১তম নিবন্ধন-১৪"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ৎ + শ = চ্ছ; উৎ + শ্বাস = উচ্ছ্বাস (ব্যঞ্জনসন্ধি)।"
  },
  {
    "id": "sandhi-195",
    "topic": "sandhi",
    "language": "bangla",
    "number": 195,
    "question": "'উদ্যোগ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "উদ্ + যোগ",
      "উৎ + যোগ",
      "উদ + যোগ",
      "উত + যোগ"
    ],
    "correctIndex": 1,
    "exams": [
      "প্রাথমিক শিক্ষক-১৪",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ৎ + য = দ্য; উৎ + যোগ = উদ্যোগ।"
  },
  {
    "id": "sandhi-196",
    "topic": "sandhi",
    "language": "bangla",
    "number": 196,
    "question": "'দুর্যোগ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "দুর + যোগ",
      "দুঃ + যোগ",
      "দুর্ + যোগ",
      "দু + যোগ"
    ],
    "correctIndex": 1,
    "exams": [
      "পল্লী উন্নয়ন বোর্ড-১৪",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "দুঃ + যোগ = দুর্যোগ।"
  },
  {
    "id": "sandhi-197",
    "topic": "sandhi",
    "language": "bangla",
    "number": 197,
    "question": "'সংবাদ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সং + বাদ",
      "সম্ + বাদ",
      "সন্ + বাদ",
      "সম + বাদ"
    ],
    "correctIndex": 1,
    "exams": [
      "উপজেলা পল্লী উন্নয়ন-১৩",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "সম্ + বাদ = সংবাদ।"
  },
  {
    "id": "sandhi-198",
    "topic": "sandhi",
    "language": "bangla",
    "number": 198,
    "question": "'ভজ্ + ত' কোন শব্দের সন্ধিবিচ্ছেদ?",
    "options": [
      "ভজন",
      "ভক্ত",
      "ভজত",
      "ভক্তি"
    ],
    "correctIndex": 1,
    "exams": [
      "জেলা সমাজসেবা-১০",
      "MES-২৫"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ভজ্ + ত = ভক্ত (জ্ স্থানে ক্)।"
  },
  {
    "id": "sandhi-199",
    "topic": "sandhi",
    "language": "bangla",
    "number": 199,
    "question": "'দর্শক' শব্দের সন্ধিবিচ্ছেদ (প্রকৃতি-প্রত্যয়) কোনটি?",
    "options": [
      "দর্শ + অক",
      "দৃশ্ + অক",
      "দৃশ + ক",
      "দর্শ্ + অক"
    ],
    "correctIndex": 1,
    "exams": [
      "৯ম নিবন্ধন-১৩",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 1,
    "explanation": "দৃশ্ + অক = দর্শক।"
  },
  {
    "id": "sandhi-200",
    "topic": "sandhi",
    "language": "bangla",
    "number": 200,
    "question": "'আশ্চর্য' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "আশ্ + চর্য",
      "আ + চর্য",
      "আঃ + চর্য",
      "আস্ + চর্য"
    ],
    "correctIndex": 1,
    "exams": [
      "প্রাথমিক শিক্ষক-১২",
      "২৭তম বিসিএস",
      "Janata 2015"
    ],
    "repeatCount": 3,
    "importance": 3,
    "explanation": "নিপাতনে সিদ্ধ ব্যঞ্জনসন্ধি: আ + চর্য = আশ্চর্য।"
  },
  {
    "id": "sandhi-201",
    "topic": "sandhi",
    "language": "bangla",
    "number": 201,
    "question": "'চতুরঙ্গ' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "চতুর + অঙ্গ",
      "চতুঃ + অঙ্গ",
      "চতু + রঙ্গ",
      "চতুর্ + অঙ্গ"
    ],
    "correctIndex": 1,
    "exams": [
      "খাদ্য-১২"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "চতুঃ + অঙ্গ = চতুরঙ্গ।"
  },
  {
    "id": "sandhi-202",
    "topic": "sandhi",
    "language": "bangla",
    "number": 202,
    "question": "'ইতস্তত' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ইতঃ + তত",
      "ইত + তত",
      "ইতস্ + তত",
      "ইতো + তত"
    ],
    "correctIndex": 0,
    "exams": [
      "প্রাথমিক প্রধান শিক্ষক-১২",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ইতঃ + তত = ইতস্তত।"
  },
  {
    "id": "sandhi-203",
    "topic": "sandhi",
    "language": "bangla",
    "number": 203,
    "question": "'ধনুষ্টঙ্কার' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ধনু + টঙ্কার",
      "ধনুঃ + টঙ্কার",
      "ধনুষ্ + টঙ্কার",
      "ধনুর + টঙ্কার"
    ],
    "correctIndex": 1,
    "exams": [
      "সাব রেজিস্ট্রার-১২"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "ধনুঃ + টঙ্কার = ধনুষ্টঙ্কার।"
  },
  {
    "id": "sandhi-204",
    "topic": "sandhi",
    "language": "bangla",
    "number": 204,
    "question": "'উল্লাস' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "উল্ + লাস",
      "উৎ + লাস",
      "উদ্ + লাস",
      "উত + লাস"
    ],
    "correctIndex": 1,
    "exams": [
      "প্রাথমিক শিক্ষক-১০",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "ৎ + ল = ল্ল; উৎ + লাস = উল্লাস।"
  },
  {
    "id": "sandhi-205",
    "topic": "sandhi",
    "language": "bangla",
    "number": 205,
    "question": "'অলঙ্কার' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "অলং + কার",
      "অলম্ + কার",
      "অলন্ + কার",
      "অল + কার"
    ],
    "correctIndex": 1,
    "exams": [
      "উপজেলা নির্বাচন অফিসার-০৮",
      "BCS Analysis"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "অলম্ + কার = অলঙ্কার / অলংকার।"
  },
  {
    "id": "sandhi-206",
    "topic": "sandhi",
    "language": "bangla",
    "number": 206,
    "question": "'পরিষ্কার' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "পরিঃ + কার",
      "পরি + কার",
      "পরিষ্ + কার",
      "পর + কার"
    ],
    "correctIndex": 1,
    "exams": [
      "সংগৃহীত",
      "NSI-২১ (ব্যাখ্যা)",
      "মোংলা বন্দর-২৩"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "বিশেষ নিয়মে সাধিত ব্যঞ্জনসন্ধি: পরি + কার = পরিষ্কার।"
  },
  {
    "id": "sandhi-207",
    "topic": "sandhi",
    "language": "bangla",
    "number": 207,
    "question": "'দুশ্চার' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "দুস্ + চার",
      "দুঃ + চার",
      "দুশ্ + চার",
      "দুর + চার"
    ],
    "correctIndex": 1,
    "exams": [
      "স্বরাষ্ট্র মন্ত্রণালয়-০৬"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "বিসর্গ শ-এ পরিণত হয়ে দুঃ + চার = দুশ্চার।"
  },
  {
    "id": "sandhi-208",
    "topic": "sandhi",
    "language": "bangla",
    "number": 208,
    "question": "'বৃহদংশ' শব্দের সঠিক সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "বৃহদ + অংশ",
      "বৃহৎ + অংশ",
      "বৃহদ্ + অংশ",
      "বৃহ + অংশ"
    ],
    "correctIndex": 1,
    "exams": [
      "LGED-২৩"
    ],
    "repeatCount": 1,
    "importance": 1,
    "explanation": "বর্গের ১ম বর্ণ ৎ + স্বর = দ্: বৃহৎ + অংশ = বৃহদংশ।"
  },
  {
    "id": "sandhi-209",
    "topic": "sandhi",
    "language": "bangla",
    "number": 209,
    "question": "'অত্যাচার' শব্দের সঠিক সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "অত্য + আচার",
      "অতি + আচার",
      "অতি + চার",
      "অতী + আচার"
    ],
    "correctIndex": 1,
    "exams": [
      "BCS Analysis",
      "সংগৃহীত"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "য-ফলা থাকলে বিচ্ছেদে ই-কার বসে (ই + আ = য্ + আ): অতি + আচার = অত্যাচার।"
  },
  {
    "id": "sandhi-210",
    "topic": "sandhi",
    "language": "bangla",
    "number": 210,
    "question": "'ভয়ঙ্কর' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "ভয়ং + কর",
      "ভয় + ঙ্কর",
      "ভয়ম্ + কর",
      "ভয়ন্ + কর"
    ],
    "correctIndex": 2,
    "exams": [
      "সংগৃহীত"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "নাসিক্য ৫ম বর্ণ (ঙ) স্থানে ম্ বসে: ভয়ম্ + কর = ভয়ঙ্কর / ভয়ংকর।"
  },
  {
    "id": "sandhi-211",
    "topic": "sandhi",
    "language": "bangla",
    "number": 211,
    "question": "'উন্মেষ' শব্দের সঠিক সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "উৎ + মেষ",
      "উন + মেষ",
      "উন্ + মেষ",
      "উদ্ + মেষ"
    ],
    "correctIndex": 0,
    "exams": [
      "BCS Analysis",
      "সংগৃহীত"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "৫,৫ → ১,৫ নিয়মে ন্ স্থানে নিজের বর্গের ১ম বর্ণ ৎ বসে: উৎ + মেষ = উন্মেষ।"
  },
  {
    "id": "sandhi-212",
    "topic": "sandhi",
    "language": "bangla",
    "number": 212,
    "question": "'জগন্নাথ' শব্দের সঠিক সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "জগ + নাথ",
      "জগৎ + নাথ",
      "জগন্ + নাথ",
      "জগদ্ + নাথ"
    ],
    "correctIndex": 1,
    "exams": [
      "পরিবার পরিকল্পনা-২৩",
      "Combined 6 Banks (OC) 2026 (ব্যাখ্যা)"
    ],
    "repeatCount": 2,
    "importance": 3,
    "explanation": "ন্ন থাকলে ১ম ব্যঞ্জন সরে ৎ বসে (৫,৫ → ১,৫): জগৎ + নাথ = জগন্নাথ।"
  },
  {
    "id": "sandhi-213",
    "topic": "sandhi",
    "language": "bangla",
    "number": 213,
    "question": "'একচ্ছত্র' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "একঃ + ছত্র",
      "এক + চ্ছত্র",
      "এক + ছত্র",
      "একা + ছত্র"
    ],
    "correctIndex": 2,
    "exams": [
      "BCS Analysis"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "স্বরের পর ছ থাকলে চ্ছ হয়: এক + ছত্র = একচ্ছত্র।"
  },
  {
    "id": "sandhi-214",
    "topic": "sandhi",
    "language": "bangla",
    "number": 214,
    "question": "'সংরক্ষণ' শব্দের সঠিক সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "সং + রক্ষণ",
      "সম্ + রক্ষণ",
      "সন্ + রক্ষণ",
      "সঃ + রক্ষণ"
    ],
    "correctIndex": 1,
    "exams": [
      "সংগৃহীত"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "শব্দের মধ্যে ং বা ঙ থাকলে তার স্থানে ম্ বসে: সম্ + রক্ষণ = সংরক্ষণ।"
  },
  {
    "id": "sandhi-215",
    "topic": "sandhi",
    "language": "bangla",
    "number": 215,
    "question": "'উদ্ঘাটন' শব্দের সঠিক সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "উৎ + ঘাটন",
      "উদ্ + ঘাটন",
      "উদ + ঘাটন",
      "উত + ঘাটন"
    ],
    "correctIndex": 0,
    "exams": [
      "BCS Analysis",
      "সংগৃহীত"
    ],
    "repeatCount": 2,
    "importance": 2,
    "explanation": "দ্-এর জায়গায় নিজের বর্গের ১ম বর্ণ ৎ বসে: উৎ + ঘাটন = উদ্ঘাটন।"
  },
  {
    "id": "sandhi-216",
    "topic": "sandhi",
    "language": "bangla",
    "number": 216,
    "question": "'উদ্ভব' শব্দের সন্ধিবিচ্ছেদ কোনটি?",
    "options": [
      "উদ + ভব",
      "উদ্ + ভব",
      "উত + ভব",
      "উৎ + ভব"
    ],
    "correctIndex": 3,
    "exams": [
      "সংগৃহীত"
    ],
    "repeatCount": 1,
    "importance": 2,
    "explanation": "দ্ স্থানে ১ম বর্ণ ৎ বসে: উৎ + ভব = উদ্ভব।"
  },
  ...GERUND_PARTICIPLE_MCQS,
  ...NOUN_DETERMINER_ARTICLE_NUMBER_MCQS,
  ...MATH_EXPONENT_MCQS,
  ...BANK_MATH_EXPONENT_MCQS,
  ...MATH_LOGARITHM_MCQS,
  ...CODING_DECODING_MCQS,
  ...BLOOD_RELATION_MCQS,
];
