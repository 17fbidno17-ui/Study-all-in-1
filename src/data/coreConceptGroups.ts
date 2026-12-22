import { MCQ_STUDY_BANK, McqTopic, StudyMcqItem } from './mcqBank';

export type CoreConceptSubject = 'english' | 'bangla' | 'math' | 'mental-ability';

export interface CoreConceptDefinition {
  id: string;
  subject: CoreConceptSubject;
  chapterId: string;
  chapterLabel: string;
  formulaTitle: string;
  coreRule: string;
  shortcutTip?: string;
}

export interface CoreConceptGroup extends CoreConceptDefinition {
  primaryItem: StudyMcqItem;
  similarItems: StudyMcqItem[];
  totalCount: number;
}

export interface SubjectConceptSummary {
  subject: CoreConceptSubject;
  totalQuestions: number;
  totalConcepts: number;
  chapters: Array<{ id: string; label: string }>;
  groups: CoreConceptGroup[];
}

const CONCEPT_DEFINITIONS: CoreConceptDefinition[] = [
  // ======================== ENGLISH: PREPOSITION ========================
  {
    id: 'en-prep-time',
    subject: 'english',
    chapterId: 'preposition',
    chapterLabel: 'Preposition',
    formulaTitle: 'Time & Duration Rules (`at`, `on`, `in`, `since`, `by`)',
    coreRule:
      '`at` + exact clock time/night · `on` + day/date · `in` + month/year/season · `since` + fixed starting point in past (`since 2015`, `since last June`) · `by my watch` for telling time.',
    shortcutTip: 'Clock hour → at | Day/Date → on | Point in past → since | Watch → by.',
  },
  {
    id: 'en-prep-space-dist',
    subject: 'english',
    chapterId: 'preposition',
    chapterLabel: 'Preposition',
    formulaTitle: 'Position & Distribution (`between`, `among`, `in`, `into`, `over`, `along`)',
    coreRule:
      '`between` = exactly 2 persons/groups · `among` = 3 or more · `in` = static inside/village/trade · `into` = motion inward / change of state · `on` = transport/surface (`on airplanes`, `on the bank`) · `along` = parallel line/frontier.',
    shortcutTip: '2 items → between | 3+ items → among | Static → in | Motion/Change → into.',
  },
  {
    id: 'en-prep-of',
    subject: 'english',
    chapterId: 'preposition',
    chapterLabel: 'Preposition',
    formulaTitle: 'Fixed `of` Collocations (Blame, Deprivation, Source & Composition)',
    coreRule:
      'Words expressing blame, deprivation, awareness, or origin take `of`: `accused of`, `absolved of`, `ashamed of`, `devoid of`, `repent of`, `approve of`, `avail oneself of`, `consist of`, `made of`, `dispose of`, `source/cause/assurance of`, `short of`.',
    shortcutTip: 'Blame/lack/material/source → almost always `of` (except `made from` when chemical change).',
  },
  {
    id: 'en-prep-to',
    subject: 'english',
    chapterId: 'preposition',
    chapterLabel: 'Preposition',
    formulaTitle: 'Fixed `to` Collocations (Preference, Latin Comparatives & Adherence)',
    coreRule:
      '`prefer to`, Latin comparatives (`inferior/superior/senior/junior to`), and adherence/attitude words take `to`: `accustomed to`, `adhere to`, `conform to`, `indifferent to`, `blind to (faults)`, `antipathy/hindrance/key to`, `agree to (proposal)`, `credit to (account)`, `true/appropriate/indulgent to`.',
    shortcutTip: 'prefer + X + to + Y · agree to a plan vs agree with a person.',
  },
  {
    id: 'en-prep-at',
    subject: 'english',
    chapterId: 'preposition',
    chapterLabel: 'Preposition',
    formulaTitle: 'Skill, Speed & Sudden Reaction + `at`',
    coreRule:
      'Ability/skill takes `at` (`good at`, `skilled at`, `quick at`), sudden emotional reactions take `at` (`surprised at`, `astonished at`, `alarmed at`), and rate/target takes `at` (`at great speed`, `at such a price`, `arrive at a decision`, `connive at`).',
    shortcutTip: 'Skill (`good/quick at`) & sudden shock (`surprised/alarmed at`) → always `at`.',
  },
  {
    id: 'en-prep-for',
    subject: 'english',
    chapterId: 'preposition',
    chapterLabel: 'Preposition',
    formulaTitle: 'Praise, Reason, Destination & Purpose + `for`',
    coreRule:
      'Reason, praise, penalty, or destination takes `for`: `admired for`, `compensate for`, `bound for`, `suitable for`, `passion for`, `distaste for`, `apologize to [person] for [reason]`.',
    shortcutTip: 'Look for reason/goal/destination → `for`. Double rule: `apologize TO someone FOR something`.',
  },
  {
    id: 'en-prep-in-on-with-about',
    subject: 'english',
    chapterId: 'preposition',
    chapterLabel: 'Preposition',
    formulaTitle: 'Involvement, Reliance & Condition (`in`, `on`, `with`, `about`)',
    coreRule:
      '`in` (`take pride in`, `absorbed in`, `persist in`, `invest in`, `concerned in`) · `on` (`insist on`, `count on`, `comment on`, `smile on`, `call on`) · `with` (`familiar with`, `filled with`, `charged with`) · `about` (`worried about`, `happy about`, `care about`).',
    shortcutTip: '`take pride in` vs `proud of` · `insist on` vs `persist in` · `accused of` vs `charged with`.',
  },
  {
    id: 'en-prep-phrasal-idioms',
    subject: 'english',
    chapterId: 'preposition',
    chapterLabel: 'Preposition',
    formulaTitle: 'Phrasal Verbs & Fixed Prepositional Phrases',
    coreRule:
      'Idiomatic multi-word phrases keep fixed particles: `go through` (suffer), `hanker after` (crave), `get along` (friendly), `bump into` (meet by chance), `come by` (obtain), `cut off` (sever), `put in for` (apply), `part from` (person), `keep clear of`, `by dint of`, `owing to`, `above suspicion`.',
    shortcutTip: 'Memorize particle meaning pairs: `part from` (person) vs `part with` (thing).',
  },

  // ======================== ENGLISH: SENTENCE TRANSFORMATION ========================
  {
    id: 'en-sent-contrast',
    subject: 'english',
    chapterId: 'sentence',
    chapterLabel: 'Sentence Transformation',
    formulaTitle: 'Contrast Formula: `Though/Although` ↔ `In spite of / Despite` ↔ `but`',
    coreRule:
      'Complex (`Though / Although + Clause 1, Clause 2`) ↔ Simple (`In spite of / Despite + Noun/V-ing, Clause 2`) ↔ Compound (`Clause 1 + but + Clause 2`). Never write `Despite of` or `Although...but`.',
    shortcutTip: 'Simple: In spite of / Despite (no finite verb) · Complex: Though/Although · Compound: but.',
  },
  {
    id: 'en-sent-too-so',
    subject: 'english',
    chapterId: 'sentence',
    chapterLabel: 'Sentence Transformation',
    formulaTitle: 'Degree Formula: `too + adj + to + V1` ↔ `so + adj + that + cannot/could not`',
    coreRule:
      'Simple (`Sub + V + too + adj + (for + obj) + to + V1`) ↔ Complex (`Sub + V + so + adj + that + Sub + cannot/could not + V1`). Match tense: present → `cannot`, past → `could not`.',
    shortcutTip: 'too...to (Simple) ↔ so...that + can/could not (Complex). Opposite positive sense uses `adj + enough to`.',
  },
  {
    id: 'en-sent-neg-condition',
    subject: 'english',
    chapterId: 'sentence',
    chapterLabel: 'Sentence Transformation',
    formulaTitle: 'Negative Condition: `If...not / Unless` ↔ `Without + V-ing` ↔ `or / else`',
    coreRule:
      'Complex (`Unless / If + Sub + do not + V1`) ↔ Simple (`Without + V-ing / In case of failure to + V1`) ↔ Compound (`Imperative V1 + or / else / otherwise + result`).',
    shortcutTip: 'Negative result: Without/In case of failure (Simple) ↔ Unless/If...not (Complex) ↔ ...or... (Compound).',
  },
  {
    id: 'en-sent-pos-condition',
    subject: 'english',
    chapterId: 'sentence',
    chapterLabel: 'Sentence Transformation',
    formulaTitle: 'Positive Condition: `If + Clause` ↔ `By + V-ing` ↔ `Imperative + and`',
    coreRule:
      'Complex (`If + Sub + V1, Sub + will + V1`) ↔ Simple (`By + V-ing / In case of + Noun`) ↔ Compound (`Imperative V1 + and + Sub + will + V1`).',
    shortcutTip: 'Positive result: By + V-ing (Simple) ↔ If (Complex) ↔ ...and... (Compound).',
  },
  {
    id: 'en-sent-purpose',
    subject: 'english',
    chapterId: 'sentence',
    chapterLabel: 'Sentence Transformation',
    formulaTitle: 'Purpose Formula: `to / in order to + V1` ↔ `so that / in order that + may/might`',
    coreRule:
      'Simple (`Clause + to / in order to + V1`) ↔ Complex (`Clause + so that / in order that + Sub + may/can/might/could + V1`) ↔ Compound (`Clause 1 + and + desired action`).',
    shortcutTip: 'Present verb → `so that + may/can` · Past verb → `so that + might/could`.',
  },
  {
    id: 'en-sent-reason',
    subject: 'english',
    chapterId: 'sentence',
    chapterLabel: 'Sentence Transformation',
    formulaTitle: 'Cause & Reason: `Because / Since / As` ↔ `Because of / Being / Nominative Absolute`',
    coreRule:
      'Complex (`Since / As / Because + Cause Clause, Result`) ↔ Simple (`Because of / Owing to + N/V-ing` OR `Sub + being/having + adj, Result`) ↔ Compound (`Cause + and/therefore + Result`).',
    shortcutTip: 'If subjects differ (e.g. `The water was hot`), keep subject before `being`: `The water being hot...`.',
  },
  {
    id: 'en-sent-time-participle',
    subject: 'english',
    chapterId: 'sentence',
    chapterLabel: 'Sentence Transformation',
    formulaTitle: 'Time & Sequence: `When / After` ↔ `V-ing / Having + V3 / At the time of` ↔ `...and...`',
    coreRule:
      'Complex (`When / After / While + Clause`) ↔ Simple (`V-ing...`, `Having + V3...`, or `In + season/time`) ↔ Compound (`Action 1 + and + Action 2`).',
    shortcutTip: 'Completed first action → `Having + V3` (Simple) ↔ `after + had + V3` (Complex).',
  },
  {
    id: 'en-sent-relative-clause',
    subject: 'english',
    chapterId: 'sentence',
    chapterLabel: 'Sentence Transformation',
    formulaTitle: 'Relative Clause (`who / which / that`) ↔ Single Word / Participle Phrase',
    coreRule:
      'Complex (`Noun + who/which/that + Verb/Be + Adj`) ↔ Simple (`Adj/V-ing/V3 + Noun` or `Noun + to + V1`). Example: `A stone that rolls` ↔ `A rolling stone`; `man who is honest` ↔ `an honest man`.',
    shortcutTip: 'Active relative verb → `V-ing` · Passive → `V3` · Obligation/ability → `to + V1`.',
  },
  {
    id: 'en-sent-noun-clause',
    subject: 'english',
    chapterId: 'sentence',
    chapterLabel: 'Sentence Transformation',
    formulaTitle: 'Noun / Object / Adverb Expansion (`I know his name` ↔ `I know what his name is`)',
    coreRule:
      'Simple Noun/Adverb Phrase expands into Complex `that / what / why / how` Clause: `confessed his guilt` ↔ `confessed that he was guilty`; `Undoubtedly` ↔ `It is beyond doubt that...`.',
    shortcutTip: 'Keep statement word order (`what his name is`, NOT `what is his name`) inside complex noun clauses.',
  },
  {
    id: 'en-sent-aff-neg-degree',
    subject: 'english',
    chapterId: 'sentence',
    chapterLabel: 'Sentence Transformation',
    formulaTitle: 'Affirmative ↔ Negative & Degree Interchange',
    coreRule:
      '`Only` (person) ↔ `None but` · `Only` (thing) ↔ `Nothing but` · `As soon as` ↔ `No sooner had...than` · `Superlative (best)` ↔ `No other...so/as + positive` · `Affirmative` ↔ `Negative + opposite word`.',
    shortcutTip: '`No sooner had + Sub + V3 + than + Past Simple` (never use `when` after `No sooner`).',
  },
  {
    id: 'en-sent-identify-type',
    subject: 'english',
    chapterId: 'sentence',
    chapterLabel: 'Sentence Transformation',
    formulaTitle: 'Clause Identification: Simple vs Complex vs Compound',
    coreRule:
      'Simple = **1 finite verb** (only 1 clause, even with participles/prepositional phrases). Complex = **1 main + 1+ subordinate clause** (`who, which, that, what, if, though, when, since, as, because, till`). Compound = **2+ main clauses** joined by FANBOYS/coordinators (`and, but, or, yet, therefore, else, otherwise`).',
    shortcutTip: 'Count finite verbs & conjunctions: 1 finite verb = Simple · Subordinator = Complex · Coordinator = Compound.',
  },
  {
    id: 'en-sent-mood-structure',
    subject: 'english',
    chapterId: 'sentence',
    chapterLabel: 'Sentence Transformation',
    formulaTitle: 'Sentence Types (`Optative / Assertive / Imperative`) & Clause Patterns',
    coreRule:
      'Optative starts with `May + Sub + V1` · Imperative starts with `V1` (`Fetch some water`) · Basic patterns: `S + Vt + Obj + Complement`, `S + LV + Adj`.',
    shortcutTip: 'Match finite verb transitivity: `made him captain` = `S + V + O + N-Complement`.',
  },

  // ======================== ENGLISH: GERUND & PARTICIPLE ========================
  {
    id: 'en-gp-definition',
    subject: 'english',
    chapterId: 'gerund-participle',
    chapterLabel: 'Gerund & Participle',
    formulaTitle: 'Core Definitions: Gerund (Verb+Noun) vs Participle (Verb+Adj) vs Infinitive',
    coreRule:
      '**Gerund** = `Verb + ing` acting as a **Noun** (`Verb + Noun`). **Participle** = `Verb + ing / V3` acting as an **Adjective** (`Verb + Adjective`). **Simple Infinitive** = `to + V1` (or bare `V1`) functioning as a Noun.',
    shortcutTip: 'Quick memory: Gerund = V+N (Noun) · Participle = V+Adj (Modifier) · Infinitive = to + V1.',
  },
  {
    id: 'en-gp-subject',
    subject: 'english',
    chapterId: 'gerund-participle',
    chapterLabel: 'Gerund & Participle',
    formulaTitle: 'Gerund Rule 1: `Verb + ing` as Subject of a Finite Verb',
    coreRule:
      'When `Verb + ing` (or its phrase) sits in the **Subject position** before the main verb (`<u>Swimming</u> is good...`, `<u>Reading</u> makes...`), it acts as a noun and is always a **Gerund**.',
    shortcutTip: 'Replace with `It` or ask "What + verb?" — if it works as the subject, it is a Gerund.',
  },
  {
    id: 'en-gp-object-vt',
    subject: 'english',
    chapterId: 'gerund-participle',
    chapterLabel: 'Gerund & Participle',
    formulaTitle: 'Gerund Rule 2: `Transitive Verb + Verb+ing` (Object of Verb)',
    coreRule:
      'When `Verb + ing` follows a transitive verb (`enjoy, avoid, finish, stop, like, love, start, mind, hate, admit`) as its **direct object** ("What do you enjoy?"), it is a **Gerund**.',
    shortcutTip: 'Ask "Verb + কী / What?" — if the `-ing` word answers "What?", it is a Gerund.',
  },
  {
    id: 'en-gp-prep-possessive',
    subject: 'english',
    chapterId: 'gerund-participle',
    chapterLabel: 'Gerund & Participle',
    formulaTitle: 'Gerund Rule 3: `Preposition / Possessive + Verb+ing` = Gerund (vs Non-Possessive = Participle)',
    coreRule:
      '`Preposition + Verb+ing` (`fond of fishing`, `by working`) or `Preposition + Possessive + Verb+ing` (`on my going`) → **Gerund**. But `Preposition + Objective/Demonstrative Pronoun + Verb+ing` (`about this happening`, `me leaving`) → **Present Participle**.',
    shortcutTip: 'Possessive (`my/his/your`) + V-ing = Gerund · Non-possessive (`this/me/him`) + V-ing = Participle.',
  },
  {
    id: 'en-gp-be-complement',
    subject: 'english',
    chapterId: 'gerund-participle',
    chapterLabel: 'Gerund & Participle',
    formulaTitle: 'Complement Test: `Be Verb + Verb+ing` (Action Name = Gerund vs Quality = Participle)',
    coreRule:
      'After `be` verb (`is/was/are`): if `Verb+ing` names an action/profession (`My hobby is gardening`, `Seeing is believing`) → **Gerund**. If it describes a quality/state of the subject (`Education is enlightening`, `The story is interesting`) → **Present Participle**.',
    shortcutTip: 'Ask "What is X?" → Gerund · Ask "How is X?" → Participle.',
  },
  {
    id: 'en-gp-compound-for-vs-is',
    subject: 'english',
    chapterId: 'gerund-participle',
    chapterLabel: 'Gerund & Participle',
    formulaTitle: '`Article + V-ing + Noun`: `for + V-ing` (Gerund) vs `Noun is V-ing` (Participle)',
    coreRule:
      'Test any `V-ing + Noun` pair: if it means **`Noun for V-ing`** (purpose: `reading room`, `walking stick`, `swimming pool`, `frying pan`) → **Gerund**. If it means **`Noun that is V-ing`** (continuous action: `rolling stone`, `sleeping baby`, `running train`, `singing bird`) → **Present Participle**.',
    shortcutTip: 'Purpose (`for`) = Gerund · Ongoing state (`is`) = Participle.',
  },
  {
    id: 'en-gp-person-thing-v3',
    subject: 'english',
    chapterId: 'gerund-participle',
    chapterLabel: 'Gerund & Participle',
    formulaTitle: 'Person vs Thing Rule: Person = `V3` (Past Participle), Thing = `V-ing` (Present Participle)',
    coreRule:
      'When modifying feelings/qualities: **Person** (receives feeling: `bored, tired, embarrassed, depressed, satisfied`) takes **Past Participle (`V3`)**. **Thing/Situation** (causes feeling: `boring, embarrassing, appealing, touching, frightening`) takes **Present Participle (`V-ing`)**.',
    shortcutTip: 'Person feels → `-ed / V3` (`I am bored`) · Thing causes → `-ing` (`The movie is boring`).',
  },
  {
    id: 'en-gp-intransitive-adv-seq',
    subject: 'english',
    chapterId: 'gerund-participle',
    chapterLabel: 'Gerund & Participle',
    formulaTitle: '`Intransitive Verb / Object / Adverb + V-ing` & Two Actions in Simple Sentence',
    coreRule:
      '1) After intransitive verbs (`go, come, die, lie, run`): `went away dancing`, `came pouring` → **Present Participle**.\n2) `Vt + Object + V-ing` (`found the boy reading`) → **Present Participle**.\n3) `Adverb + V-ing` (`Suddenly finding...`) or **1st action** of a simple sentence (`Opening the file, he...`) → **Present Participle**.',
    shortcutTip: 'Ask "How did he come/go?" or spot two sequential actions sharing one subject → Present Participle.',
  },
  {
    id: 'en-gp-passive-active-perfect',
    subject: 'english',
    chapterId: 'gerund-participle',
    chapterLabel: 'Gerund & Participle',
    formulaTitle: 'Relative Clause Reduction & `Having + V3`: Active (`V-ing`), Passive (`V3`), Perfect (`Having + V3`)',
    coreRule:
      'Shortening a relative clause: **Active** (`who stands / which makes`) → **`V-ing`** (`standing, making, bringing`). **Passive** (`which was made / who was injured / written`) → **`V3`** (`made, written, invited, woven, given, betrayed`). **Completed earlier action** (`Having + V3`) → **Perfect Participle**.',
    shortcutTip: 'Doer present/active → `V-ing` · Action receiver/passive → `V3` · `Having + V3` → Perfect Participle.',
  },
  {
    id: 'en-gp-verbal-noun-prep',
    subject: 'english',
    chapterId: 'gerund-participle',
    chapterLabel: 'Gerund & Participle',
    formulaTitle: 'Verbal Noun (`The + V-ing + of`) & Participial Preposition (`regarding / following`)',
    coreRule:
      '1) **`The + Verb+ing + of`** (`The writing of a letter`, `the launching of the ship`) → **Verbal Noun**.\n2) Participle forms placed directly before a noun phrase without a subject (`following the wedding`, `regarding this matter`, `considering`) → **Participial Preposition**.',
    shortcutTip: '`The ... ing + of` = Verbal Noun · `following/regarding/concerning + NP` = Preposition.',
  },

  // ======================== ENGLISH: NOUN, DETERMINER, ARTICLE & NUMBER ========================
  {
    id: 'en-ndan-noun-kinds',
    subject: 'english',
    chapterId: 'noun-determiner-article-number',
    chapterLabel: 'Noun, Determiner, Article & Number',
    formulaTitle: '5 Kinds of Noun & Collective vs Noun of Multitude',
    coreRule:
      '**Proper** (`Dhaka`), **Common** (`girl`, `the poor`), **Collective** (`jury, cattle, fleet` — undivided → Singular verb; divided / Noun of Multitude → Plural verb `were/their`), **Material** (`gold, mutton, paper` — substance vs made object = Common `ring, book`), **Abstract** (`honesty, childhood, music`).',
    shortcutTip: 'Material object (`ring/table`) → Common · Material substance (`gold/wood`) → Material · Divided collective → Plural.',
  },
  {
    id: 'en-ndan-pad-transform',
    subject: 'english',
    chapterId: 'noun-determiner-article-number',
    chapterLabel: 'Noun, Determiner, Article & Number',
    formulaTitle: 'PAD Noun Recognition Trick, Transformations & Compound Nouns',
    coreRule:
      '**PAD Formula**: Noun sits after **Preposition/Possessive**, **Adjective**, or **Determiner/Article** (`the warning of`, `a decided no`, `from above`, `the go of`). **Transformations**: `The/a + Proper/Abstract/Material (+ of)` turns into **Common Noun** (`the Byron of BD`, `the rice of Dinajpur`, `a justice`). Adjective/Verb → Noun suffixes: `-ty, -th, -dom, -ship, -hood, -ism, -tion, -age, -al, -ce`.',
    shortcutTip: 'Article + [Word] + Prep = Noun (`the ___ of`). Proper/Material + `the ... of` → Common Noun.',
  },
  {
    id: 'en-ndan-uncountable',
    subject: 'english',
    chapterId: 'noun-determiner-article-number',
    chapterLabel: 'Noun, Determiner, Article & Number',
    formulaTitle: 'Countable vs Uncountable Nouns & Measurement Units',
    coreRule:
      '**Uncountable** nouns (`furniture, equipment, advice, information, news, scenery, poetry, machinery, traffic, luggage, work, bread, soap, corn`) NEVER take `a/an`, plural `-s`, `many`, or `few` — always take Singular Verb. Count via units: `a piece of advice/furniture`, `two pieces of equipment`, `two slices/pieces of bread`, `a bar of soap`, `an ear of corn`. Counterparts: `Money ↔ Taka`, `Weight ↔ Kg`, `Traffic ↔ Traffic jam`, `Work ↔ Job / Works (literature)`.',
    shortcutTip: 'No `-s` on `furniture / advice / information / scenery / machinery / traffic / luggage`.',
  },
  {
    id: 'en-ndan-determiners-few-little',
    subject: 'english',
    chapterId: 'noun-determiner-article-number',
    chapterLabel: 'Noun, Determiner, Article & Number',
    formulaTitle: 'Determiners: `Few / Little`, `Only a few / Only a little`, `Fewer / Less` & `Many / Much`',
    coreRule:
      '**Countable Plural**: `few` (almost none), `a few` (some), `the few` (all that few), `only a few`, `fewer`, `many`, `several`, `too few`. **Uncountable**: `little` (hardly any), `a little` (some), `the little` (all that little), `only a little`, `less`, `much`, `a great deal of`, `too much`. **Both**: `some` (+ve/request), `any` (-ve/interrogative), `no` (before Noun), `a lot of / plenty of`.',
    shortcutTip: '`Only` ALWAYS takes `a` (`only a few / only a little`) · Count → `fewer/many` · Uncount → `less/much`.',
  },
  {
    id: 'en-ndan-agreement-det',
    subject: 'english',
    chapterId: 'noun-determiner-article-number',
    chapterLabel: 'Noun, Determiner, Article & Number',
    formulaTitle: 'Determiner Agreement: `The number of` vs `A number of`, `Many a`, `Most of` & `Each/Both`',
    coreRule:
      '`The number of + Plural Noun + Singular Verb (is)` · `A number of + Plural Noun + Plural Verb (are)` · `Many a + Singular Noun + Singular Verb` · `Most of + Determiner (the/my) + Noun` · `Both + Plural` vs `Each/Every + Singular` · `Predeterminer`: `All my / Both the`.',
    shortcutTip: '`The number` → Singular (`is`) · `A number` → Plural (`are`) · `Many a + Sing N + Sing V`.',
  },
  {
    id: 'en-ndan-articles-use',
    subject: 'english',
    chapterId: 'noun-determiner-article-number',
    chapterLabel: 'Noun, Determiner, Article & Number',
    formulaTitle: 'Articles `A / An / The` — Sound Rules, Proper/Nation & Comparative Rules',
    coreRule:
      'Use `a` before Consonant sounds including `U = ইউ` (`a unique case`, `a university`) & `O = ওয়া` (`a one-eyed man`); use `an` before Vowel sounds including silent `H` (`an hour, an honest man`) & abbreviations (`an M.B.A.` vs `a B.B.A.`). Use `the` before rivers (`The Nile`), peoples/nations (`the English`, `The French`), mountain ranges (`The Himalayas`), superlatives (`the longest`), proportional comparatives (`The more... the more`), and `of the two` (`the better of the two`).',
    shortcutTip: 'Check **sound**, not letter (`a one-eyed`, `a unique`, `an M.B.A.`). Single peak/lake/continent → NO `the`.',
  },
  {
    id: 'en-ndan-articles-omission',
    subject: 'english',
    chapterId: 'noun-determiner-article-number',
    chapterLabel: 'Noun, Determiner, Article & Number',
    formulaTitle: 'Omission of Articles (Zero Article Rules)',
    coreRule:
      'No article before: (1) primary-purpose places (`go to hospital/school/church/bed` vs special visit = `the hospital`), (2) uncountable/abstract/material in general (`Gold is precious` vs `The gold of Australia`), (3) languages (`speaks English`), (4) object complements (`elected chairman`), (5) prepositional phrases (`by train, on foot, at dawn`), (6) author+book (`Homer’s Iliad`), meals, games, seasons & interrogative `kind of`.',
    shortcutTip: 'Primary purpose (`hospital` to treat / `church` to pray) → Zero article · Specific/other purpose → `the`.',
  },
  {
    id: 'en-ndan-number-plurals',
    subject: 'english',
    chapterId: 'noun-determiner-article-number',
    chapterLabel: 'Noun, Determiner, Article & Number',
    formulaTitle: 'Number Rules: Unchanged, Latin/Greek Endings & Verb-Agreement Traps',
    coreRule:
      '**Identical Sing/Plural**: `sheep, deer, fish, aircraft, species` (`two pair of jeans`). **Transformations**: `-f/fe → -ves` (`thief→thieves`) vs `-ief/-oof/-rf → +s` (`roofs, beliefs`); Compound head word + `-s` (`fathers-in-law`); `-um → -a` (`ovum→ova, datum→data`); `-us → -i/-es` (`radius→radii, syllabus→syllabi`); `-is → -es` (`crisis→crises, oasis→oases`); `-on → -a` (`criterion→criteria`); `-ex/ix → -ices` (`appendix→appendices`). **Verb Traps**: `scissors/trousers/proceeds/riches` = always Plural; `physics/news/innings` = always Singular; `cattle/clergy/gentry/police/vermin` = look Singular, always Plural.',
    shortcutTip: '`ovum→ova`, `radius` = singular (`agenda/oases/formulae` = plural), `proceeds` = plural, `news/physics` = singular verb.',
  },

  // ======================== BANGLA: SANDHI ========================
  {
    id: 'bn-sandhi-dirgha',
    subject: 'bangla',
    chapterId: 'swar',
    chapterLabel: 'স্বরসন্ধি',
    formulaTitle: 'দীর্ঘ সন্ধি সূত্র: সমস্বরের মিলনে দীর্ঘ রূপ (`অ/আ + অ/আ = আ`, `ই/ঈ = ঈ`, `উ/ঊ = ঊ`)',
    coreRule:
      'একই জাতীয় হ্রস্ব বা দীর্ঘ স্বর মিলিত হয়ে দীর্ঘ স্বর হয়: `অ/আ + অ/আ = আ` (`বিদ্যা+আলয়`), `ই/ঈ + ই/ঈ = ঈ` (`রবি+ইন্দ্র`, `সতী+ঈশ`), `উ/ঊ + উ/ঊ = ঊ` (`মরু+উদ্যান`, `বধূ+উৎসব`)।',
    shortcutTip: 'শব্দের মাঝে `আ-কার`, `ঈ-কার` বা `ঊ-কার` দেখলে সমস্বর বিশ্লেষণ করুন (অর্থপূর্ণ দুটি শব্দ বের করুন)।',
  },
  {
    id: 'bn-sandhi-guna',
    subject: 'bangla',
    chapterId: 'swar',
    chapterLabel: 'স্বরসন্ধি',
    formulaTitle: 'গুণ সন্ধি সূত্র: `অ/আ + ই/ঈ = এ`, `অ/আ + উ/ঊ = ও`, `অ/আ + ঋ = অর্`',
    coreRule:
      'প্রথম পদের শেষে `অ/আ` থাকলে পরের `ই/ঈ` হয়ে যায় **`এ`** (`শুভ+ইচ্ছা=শুভেচ্ছা`), `উ/ঊ` হয়ে যায় **`ও`** (`সূর্য+উদয়=সূর্যোদয়`, `যথা+উচিত=যথোচিত`), এবং `ঋ` হয়ে যায় **`অর্`** (`মহা+ঋষি=মহর্ষি`, `শীত+ঋত=শীতার্ত ব্যতিক্রম`)।',
    shortcutTip: 'মাঝে `ে (এ)` → `অ/আ + ই/ঈ` · `ো (ও)` → `অ/আ + উ/ঊ` · `রেফ (র্)` → `অ/আ + ঋ`।',
  },
  {
    id: 'bn-sandhi-vriddhi',
    subject: 'bangla',
    chapterId: 'swar',
    chapterLabel: 'স্বরসন্ধি',
    formulaTitle: 'বৃদ্ধি সন্ধি সূত্র: `অ/আ + এ/ঐ = ঐ`, `অ/আ + ও/ঔ = ঔ`',
    coreRule:
      'প্রথম পদের শেষে `অ/আ` এবং পরের পদের শুরুতে `এ/ঐ` থাকলে **`ঐ`** হয় (`জন+এক=জনৈক`, `মত+ঐক্য=মতৈক্য`); পরের পদের শুরুতে `ও/ঔ` থাকলে **`ঔ`** হয় (`জল+ওকা=জলৌকা`, `মহা+ঔষধি=মহৌষধি`)।',
    shortcutTip: 'শব্দে `ৈ (ঐ-কার)` দেখলে `অ/আ + এ/ঐ` এবং `ৌ (ঔ-কার)` দেখলে `অ/আ + ও/ঔ` ভাঙুন।',
  },
  {
    id: 'bn-sandhi-yan',
    subject: 'bangla',
    chapterId: 'swar',
    chapterLabel: 'স্বরসন্ধি',
    formulaTitle: 'যণ্ সন্ধি (ফলা সূত্র): `ই/ঈ + ভিন্ন স্বর = য-ফলা`, `উ/ঊ + ভিন্ন স্বর = ব-ফলা`',
    coreRule:
      '`ই/ঈ`-এর পর ভিন্ন স্বর এলে `য-ফলা (্য)` হয় (`অতি+অন্ত=অত্যন্ত`, `ইতি+আদি=ইত্যাদি`, `প্রতি+এক=প্রত্যেক`) এবং `উ/ঊ`-এর পর ভিন্ন স্বর এলে `ব-ফলা (্ব)` হয় (`সু+আগত=স্বাগত`, `অনু+এষণ=অন্বেষণ`)।',
    shortcutTip: 'শব্দে `য-ফলা (্য)` থাকলে পূর্বের ব্যঞ্জনে `ই/ঈ` দিন; `ব-ফলা (্ব)` থাকলে `উ/ঊ` দিন!',
  },
  {
    id: 'bn-sandhi-ayadi',
    subject: 'bangla',
    chapterId: 'swar',
    chapterLabel: 'স্বরসন্ধি',
    formulaTitle: 'অয়াদি সন্ধি সূত্র: `এ/ঐ/ও/ঔ + স্বর = অয়্/আয়্/অব্/আব্`',
    coreRule:
      'মাঝে `য়` বা `ব` ধ্বনি এলে চারটি রূপ মনে রাখুন: `এ + স্বর = অয়্` (`নে+অন=নয়ন`), `ঐ + স্বর = আয়্` (`নৈ+অক=নায়ক`), `ও + স্বর = অব্` (`পো+অন=পবন`), `ঔ + স্বর = আব্` (`পৌ+অক=পাবক`, `নৌ+ইক=নাবিক`)।',
    shortcutTip: '`অয়/অব` → `এ/ও` (এক-কার/ও-কার) · `আয়/আব` → `ঐ/ঔ` (ঐ-কার/ঔ-কার)।',
  },
  {
    id: 'bn-sandhi-1st-3rd',
    subject: 'bangla',
    chapterId: 'byanjan',
    chapterLabel: 'ব্যঞ্জনসন্ধি',
    formulaTitle: 'বর্গীয় ১ম → ৩য় বর্ণ সূত্র: `ক্/চ্/ট্/ত্/প্ + স্বর/ঘোষ = গ্/জ্/ড্/দ্/ব্`',
    coreRule:
      'বর্গের ১ম বর্ণ (`ক্, চ্, ট্, ত্, প্`)-এর পর স্বরধ্বনি বা ঘোষ ব্যঞ্জন থাকলে ১ম বর্ণ নিজের বর্গের ৩য় বর্ণে (`গ্, জ্, ড্/ড়্, দ্, ব্`) পরিণত হয়। যেমন: `দিক্+অন্ত=দিগন্ত`, `অচ্+অন্ত=অজন্ত`, `ষট্+ঋতু=ষড়ঋতু`, `সৎ+উপায়=সদুপায়`, `উৎ+যোগ=উদ্যোগ`।',
    shortcutTip: 'যুক্ত বা মাঝের `গ, জ, ড/ড়, দ, ব` ভাঙার সময় বর্গের ১ম বর্ণ (`ক্, চ্, ট্, ত্/ৎ, প্`) বসান।',
  },
  {
    id: 'bn-sandhi-ta-doubling',
    subject: 'bangla',
    chapterId: 'byanjan',
    chapterLabel: 'ব্যঞ্জনসন্ধি',
    formulaTitle: 'ৎ/দ্ দ্বিত্ব ও রূপান্তর সূত্র: `ৎ + চ/ছ/জ/ঝ/ল/শ/হ → চ্চ/চ্ছ/জ্জ/ল্ল/দ্ধ`',
    coreRule:
      '`ৎ/দ্`-এর পর `চ/ছ` থাকলে `চ্চ/চ্ছ` (`চলৎ+চিত্র`, `উৎ+ছেদ`), `জ/ঝ` থাকলে `জ্জ/জ্ঝ` (`সৎ+জন`, `উৎ+জ্বল`, `কুৎ+ঝটিকা`), `ল` থাকলে `ল্ল` (`উৎ+লাস`), `শ` থাকলে `চ্ছ` (`উৎ+শ্বাস`), এবং `হ` থাকলে `দ্ধ` (`উৎ+হার=উদ্ধার`) হয়।',
    shortcutTip: 'দ্বিত্ব ব্যঞ্জন `চ্চ, চ্ছ, জ্জ, ল্ল` দেখলে প্রথম অক্ষর সরিয়ে `ৎ/দ্` বসান (`উৎ+...` বা `সৎ+...`)।',
  },
  {
    id: 'bn-sandhi-nasikya-ma',
    subject: 'bangla',
    chapterId: 'byanjan',
    chapterLabel: 'ব্যঞ্জনসন্ধি',
    formulaTitle: 'ম্-কার ও নাসিক্য সন্ধি (`ম্ → ং/৫ম বর্ণ` এবং `১,৫ ↔ ৫,৫` সূত্র)',
    coreRule:
      '১) `ম্`-এর পর স্পর্শ/অন্তঃস্থ/উষ্ম বর্ণ এলে `ং` বা বর্গের ৫ম নাসিক্য বর্ণ হয় (`সম্+বাদ=সংবাদ`, `সম্+চয়=সঞ্চয়`, `ভয়ম্+কর=ভয়ঙ্কর`)।\n২) `ৎ/ক্/ট্` ইত্যাদি ১ম বর্ণ + `ন/ম` = নাসিক্য দ্বিত্ব (`উৎ+নতি=উন্নতি`, `জগৎ+নাথ=জগন্নাথ`, `মৃৎ+ময়=মৃণ্ময়`)।',
    shortcutTip: '`ং` বা যুক্ত নাসিক্য (`ঙ্ক, ঞ্চ, ন্ত, ন্ধ`) থাকলে `ম্` দিন; `ন্ন/ন্ম/ণ্ণ/ণ্ম` (৫,৫) হলে ১ম বর্ণ `ৎ` (`১,৫`) দিন!',
  },
  {
    id: 'bn-sandhi-cha-special',
    subject: 'bangla',
    chapterId: 'byanjan',
    chapterLabel: 'ব্যঞ্জনসন্ধি',
    formulaTitle: 'ছ-আগম (`স্বর + ছ = চ্ছ`) ও বিশেষ নিয়মের ব্যঞ্জনসন্ধি (`পরিষ্কার / উত্থান`)',
    coreRule:
      '১) স্বরধ্বনির পর `ছ` থাকলে `চ্ছ` হয় (`এক+ছত্র=একচ্ছত্র`, `প্র+ছদ=প্রচ্ছদ`, `পরি+ছেদ=পরিচ্ছেদ`)।\n২) বিশেষ নিয়মে আগত `স্`/`ষ্`: `সম্+কার=সংস্কার`, `পরি+কার=পরিষ্কার` ও `উৎ+স্থান=উত্থান`, `উৎ+স্থাপন=উত্থাপন`।',
    shortcutTip: 'স্বর+ছ ভাঙলে মাঝের `চ্` বাদ যায় (`পরিচ্ছেদ → পরি+ছেদ`); `সংস্কার/পরিষ্কার`-এ অতিরিক্ত `স্/ষ্` লোপ পায়।',
  },
  {
    id: 'bn-sandhi-visarga-o-ra',
    subject: 'bangla',
    chapterId: 'visarga',
    chapterLabel: 'বিসর্গ ও নিপাতনে সিদ্ধ',
    formulaTitle: 'বিসর্গ → ও-কার এবং র/রেফ (`অঃ + ঘোষ = ও`, `ইঃ/উঃ + ঘোষ/স্বর = র্ / দীর্ঘ ঈ`)',
    coreRule:
      '১) `অঃ`-এর পর ঘোষ ধ্বনি (`গ, জ, দ, ধ, ব, ম, য, র, ল, হ`) এলে বিসর্গ **`ও-কার`** হয় (`মনঃ+হর=মনোহর`, `তপঃ+বন=তপোবন`, `তিরঃ+ধান=তিরোধান`)।\n২) `ইঃ/উঃ`-এর পর স্বর/ঘোষ এলে বিসর্গ **`র্/রেফ`** হয় (`দুঃ+যোগ=দুর্যোগ`, `নিঃ+আকার=নিরাকার`), আর `র` পরে থাকলে বিসর্গ লোপ পেয়ে `ই` দীর্ঘ `ঈ` হয় (`নিঃ+রস=নীরস`, `নিঃ+রোগ=নীরোগ`)।',
    shortcutTip: '`নীরব/নীরস/নীরোগ`-এ সর্বদা দীর্ঘ `ঈ`-কার ও বিসর্গ (`নিঃ+র...`); `মনো-/তপো-/যশো-` মানে `ঃ` → `ও`।',
  },
  {
    id: 'bn-sandhi-visarga-shish',
    subject: 'bangla',
    chapterId: 'visarga',
    chapterLabel: 'বিসর্গ ও নিপাতনে সিদ্ধ',
    formulaTitle: 'বিসর্গ → শিষ ধ্বনি (`ঃ + চ/ছ = শ্চ`, `ঃ + ক/ট/প = ষ্ক/ষ্ট/ষ্প`, `ঃ + ত/থ = স্ত`)',
    coreRule:
      'বিসর্গের পরে অঘোষ ধ্বনি থাকলে: `চ/ছ` → **`শ্`** (`নিঃ+চয়=নিশ্চয়`, `দুঃ+চরিত্র=দুশ্চরিত্র`); `ক/খ/ট/প/ফ` → **`ষ্`** (`ধনুঃ+টঙ্কার=ধনুষ্টঙ্কার`, `নিঃ+ফল=নিষ্ফল`, `চতুঃ+পদ=চতুষ্পদ`); `ত/থ` → **`স্`** (`মনঃ+তাপ=মনস্তাপ`, `নমঃ+কার=নমস্কার`, `ইতঃ+তত=ইতস্তত`)।',
    shortcutTip: 'যুক্ত `শ্চ, ষ্ক, ষ্ট, ষ্প, স্ত, স্ক` ভাঙার সময় `শ/ষ/স` উঠিয়ে সেখানে বিসর্গ (`ঃ`) বসিয়ে দিন।',
  },
  {
    id: 'bn-sandhi-nipatone-bangla',
    subject: 'bangla',
    chapterId: 'visarga',
    chapterLabel: 'বিসর্গ ও নিপাতনে সিদ্ধ',
    formulaTitle: 'নিপাতনে সিদ্ধ সন্ধি, খাঁটি বাংলা সন্ধি ও মৌলিক তত্ত্ব (সন্ধির প্রকারভেদ)',
    coreRule:
      '১) **নিপাতনে সিদ্ধ স্বরসন্ধি**: `কুল+অটা=কুলটা`, `গো+অক্ষ=গবাক্ষ`, `অন্য+অন্য=অন্যান্য`, `প্র+ঊঢ়=প্রৌঢ়`, `স্ব+ইরিণী=স্বৈরিণী`, `রক্ত+ওষ্ঠ=রক্তোষ্ঠ`, `অক্ষ+ঊহিনী=অক্ষৌহিণী`।\n২) **নিপাতনে সিদ্ধ ব্যঞ্জনসন্ধি**: `আ+চর্য=আশ্চর্য`, `পতৎ+অঞ্জলি=পতঞ্জলি`, `গো+পদ=গোষ্পদ`, `ষট্+দশ=ষোড়শ`, `বন+পতি=বনস্পতি`, `তৎ+কর=তস্কর`, `বৃহৎ+পতি=বৃহস্পতি`।\n৩) **খাঁটি বাংলা সন্ধি** ২ প্রকার (স্বর ও ব্যঞ্জন; বিসর্গ সন্ধি নেই); যেমন `ছেলে+আমি=ছেলেমি`।',
    shortcutTip: 'বিসিএস ও ব্যাংকের ফেভারিট ব্যতিক্রম লিস্ট: `কুলটা, গবাক্ষ, প্রৌঢ়, অন্যান্য, আশ্চর্য, পতঞ্জলি, গোষ্পদ, ষোড়শ, ভাস্কর`।',
  },

  // ======================== MATH: EXPONENT (MATH + BANK MATH) ========================
  {
    id: 'math-zero-power',
    subject: 'math',
    chapterId: 'math-exponent',
    chapterLabel: 'সূচক ও লগারিদম (Math)',
    formulaTitle: 'Zero & Identity Power Law: $a^0 = 1\\ (a \\neq 0)$',
    coreRule:
      'যেকোনো অশূন্য সংখ্যা বা রাশির পাওয়ার $0$ হলে তার মান সর্বদা $1$ হয়: $a^0 = 1\\ (a \\neq 0)$। তবে $0^0$ অসংজ্ঞায়িত (indeterminate)।',
    shortcutTip: 'ব্র্যাকেটের ভেতরে যাই থাকুক (অশূন্য হলে), বাইরে পাওয়ার $^0$ দেখলেই মান $= 1$ বসান।',
  },
  {
    id: 'math-product-quotient',
    subject: 'math',
    chapterId: 'math-exponent',
    chapterLabel: 'সূচক ও লগারিদম (Math)',
    formulaTitle: 'Product & Quotient Laws: $a^m \\cdot a^n = a^{m+n},\\ \\frac{a^m}{a^n} = a^{m-n}$',
    coreRule:
      'ভিত্তি (Base) এক হলে **গুণের** সময় পাওয়ার **যোগ** হয় ($a^m \\cdot a^n = a^{m+n}$) এবং **ভাগের** সময় পাওয়ার **বিয়োগ** হয় ($a^m \\div a^n = a^{m-n}$)। ভিত্তি এক না হলে প্রাইম ফ্যাক্টরে ($4=2^2, 9=3^2, 1000=10^3$) ভেঙে নিন।',
    shortcutTip: 'Same Base + Multiply → Add powers · Same Base + Divide → Subtract powers.',
  },
  {
    id: 'math-power-negative',
    subject: 'math',
    chapterId: 'math-exponent',
    chapterLabel: 'সূচক ও লগারিদম (Math)',
    formulaTitle: 'Power of Power & Negative Exponent: $(a^m)^n = a^{mn},\\ a^{-n} = \\frac{1}{a^n}$',
    coreRule:
      '১) ব্র্যাকেটের ভেতর-বাইরের পাওয়ার সরাসরি গুণ হয়: $(a^m)^n = a^{mn}$।\n২) ঋণাত্মক সূচক ভগ্নাংশকে উল্টে দেয়: $a^{-n} = \\frac{1}{a^n}$ এবং $\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$।',
    shortcutTip: 'নেগেটিভ পাওয়ার পজিটিভ করতে ভগ্নাংশ লব-হর উল্টে দিন: $(125/27)^{-2/3} = (27/125)^{2/3} = (3/5)^2$।',
  },
  {
    id: 'math-radical-fractional',
    subject: 'math',
    chapterId: 'math-exponent',
    chapterLabel: 'সূচক ও লগারিদম (Math)',
    formulaTitle: 'Radical & Fractional Index: $\\sqrt[n]{a^m} = a^{\\frac{m}{n}}$',
    coreRule:
      'রুট চিহ্নের বাম পাশের অর্ডার $n$ সূচকের হরে (denominator) চলে যায়: $\\sqrt{a} = a^{1/2}$, $\\sqrt[3]{a} = a^{1/3}$, $\\sqrt[n]{a^m} = a^{m/n}$। ক্রমিক রুট থাকলে পাওয়ারগুলো গুণ হয়: $\\sqrt[3]{\\sqrt[3]{a^3}} = (a^3)^{\\frac{1}{3}\\cdot\\frac{1}{3}}$।',
    shortcutTip: 'ভেতরের পাওয়ার উপরে (লব), রুটের সংখ্যা নিচে (হর): $\\sqrt[n]{a^m} \\to a^{m/n}$।',
  },
  {
    id: 'math-sum-identical',
    subject: 'math',
    chapterId: 'math-exponent',
    chapterLabel: 'সূচক ও লগারিদম (Math)',
    formulaTitle: 'Sum of Identical Powers: $\\underbrace{a^x + a^x + \\dots + a^x}_{k\\text{ times}} = k \\cdot a^x$',
    coreRule:
      'একই সূচকীয় পদ $k$ বার যোগ হলে সরাসরি $k \\times a^x$ লিখুন। যদি $k = a$ হয়, তবে ফল হবে $a \\cdot a^x = a^{x+1}$। যেমন: $3^{10}+3^{10}+3^{10} = 3 \\cdot 3^{10} = 3^{11}$; $2^x+2^x+2^x+2^x = 4 \\cdot 2^x = 2^{x+2}$।',
    shortcutTip: 'কয়টি একই পদ যোগ আছে তা গুনুন ($k$) → সরাসরি $k \\cdot a^x$ লিখে ভিত্তি মিলিয়ে দিন!',
  },
  {
    id: 'math-eq-same-base',
    subject: 'math',
    chapterId: 'math-exponent',
    chapterLabel: 'সূচক ও লগারিদম (Math)',
    formulaTitle: 'Exponential Equation (Equal Base): $a^x = a^y \\implies x = y$',
    coreRule:
      'উভয় পাশের ভিত্তি (base) সমান বানাতে পারলে পাওয়ারগুলো সমান ধরা যায়: $a^{f(x)} = a^{g(x)} \\implies f(x) = g(x)$ ($a > 0, a \\neq 1$)। বিপরীত ভগ্নাংশ থাকলে $(\\frac{b}{a})^p = (\\frac{a}{b})^{-p}$ করে ভিত্তি এক করুন।',
    shortcutTip: '৪/৮/১৬/৩২ → base $2$; ৯/২৭/৮১ → base $3$; ২৫/১২৫ → base $5$ বানিয়ে শুধু পাওয়ার সমান করুন।',
  },
  {
    id: 'math-eq-cyclic-alt',
    subject: 'math',
    chapterId: 'bank-math-exponent',
    chapterLabel: 'Bank Math · Exponent',
    formulaTitle: 'Equal Exponent ($a^x = b^x \\implies x = 0$) & Cyclic Chain ($a^x=b, b^y=c, c^z=a \\implies xyz=1$)',
    coreRule:
      '১) ভিত্তি ভিন্ন ($a \\neq b$) কিন্তু পাওয়ার এক হলে ($a^p = b^p$), অবশ্যই পাওয়ার $p = 0$।\n২) চক্রীয় সূচক: $a^x = b, b^y = c, c^z = a \\implies xyz = 1$ এবং $x=y^a, y=z^b, z=x^c \\implies abc = 1$।\n৩) $p^x = q^y = r^z = k$ ও $q^2 = pr$ হলে $\\frac{1}{x} + \\frac{1}{z} = \\frac{2}{y}$।',
    shortcutTip: 'ভিন্ন ভিত্তি + সমান পাওয়ার → পাওয়ার $= 0$। চক্রীয় শিকল ($a \\to b \\to c \\to a$) দেখলেই গুণফল $= 1$।',
  },
  {
    id: 'math-factor-quadratic',
    subject: 'math',
    chapterId: 'math-exponent',
    chapterLabel: 'সূচক ও লগারিদম (Math)',
    formulaTitle: 'Factoring $a^{n+k} \\pm c \\cdot a^n$ & Quadratic Form ($a^{2x} - k \\cdot a^x + c = 0$)',
    coreRule:
      '১) ভগ্নাংশে যোগ-বিয়োগ থাকলে সবচেয়ে ছোট পাওয়ার ($a^n$ বা $a^{n-1}$) কমন নিলে চলক কেটে সংখ্যা থাকে।\n২) $a^x + a^{k-x} = M$ বা $4^x - 3\\cdot 2^{x+2} + 32 = 0$ ধরনের সমীকরণে $a^x = p$ ধরে দ্বিঘাত সমীকরণ বা অপশন টেস্ট করুন।',
    shortcutTip: 'সবচেয়ে ছোট সূচক কমন নিন অথবা অপশন থেকে $x$-এর মান বসিয়ে ৫ সেকেন্ডে যাচাই করুন!',
  },
  {
    id: 'math-bank-digits-growth',
    subject: 'math',
    chapterId: 'bank-math-exponent',
    chapterLabel: 'Bank Math · Exponent',
    formulaTitle: 'Units Digit / Remainder Cycle, Bacteria Growth & Scientific Notation',
    coreRule:
      '১) **Units digit / Remainder**: $3^n$-এর একক অঙ্ক প্রতি ৪ ঘাতে পুনরাবৃত্ত হয় ($3,9,7,1$) এবং $3^4 = 81 \\equiv 1 \\pmod 5$।\n২) **Growth**: প্রতি $t$ সময়ে দ্বিগুণ হলে মোট সংখ্যা $= N_0 \\times 2^{\\text{intervals}}$।\n৩) **Scientific Notation**: দশমিক বাম/ডান সরিয়ে $10^k$ ঘাত মিলিয়ে নিন।',
    shortcutTip: 'পাওয়ারকে $4$ দিয়ে ভাগ করে ভাগশেষ নিন (ভাগশেষ $0$ হলে পাওয়ার $4$ ধরুন)।',
  },
  // ======================== MATH: সূচক · লগারিদম (LOGARITHM) ========================
  {
    id: 'math-log-def-domain',
    subject: 'math',
    chapterId: 'math-logarithm',
    chapterLabel: 'Math · লগারিদম',
    formulaTitle: 'Definition, Domain & Special Logs: $\\log_{a} 1 = 0,\\ \\log_{a} a = 1\\ (a > 0, a \\neq 1)$ & $1 \\leq a < 10$',
    coreRule:
      '১) শুধু ধনাত্মক সংখ্যার লগারিদম আছে; $\\log_{a} 1 = 0$ এবং $\\log_{a} a = 1$ তখনই বৈধ যখন $a > 0$ এবং $a \\neq 1$।\n২) সাধারণ লগের ভিত্তি $10$; বৈজ্ঞানিক আকার $a \\times 10^n$-এর শর্ত হলো $1 \\leq a < 10$।',
    shortcutTip: 'Base ও মান সমান = $1$, মান $1$ হলে = $0$; বৈজ্ঞানিক রূপে $1 \\leq a < 10$।',
  },
  {
    id: 'math-log-product-quotient',
    subject: 'math',
    chapterId: 'math-logarithm',
    chapterLabel: 'Math · লগারিদম',
    formulaTitle: 'Product, Quotient & Power Rules: $\\log_{a}(MN)$, $\\log_{a}(M/N)$, $\\log_{a} M^r = r\\log_{a} M$',
    coreRule:
      '১) **যোগ ↔ গুণ**: $\\log_{a} M + \\log_{a} N = \\log_{a}(MN)$।\n২) **বিয়োগ ↔ ভাগ**: $\\log_{a} M - \\log_{a} N = \\log_{a}\\left(\\frac{M}{N}\\right)$।\n৩) **পাওয়ার সূত্র**: $n\\log_{a} M = \\log_{a} M^n$ — আগে সহগ পাওয়ার হিসেবে ভেতরে ঢুকিয়ে তবেই গুণ/ভাগ একত্র করুন।',
    shortcutTip: 'যোগ থাকলে ভেতরের মানগুলো গুণ, বিয়োগ থাকলে ভাগ; শুরুতে কোনো সংখ্যা থাকলে সেটিকে পাওয়ার বানান!',
  },
  {
    id: 'math-log-same-base-eval',
    subject: 'math',
    chapterId: 'math-logarithm',
    chapterLabel: 'Math · লগারিদম',
    formulaTitle: 'Matching Base Evaluation: $\\log_{a}(a^k) = k$, Roots ($\\sqrt[n]{a}$) & Decimal Logs',
    coreRule:
      'ভিত্তিমূল (base)-কে অপরিবর্তিত রেখে ওপরের সংখ্যাটিকে ঐ ভিত্তির ঘাতে রূপান্তর করুন:\n• $\\log_{2} 8 = \\log_{2} 2^3 = 3$ | $\\log_{3}\\frac{1}{9} = \\log_{3} 3^{-2} = -2$\n• $\\log_{\\sqrt{2}} 16 = \\log_{\\sqrt{2}}(\\sqrt{2})^8 = 8$ | $\\log_{5}(\\sqrt[3]{5}\\cdot\\sqrt{5}) = \\log_{5} 5^{5/6} = \\frac{5}{6}$।',
    shortcutTip: 'ভিত্তিমূল ও ওপরের ভিত্তি মিলে গেলেই দুটো বাদ — কেবল পাওয়ারটিই সরাসরি উত্তর!',
  },
  {
    id: 'math-log-convert-exp',
    subject: 'math',
    chapterId: 'math-logarithm',
    chapterLabel: 'Math · লগারিদম',
    formulaTitle: 'Log ↔ Exponent Conversion ($\\log_{a} M = x \\iff a^x = M$) to Find Base or Value',
    coreRule:
      '$\\log$ সমীকরণে যেকোনো অজানা রাশি (base $x$ বা মান $M$) বের করতে পাওয়ার ও মান স্থান বদল করে $\\log$ তুলে দিন:\n$\\log_{x} M = p \\implies x^p = M$। তারপর উভয় পাশে সমান পাওয়ার বানিয়ে base নির্ণয় করুন ($x^4 = 324 = (3\\sqrt{2})^4 \\implies x = 3\\sqrt{2}$)।',
    shortcutTip: 'সবচেয়ে জরুরি কৌশল: নিচের base-এর ওপর ডানপাশের সংখ্যাটি পাওয়ার বসিয়ে $\\log$-এর মানের সমান লিখুন!',
  },
  {
    id: 'math-log-algebraic-eq',
    subject: 'math',
    chapterId: 'math-logarithm',
    chapterLabel: 'Math · লগারিদম',
    formulaTitle: 'Log Equations, $a^{\\log_{a} b} = b$, Nested Logs & Series ($\\log a + \\log a^2 + \\dots$)',
    coreRule:
      '১) সমীকরণের উভয় পাশে একক $\\log$ তৈরি করে $\\log$ বাদ দিন ($1 = \\log_{10} 10$ বসিয়ে নিন)।\n২) $a^{\\log_{a} b} = b$ এবং $\\log a + \\log a^2 + \\dots + \\log a^n = \\frac{n(n+1)}{2}\\log a$।\n৩) ভেতর থেকে ধাপে ধাপে $\\log_{a} a = 1$ প্রয়োগ করে নেস্টেড লগ ভাঙুন।',
    shortcutTip: '১-কে $\\log_{10} 10$ ধরে দুই পাশে $\\log$ কাটা যায়; আর $a^{\\log_{a} b}$ দেখলেই সরাসরি $b$ বসান!',
  },
  {
    id: 'math-log-base-change',
    subject: 'math',
    chapterId: 'math-logarithm',
    chapterLabel: 'Math · লগারিদম',
    formulaTitle: 'Base-Change Identity & Chain Product: $\\log_{a} b \\times \\log_{b} a = 1$',
    coreRule:
      '১) $\\log_{a} b \\times \\log_{b} a = 1$ এবং $\\log_{a} b \\times \\log_{b} c \\times \\log_{c} a = 1$।\n২) রুট-ভিত্তি থাকলে ($\\log_{\\sqrt{a}} b$): মানকে বর্গমূলের বর্গে সাজান ($b = (\\sqrt{b})^2$), তাতে প্রতিটি পদ থেকে গুণফল $2$ বের হয়ে আসে ($2\\times 2\\times 2 = 8$)।',
    shortcutTip: 'চক্রীয় লগ গুণফল ($a\\to b\\to c\\to a$) সাধারণ ভিত্তি হলে $1$, আর $\\sqrt{\\text{base}}$ হলে প্রতি পদে $2$ গুণ!',
  },

  // ======================== MENTAL ABILITY: CODING & BLOOD ========================
  {
    id: 'ma-coding-reverse',
    subject: 'mental-ability',
    chapterId: 'mental-coding',
    chapterLabel: 'Coding & Decoding',
    formulaTitle: 'Mirror / Reverse Alphabet Formula: $A \\leftrightarrow Z,\\ \\text{Pos} + \\text{Rev} = 27$',
    coreRule:
      'ইংরেজি বর্ণমালার বিপরীত জোড়া বের করতে মোট $27$ থেকে অবস্থান বিয়োগ করুন: $\\text{Reverse}(L) = 27 - \\text{Pos}(L)$। যেমন $A(1) \\leftrightarrow Z(26)$, $C(3) \\leftrightarrow X(24)$, $E(5) \\leftrightarrow V(22)$। বিপরীত দিক থেকে লিখলে `SUN = 8+6+13 = 27` হয়।',
    shortcutTip: 'মনে রাখার সূত্র: `AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN` — প্রতি জোড়ার যোগফল $= 27$।',
  },
  {
    id: 'ma-coding-shift',
    subject: 'mental-ability',
    chapterId: 'mental-coding',
    chapterLabel: 'Coding & Decoding',
    formulaTitle: 'Letter Shift Coding ($+n / -n$ Constant, Alternating $\\pm n$) & Word Reversal',
    coreRule:
      '১) **Constant Shift**: প্রতিটি বর্ণ সমান ধাপে সরে (`GAMES → HBNFT` এ $+1$, `TEACHER → VGCEJGT` এ $+2$, `TABLE → WDEOH` এ $+3$, `AWAKE → ZVZJD` এ $-1$)।\n২) **Alternating / Custom Shift**: জোড়-বিজোড় বা স্বর-ব্যঞ্জনে আলাদা গ্যাপ (`+2, -2` বা Vowel $+1$, Consonant $-1$)।\n৩) **Reversal / Pair Swap**: পুরো শব্দ বা জোড়ায় অক্ষর উল্টানো (`APPLE → ELPPA`, `COMPUTER → OCPMTURE`)।',
    shortcutTip: 'প্রথমে ১ম ও শেষ অক্ষরের গ্যাপ দেখুন; শব্দ উল্টে গেছে কি না তা আগে চেক করুন।',
  },
  {
    id: 'ma-coding-direct-sub',
    subject: 'mental-ability',
    chapterId: 'mental-coding',
    chapterLabel: 'Coding & Decoding',
    formulaTitle: 'Direct Letter-to-Digit / Symbol Substitution (Cross-Match Mapping)',
    coreRule:
      'প্রশ্নে এক বা একাধিক শব্দের পাশে কোড নম্বর দেওয়া থাকলে প্রতিটি বর্ণের নিচে ঠিক সেই অবস্থানের অঙ্কটি নির্দিষ্ট থাকে (যেমন `PLAY = 8123`, `RHYME = 49367` হলে `M=6, A=2, L=1, E=7 → MALE = 6217`)। একাধিক শব্দে কমন অক্ষর মিলিয়ে মান নিশ্চিত করুন।',
    shortcutTip: 'বর্ণক্রমের ($A=1$) সাথে না মিললে সরাসরি প্রদত্ত শব্দ থেকেই অক্ষর-সংখ্যা জোড়া বসিয়ে দিন।',
  },
  {
    id: 'ma-coding-pos-math',
    subject: 'mental-ability',
    chapterId: 'mental-coding',
    chapterLabel: 'Coding & Decoding',
    formulaTitle: 'Alphabet Position Arithmetic ($A=1 \\dots Z=26$): Concatenation, Sum, Double & Product',
    coreRule:
      '$A=1, B=2 \\dots Z=26$ ধরে ৪ ধরনের কোড আসে:\n১) **সরাসরি অবস্থান বসানো**: `INDIA → 9-14-4-9-1`।\n২) **অবস্থানের যোগফল**: `KITE = 11+9+20+5 = 45`।\n৩) **দ্বিগুণ করে যোগ**: `Z=52, ACT=48` ($2 \\times$ যোগফল)।\n৪) **গুণফল**: `BC = 2×3 = 6, CD = 3×4 = 12`।',
    shortcutTip: '`EJOTY = 5, 10, 15, 20, 25` মুখস্থ রাখলে যেকোনো অক্ষরের মান ১ সেকেন্ডে বের হবে।',
  },
  {
    id: 'ma-coding-series-dir',
    subject: 'mental-ability',
    chapterId: 'mental-coding',
    chapterLabel: 'Coding & Decoding',
    formulaTitle: 'Alphabet Gap Series & Left/Right Counting Formula',
    coreRule:
      '১) **Left/Right Shift**: একই দিক থেকে একই দিক (বাম→বাম বা ডান→ডান) হলে **বিয়োগ**; বিপরীত দিক (বাম→ডান বা ডান→বাম) হলে **যোগ**। ডান দিক থেকে $k$-তম মানে বাম দিক থেকে $(27 - k)$-তম।\n২) **Letter Series**: ধাপগুলোর ব্যবধান ($+1,+2,+3\\dots$ বা ডাবল সিরিজ `JE, LH, OL, SQ`) দেখে পরবর্তী অক্ষর বের করুন।',
    shortcutTip: 'Same direction = Subtract · Opposite direction = Add · From Right = $27 - \\text{Pos}$।',
  },
  {
    id: 'ma-coding-word-bangla',
    subject: 'mental-ability',
    chapterId: 'mental-coding',
    chapterLabel: 'Coding & Decoding',
    formulaTitle: 'Word Formation (`Possible / Not Possible`) & বাংলা বর্ণমালার ক্রম',
    coreRule:
      '১) **Word Formation**: প্রদত্ত মূল শব্দের অক্ষরগুলো গুনে অপশনের কোনো শব্দে বাড়তি বা অনুপস্থিত অক্ষর (`E, U, R, O` ইত্যাদি) আছে কি না যাচাই করুন।\n২) **বাংলা বর্ণমালা**: ১১ স্বরবর্ণ + ৩৯ ব্যঞ্জনবর্ণ = ৫০টি; স্পর্শ বর্ণের ৫ বর্গ ও অভিধানের বর্ণানুক্রম (`ক → ক্ষ → খ ...`) অনুসরণ করুন।',
    shortcutTip: 'Word Formation প্রশ্নে অপশনের প্রতিটি শব্দের ব্যতিক্রমী বর্ণ (যেমন `E` বা `U`) মূল শব্দে আছে কি না আগে খুঁজুন।',
  },
  {
    id: 'ma-blood-tree',
    subject: 'mental-ability',
    chapterId: 'mental-blood',
    chapterLabel: 'Blood Relation',
    formulaTitle: 'Generation Family Tree (`P → Q → R`: Father, Grandfather, Aunt, Uncle, In-Laws)',
    coreRule:
      'প্রজন্ম অনুযায়ী ওপর-নিচ (`↑` বাবা/মা, `↑↑` দাদা/নানা, `↔` ভাই/বোন/স্বামী-স্ত্রী, `↓` সন্তান) ছক এঁকে পুরুষকে `(+)` এবং নারীকে `(-)` চিহ্ন দিয়ে সম্পর্ক স্থাপন করুন।',
    shortcutTip: 'পিতার ভাই = চাচা, মায়ের বাবা = নানা, বোনের স্বামী/স্ত্রীর মা = শাশুড়ি — ধাপে ধাপে ওপর-নিচে সাজান।',
  },
  {
    id: 'ma-blood-pointing',
    subject: 'mental-ability',
    chapterId: 'mental-blood',
    chapterLabel: 'Blood Relation',
    formulaTitle: 'Pointing / Self-Reference Chain ("আমার দাদার/বাবার একমাত্র পুত্র...")',
    coreRule:
      'বক্তার কথাগুলো পেছন দিক থেকে ভেঙে নিজের ওপর বসিয়ে নিন: `আমার দাদার/পিতামহের একমাত্র পুত্র` = **আমার বাবা**; `আমার বাবার একমাত্র পুত্র` (বক্তা পুরুষ হলে) = **আমি নিজে**। তারপর বাকি অংশ জুড়ে সম্পর্ক বের করুন।',
    shortcutTip: '"My father\'s only son / দাদার একমাত্র পুত্র" দেখলেই নিজের/বাবার স্থানে বসিয়ে উল্টো দিক থেকে পড়ুন।',
  },
  {
    id: 'ma-blood-headcount',
    subject: 'mental-ability',
    chapterId: 'mental-blood',
    chapterLabel: 'Blood Relation',
    formulaTitle: 'Joint Family Headcount Formula (অতিরিক্ত স্ত্রী/বউ বাদ না দেওয়ার সূত্র)',
    coreRule:
      'যৌথ পরিবারের মোট সদস্য বা মোট মহিলা বের করতে প্রতিটি স্তর আলাদা যোগ করুন:\n**মোট সদস্য** = বাবা-মা ($2$) + বিবাহিত পুত্র + **পুত্রদের স্ত্রী/বউ (প্রত্যেক বিবাহিত পুত্রের জন্য $1$)** + অবিবাহিত কন্যা + নাতি-নাতনি (+ বক্তা কক্ষে থাকলে $+1$)।\n**মোট মহিলা** = মা ($1$) + পুত্রবধূ + অবিবাহিত কন্যা + নাতনি।',
    shortcutTip: 'সবচেয়ে বড় ভুল হয় বিবাহিত পুত্রদের স্ত্রীদের (বউ) গুনতে ভুলে যাওয়া — প্রতিটি দম্পতিতে অবশ্যই ২ জন!',
  },
  {
    id: 'ma-blood-ambiguity',
    subject: 'mental-ability',
    chapterId: 'mental-blood',
    chapterLabel: 'Blood Relation',
    formulaTitle: 'Gender Ambiguity & Reverse Relation Trap (`অনির্ণেয় / কোনোটিই নয়`)',
    coreRule:
      '১) কোনো ব্যক্তির **লিঙ্গ (ছেলে না মেয়ে)** অজানা থাকলে চাচা/ফুফু, মামা/খালা বা পুরুষ সদস্যের নির্দিষ্ট সংখ্যা নির্ণয় করা যায় না → উত্তর হয় **`অনির্ণেয় / কোনোটিই নয়`**।\n২) `ক, খ-এর মাতা কিন্তু খ, ক-এর কন্যা নয়` → তাহলে খ অবশ্যই **পুত্র**!',
    shortcutTip: '"...কন্যা নয়" মানেই পুত্র! আর কারও লিঙ্গ বলা না থাকলে `অনির্ণেয় / কোনোটিই নয়` অপশন সতর্কভাবে যাচাই করুন।',
  },
];

function classifyEnglishPreposition(item: StudyMcqItem): string {
  const q = item.question.toLowerCase();
  const ans = (item.options[item.correctIndex] || '').toLowerCase().trim();
  const exp = (item.explanation || '').toLowerCase();

  // Time markers
  if (
    /\b(since|until)\b/.test(ans) ||
    /5 pm|9:30 am|late night|last june|2015|prehistoric|watch/.test(q) ||
    exp.includes('time') ||
    exp.includes('clock')
  ) {
    return 'en-prep-time';
  }

  // Phrasal verbs & multi-word idioms
  if (
    /go through|hanker after|get along|bump into|come by|cut off|put in for|set themselves|cry over|call on|parted|keep clear|above suspicion|on the ground|by dint|owing to|come ___|hanker ___|bumped ___|gets ___|cut ___|cry ___|called ___|parted ___|clear ___/.test(
      q + ' ' + exp
    ) ||
    ans === 'through' ||
    ans === 'after' ||
    ans === 'off' ||
    ans === 'by dint' ||
    ans === 'on the ground of' ||
    ans === 'above'
  ) {
    return 'en-prep-phrasal-idioms';
  }

  // Distribution & spatial prepositions
  if (
    /\b(between|among|three or more|below|under|around|along|into|over|upon)\b/.test(ans) ||
    ans.startsWith('between') ||
    ans.startsWith('up,') ||
    ans.startsWith('on, of') ||
    /between|among|floorboards|mountains|bank of the river|frontier|airplanes|village of|boundary|under the chair/.test(
      q + ' ' + exp
    )
  ) {
    return 'en-prep-space-dist';
  }

  // For collocations
  if (
    /\bfor\b/.test(ans) ||
    /admired|compensate|bound|distaste|passion|suitable|apologize/.test(q + ' ' + exp)
  ) {
    return 'en-prep-for';
  }

  // At collocations
  if (
    /\bat\b/.test(ans) ||
    /good ___|skilled|quick|surprised|astonished|alarmed|connives|arrived ___ a decision|such a price|great speed/.test(
      q + ' ' + exp
    )
  ) {
    return 'en-prep-at';
  }

  // Of collocations
  if (
    /\bof\b/.test(ans) ||
    /accused|absolved|ashamed|devoid|repent|approve|availed|consists|made ___ gold|assurance|inform|dint|learnt|source|cause|dispose/.test(
      q + ' ' + exp
    )
  ) {
    return 'en-prep-of';
  }

  // To collocations
  if (
    /\bto\b/.test(ans) ||
    /prefer|inferior|accustomed|adhere|conform|indifferent|blind|antipathy|hindrance|key ___ success|agreed to|credit|credited|indulgent|clings|appropriate|adapt|introduced|true ___|ripe ___|deployed/.test(
      q + ' ' + exp
    )
  ) {
    return 'en-prep-to';
  }

  // In / On / With / About
  return 'en-prep-in-on-with-about';
}

function classifyEnglishSentence(item: StudyMcqItem): string {
  const text = (
    item.question +
    ' ' +
    (item.options[item.correctIndex] || '') +
    ' ' +
    (item.explanation || '')
  ).toLowerCase();

  // Identification questions ("is an example of", "Which one is a simple/complex/compound sentence")
  if (
    /this sentence is|what type of sentence|what kind of sentence|is a simple|is a complex|is a compound|example of a|all the following sentences are compound|identify the compound|identify the complex|which is a simple|which one is a complex|which one is a compound|which is a compound|which of the following sentences is a simple|which of the following is a compound|a simple sentence has|a simple sentence consists|a complex sentence|a compound sentence|pattern of '/.test(
      item.question.toLowerCase()
    )
  ) {
    if (/optative|assertive/.test(text)) return 'en-sent-mood-structure';
    return 'en-sent-identify-type';
  }

  if (/though|although|in spite of|despite|\bbut\b/.test(text) && /poor|rich|old|weak|strong|tried|poverty|riches/.test(text)) {
    return 'en-sent-contrast';
  }
  if (/though|although|in spite of|despite/.test(text)) {
    return 'en-sent-contrast';
  }

  if (/too\s+\w+\s+to|so\s+\w+\s+that|enough to/.test(text)) {
    return 'en-sent-too-so';
  }

  if (/no sooner|none but|nothing but|never|not immortal|not a foolish|best boy|prettiest|gained without|negative form|into negative|make it negative|positive form/.test(text)) {
    return 'en-sent-aff-neg-degree';
  }

  if (/unless|without|failure to|or you will|or he will|move or die|do or die|if .* not/.test(text)) {
    return 'en-sent-neg-condition';
  }

  if (/\bif\b|by moving|helping me|in case of your helping|and die|and you will|work hard and/.test(text)) {
    return 'en-sent-pos-condition';
  }

  if (/so that|in order that|in order to|to seek a job|sought a job|spare|work hard to|shine in life|ailing/.test(text)) {
    return 'en-sent-purpose';
  }

  if (/because|since|as the|being very hot|owing to|on account of|illness/.test(text)) {
    return 'en-sent-reason';
  }

  if (/having |when |after |shutting|going|spring|went away|went home|sun having|rose|dispersed/.test(text)) {
    return 'en-sent-time-participle';
  }

  if (/who |which |that |rolling stone|knitting needle|native village|fittest|maker of his own|health which is|book that/.test(text)) {
    return 'en-sent-relative-clause';
  }

  if (/what |why |confess|admitted|guilt|innocent|father's name|your name|her name|silence|beyond doubt|certainly|unfortunately|wish me|wants me/.test(text)) {
    return 'en-sent-noun-clause';
  }

  return 'en-sent-mood-structure';
}

function classifyGerundParticiple(item: StudyMcqItem): string {
  const num = item.number;
  const text = (
    item.question +
    ' ' +
    (item.options[item.correctIndex] || '') +
    ' ' +
    (item.explanation || '')
  ).toLowerCase();

  if ([1, 2, 3, 4, 5, 27, 28, 29, 30, 31, 32, 33, 112].includes(num)) {
    return 'en-gp-definition';
  }
  if (
    /verbal noun|the \+ |launching of|writing of/.test(text) ||
    /participial preposition|regarding|following the wedding/.test(text) ||
    [69, 70, 71, 72, 73, 74, 75, 76].includes(num)
  ) {
    return 'en-gp-verbal-noun-prep';
  }
  if ([6, 7, 8, 9, 10, 11, 83, 85, 86, 88, 89, 91, 94, 100, 107, 108, 118, 122].includes(num)) {
    return 'en-gp-subject';
  }
  if ([12, 13, 14, 15, 16, 17, 18, 87, 96, 102, 116].includes(num)) {
    return 'en-gp-object-vt';
  }
  if ([19, 20, 21, 22, 42, 99, 103].includes(num)) {
    return 'en-gp-prep-possessive';
  }
  if ([23, 24, 77].includes(num)) {
    return 'en-gp-be-complement';
  }
  if ([25, 26, 34, 35, 36, 37, 38, 39, 78, 79, 95, 109, 113, 121].includes(num)) {
    return 'en-gp-compound-for-vs-is';
  }
  if (
    [46, 47, 48, 49, 50, 51, 52, 90, 101, 104, 115, 117].includes(num) ||
    /boring|bored|embarrass|appealing|depressed|satisfied|touching movie/.test(text)
  ) {
    return 'en-gp-person-thing-v3';
  }
  if ([40, 41, 43, 44, 45, 84, 93, 97, 120].includes(num)) {
    return 'en-gp-intransitive-adv-seq';
  }
  return 'en-gp-passive-active-perfect';
}

function classifyBanglaSandhi(item: StudyMcqItem): string {
  const ans = item.options[item.correctIndex] || '';
  const exp = item.explanation || '';
  // Strip generic prompt boilerplate ("সন্ধিবিচ্ছেদ", "সন্ধি-বিচ্ছেদ", "সন্ধির") before matching specific words
  const qClean = item.question.replace(/সন্ধিবিচ্ছেদ|সন্ধি-বিচ্ছেদ|সন্ধির/g, '');
  const text = `${qClean} ${ans} ${exp}`;

  // 1. Nipatone siddha, Bangla sandhi, & basic sandhi theory
  if (
    /নিপাতনে সিদ্ধ|খাঁটি বাংলা|কোন সন্ধি নেই|উদ্দেশ্য|কোন অংশে|ধ্বনিতত্ত্ব|ধ্বনির মিলন|প্রকার|তদ্ধিত প্রত্যয়|প্রকৃতি-প্রত্যয়|নৈষ্ঠিক|দ্বৈপায়ন|ভাস্কর|বৃহস্পতি|বনস্পতি|তস্কর|ষোড়শ|আশ্চর্য|পতঞ্জলি|গোষ্পদ|দ্যুলোক|মনীষা|একাদশ|কুলটা|গবাক্ষ|অন্যান্য|অক্ষৌহিণী|স্বৈরিণী|স্বৈর|রক্তোষ্ঠ|প্রৌঢ়|ছেলেমি|নাজ্জামাই|জমানো|মোড়ক|ঘ্রাণ|দর্শক|বর্জন|ব্যাকরণ|ভক্ত|মুক্ত|নাস্ত্যর্থক|মাথায়|মাথা \+|তাৎক্ষণিক|শিক্ষণ/.test(
      text
    ) &&
    !/সন্ধি-বিচ্ছেদটি সঠিক নয়/.test(item.question)
  ) {
    return 'bn-sandhi-nipatone-bangla';
  }

  // 2. Visarga sandhi (ঃ in answer/explanation or explicit বিসর্গ)
  if (/ঃ/.test(ans) || /বিসর্গ/.test(text) || /অহর্নিশ|প্রাতঃ|আবিঃ|তিরঃ|দুরন্ত|নিরাময়|নিরপেক্ষ|মনোরম|দুরবস্থা|নীরস|নীরোগ|দুর্যোগ|চতুরঙ্গ|নিরাকার/.test(text)) {
    if (
      /শ্|ষ্|স্|নমঃ|ইতঃ|মনঃ \+ তাপ|ধনুঃ|নিঃ \+ ফল|নিঃ \+ চয়|দুঃ \+ চরিত্র|দুঃ \+ প্রাচ্য|দুঃ \+ চার|নিঃ \+ ঠুর|নিঃ \+ পতি|চতুঃ \+ পদ|মনঃ \+ কষ্ট|অন্তঃ \+ করণ|প্রাতঃ \+ কাল/.test(
        text
      )
    ) {
      return 'bn-sandhi-visarga-shish';
    }
    return 'bn-sandhi-visarga-o-ra';
  }

  // 3. Vowel Sandhi Rules
  if (
    /অ\/আ \+ অ\/আ|অ \+ অ = আ|অ \+ আ = আ|আ \+ অ = আ|আ \+ আ = আ|ই \+ ই = ঈ|ই \+ ঈ = ঈ|ঈ \+ ই = ঈ|ঈ \+ ঈ = ঈ|উ \+ উ = ঊ|উ \+ ঊ = ঊ|ঊ \+ উ = ঊ|অ\+অ = আ|অ\+আ = আ|আ\+অ = আ|আ\+আ = আ|ই\+ই = ঈ|ঈ\+ঈ = ঈ|উ\+উ = ঊ/.test(
      exp
    )
  ) {
    return 'bn-sandhi-dirgha';
  }
  if (
    /অ \+ ই = এ|অ \+ ঈ = এ|আ \+ ই = এ|আ \+ ঈ = এ|অ \+ উ = ও|অ \+ ঊ = ও|আ \+ উ = ও|আ \+ ঊ = ও|অ \+ ঋ = অর|আ \+ ঋ = অর|অ\+ই = এ|আ\+ই = এ|আ\+ঈ = এ|অ\+উ = ও|আ\+উ = ও|আ\+ঊ = ও|গুণ/.test(
      exp
    )
  ) {
    return 'bn-sandhi-guna';
  }
  if (
    /অ \+ এ = ঐ|অ \+ ঐ = ঐ|আ \+ এ = ঐ|আ \+ ঐ = ঐ|অ \+ ও = ঔ|অ \+ ঔ = ঔ|আ \+ ও = ঔ|আ \+ ঔ = ঔ|অ\+এ = ঐ|আ\+এ = ঐ|অ\+ও = ঔ|আ\+ও = ঔ|বৃদ্ধি/.test(
      exp
    )
  ) {
    return 'bn-sandhi-vriddhi';
  }
  if (
    /য-ফলা|ব-ফলা|ই\/ঈ \+ ভিন্ন স্বর|উ\/ঊ-কারের পর ভিন্ন স্বর|ই \+ অ = য|ই \+ আ = যা|ই \+ এ = যে|ই \+ উ = যু|ঈ \+ আ|উ \+ অ = ব|উ \+ আ = বা|উ \+ এ = বে/.test(
      exp
    )
  ) {
    return 'bn-sandhi-yan';
  }
  if (/এ \+ অ = অয়|ঐ \+ অ = আয়|ও \+ অ = অব|ঔ \+ অ = আব|ঔ \+ ই = আবি|গৈ \+|নৈ \+|পো \+|পৌ \+|নে \+|শে \+|দ্রো \+/.test(text)) {
    return 'bn-sandhi-ayadi';
  }

  // 4. Consonant Sandhi Rules (notice: do NOT match bare 'চ্ছ' against 'বিচ্ছেদ', match specific patterns)
  if (/একচ্ছত্র|প্রচ্ছদ|পরিচ্ছেদ|স্বরের পর ছ|স্বর \+ ছ|পরি \+ কার|সম্ \+ কার|উৎ \+ স্থা|সংস্কার|পরিষ্কার|উত্থান|উত্থাপন|ষষ্ \+ থ|বৃষ্ \+ তি/.test(text)) {
    return 'bn-sandhi-cha-special';
  }
  if (/ৎ \+ চ|ৎ \+ ছ|ৎ \+ জ|ৎ \+ ঝ|ৎ \+ ল|ৎ \+ শ|ৎ \+ হ|ৎ \+ ত|দ্বিত্ব|উচ্চারণ|উজ্জ্বল|উল্লাস|উচ্ছ্বাস|চলচ্চিত্র|উচ্ছেদ|সজ্জন|তদ্ধিত|উদ্ধার|কুজ্ঝটিকা|উত্তীর্ণ/.test(text)) {
    return 'bn-sandhi-ta-doubling';
  }
  if (/ম্|ং|ঙ|৫,৫|নাসিক্য|তালব্য|সম্ \+|ভয়ম্|অলম্|হিম্|মৃত্যুম্|কিঞ্চিৎ|সঞ্চয়|উন্মেষ|জগন্নাথ|তন্ময়|তন্মধ্যে|উন্নীত|উন্নতি|মৃণ্ময়|সংখ্যা|সংবাদ|সংসার|সংগীত|সংরক্ষণ|সন্তান|রাজ্ঞী/.test(text)) {
    return 'bn-sandhi-nasikya-ma';
  }
  if (/১ম বর্ণ|৩য় বর্ণ|ক্ \+|চ্ \+|ট্ \+|ত্ \+|ৎ \+ স্বর|ৎ \+ য|ৎ \+ ভ|দিগন্ত|দিগ্বিজয়|সদুপায়|সদাশয়|বাগীশ|অজন্তা|ষড়যন্ত্র|ষড়ঋতু|ষড়ানন|উদ্যোগ|উদ্যম|উদ্ভব|উদ্ঘাটন|বৃহদংশ|সদ্ভাব|সদিচ্ছা|সদর্থক|চার্বাক|তদ্রূপ/.test(text)) {
    return 'bn-sandhi-1st-3rd';
  }

  // Fallback inspection by word characteristics
  if (/এ \+|ঐ \+|ও \+|ঔ \+/.test(ans)) return 'bn-sandhi-ayadi';
  if (/আ|ঈ|ঊ/.test(qClean) && /বিদ্যালয়|দেবালয়|শশাঙ্ক|রবীন্দ্র|অতীব|অভীষ্ট|সতীন্দ্র|সতীশ|সুধীন্দ্র|যথার্থ|আশাতীত|পুরাধ্যক্ষ|স্বার্থ|দণ্ডকারণ্য|মরূদ্যান|পরীক্ষা/.test(qClean)) {
    return 'bn-sandhi-dirgha';
  }
  if (/এ|ও|র্/.test(qClean) && /শুভেচ্ছা|গণেশ|নবোঢ়া|যথোচিত|সূর্যোদয়|নরোত্তম|মহর্ষি|দেবর্ষি|সপ্তর্ষি|পূর্ণেন্দু|ঢাকেশ্বরী|গঙ্গোর্মি/.test(qClean)) {
    return 'bn-sandhi-guna';
  }
  if (/্য|্ব/.test(qClean)) return 'bn-sandhi-yan';
  if (/[ক-হ]্|ৎ/.test(ans)) return 'bn-sandhi-1st-3rd';

  return 'bn-sandhi-nipatone-bangla';
}

function classifyMathExponent(item: StudyMcqItem): string {
  const q = item.question;
  const exp = item.explanation || '';

  if (
    item.id === 'math-exp-1' ||
    item.id === 'math-exp-2' ||
    item.id === 'math-exp-3' ||
    item.id === 'math-exp-4' ||
    item.id === 'math-exp-5' ||
    item.id === 'math-exp-89' ||
    item.id === 'math-exp-90' ||
    item.id === 'bank-exp-11' ||
    item.id === 'bank-exp-12' ||
    item.id === 'bank-exp-45'
  ) {
    return 'math-zero-power';
  }

  if (
    /\+\s*2\^|\+\s*3\^|\+\s*4\^|\+\s*5\^|\+\s*9\^/.test(q) &&
    !/=/.test(q.replace(/= কত|= \?|= নিচের কোনটি/, ''))
  ) {
    return 'math-sum-identical';
  }
  if (
    ['math-exp-21', 'math-exp-22', 'math-exp-23', 'math-exp-24', 'math-exp-73', 'math-exp-84', 'math-exp-93', 'bank-exp-19', 'bank-exp-22', 'bank-exp-31', 'bank-exp-35', 'bank-exp-47'].includes(
      item.id
    )
  ) {
    return 'math-sum-identical';
  }

  if (
    ['bank-exp-20', 'bank-exp-21', 'bank-exp-23', 'bank-exp-29', 'bank-exp-30', 'bank-exp-36', 'bank-exp-42', 'math-exp-92'].includes(
      item.id
    )
  ) {
    return 'math-bank-digits-growth';
  }

  if (
    ['math-exp-32', 'math-exp-44', 'math-exp-54', 'math-exp-55', 'math-exp-57', 'math-exp-63', 'math-exp-64', 'math-exp-85', 'bank-exp-4', 'bank-exp-7', 'bank-exp-14', 'bank-exp-18', 'bank-exp-32'].includes(
      item.id
    )
  ) {
    return 'math-eq-cyclic-alt';
  }

  if (
    ['math-exp-42', 'math-exp-43', 'math-exp-45', 'math-exp-46', 'math-exp-47', 'math-exp-48', 'math-exp-51', 'math-exp-56', 'math-exp-65', 'math-exp-77', 'math-exp-80', 'math-exp-81', 'math-exp-82', 'math-exp-83', 'math-exp-94', 'bank-exp-1', 'bank-exp-13', 'bank-exp-16'].includes(
      item.id
    )
  ) {
    return 'math-factor-quadratic';
  }

  if (
    /\\sqrt/.test(q) &&
    !/=/.test(q.replace(/= কত|= \?|= নিচের কোনটি/, ''))
  ) {
    return 'math-radical-fractional';
  }
  if (
    ['math-exp-14', 'math-exp-15', 'math-exp-16', 'math-exp-17', 'math-exp-19', 'math-exp-20', 'math-exp-70', 'math-exp-72', 'math-exp-75', 'math-exp-86', 'math-exp-87', 'math-exp-88', 'math-exp-97', 'bank-exp-15', 'bank-exp-41', 'bank-exp-49'].includes(
      item.id
    )
  ) {
    return 'math-radical-fractional';
  }

  if (/=/.test(q) && !/= কত|= \?|= নিচের কোনটি|এর মান কত|হবে—/.test(q)) {
    return 'math-eq-same-base';
  }
  if (
    ['math-exp-18', 'math-exp-25', 'math-exp-26', 'math-exp-27', 'math-exp-28', 'math-exp-29', 'math-exp-30', 'math-exp-31', 'math-exp-33', 'math-exp-34', 'math-exp-35', 'math-exp-37', 'math-exp-38', 'math-exp-39', 'math-exp-41', 'math-exp-49', 'math-exp-50', 'math-exp-53', 'math-exp-60', 'math-exp-61', 'math-exp-62', 'math-exp-66', 'math-exp-67', 'math-exp-71', 'math-exp-78', 'bank-exp-2', 'bank-exp-3', 'bank-exp-5', 'bank-exp-8', 'bank-exp-9', 'bank-exp-10', 'bank-exp-24', 'bank-exp-25', 'bank-exp-26', 'bank-exp-27', 'bank-exp-28', 'bank-exp-33', 'bank-exp-34', 'bank-exp-37', 'bank-exp-40', 'bank-exp-44', 'bank-exp-46', 'bank-exp-48', 'bank-exp-50'].includes(
      item.id
    )
  ) {
    return 'math-eq-same-base';
  }

  if (
    /\^{-|^{-|\^\(-|\^\{\\-/.test(q) ||
    /ঋণাত্মক/.test(exp) ||
    ['math-exp-12', 'math-exp-13', 'math-exp-52', 'math-exp-58', 'math-exp-68', 'math-exp-76', 'math-exp-96', 'bank-exp-17', 'bank-exp-38', 'bank-exp-43'].includes(
      item.id
    )
  ) {
    return 'math-power-negative';
  }

  return 'math-product-quotient';
}

function classifyMentalAbility(item: StudyMcqItem): string {
  const num = item.number;
  const text = item.question + ' ' + (item.explanation || '');

  if (item.topic === 'mental-blood') {
    if ([33, 34, 35, 36, 37, 38].includes(num)) {
      return 'ma-blood-headcount';
    }
    if ([4, 12, 13, 18, 19, 27, 39].includes(num) || /অনির্ণেয়|কোনটিই নয়|কোনোটিই নয়|জানা যায়নি|লিঙ্গ অজানা/.test(text)) {
      return 'ma-blood-ambiguity';
    }
    if ([1, 2, 5, 6, 7, 9, 17, 28, 29, 30, 31, 32].includes(num) || /নির্দেশ করে|ইঙ্গিত|ছবি দেখিয়ে|Pointing|বললেন|বললো/.test(text)) {
      return 'ma-blood-pointing';
    }
    return 'ma-blood-tree';
  }

  // Coding & Decoding
  if ([1, 8, 20, 21, 23, 24, 70, 74, 75].includes(num) || /A↔Z|২৭-/.test(text)) {
    return 'ma-coding-reverse';
  }
  if (
    [50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 87, 88, 89].includes(num) ||
    /তৈরি করা|তৈরী করা|গঠন করা|ব্যঞ্জনবর্ণ|স্বরবর্ণ|অভিধানে/.test(text)
  ) {
    return 'ma-coding-word-bangla';
  }
  if ([3, 11, 32, 33, 34, 35, 36, 37, 38, 44, 46, 73, 76, 78, 79].includes(num)) {
    return 'ma-coding-direct-sub';
  }
  if ([4, 5, 6, 7, 10, 14, 22, 71, 72, 77].includes(num)) {
    return 'ma-coding-pos-math';
  }
  if ([2, 9, 15, 16, 17, 18, 19, 25, 26, 27, 28, 29, 30, 31].includes(num)) {
    return 'ma-coding-series-dir';
  }
  return 'ma-coding-shift';
}

function classifyMathLogarithm(item: StudyMcqItem): string {
  const n = item.number;
  if ([1, 44, 45, 46].includes(n)) return 'math-log-def-domain';
  if ([2, 3, 4, 24, 34, 38, 54, 55, 59].includes(n)) return 'math-log-product-quotient';
  if ([5, 6, 7, 8, 9, 13, 14, 17, 18, 19, 20, 21, 23, 27, 31, 32, 33, 39, 42, 48, 49].includes(n)) {
    return 'math-log-same-base-eval';
  }
  if ([10, 11, 12, 15, 16, 22, 25, 26, 28, 29, 30, 35, 36, 37, 40, 41, 43, 47, 53].includes(n)) {
    return 'math-log-convert-exp';
  }
  if ([60, 61].includes(n)) return 'math-log-base-change';
  return 'math-log-algebraic-eq';
}

function classifyNounDeterminerArticleNumber(item: StudyMcqItem): string {
  const n = item.number;
  if (n >= 1 && n <= 20) return 'en-ndan-noun-kinds';
  if ((n >= 21 && n <= 33) || n === 99) return 'en-ndan-pad-transform';
  if ((n >= 34 && n <= 41) || n === 98 || n === 100) return 'en-ndan-uncountable';
  if ((n >= 42 && n <= 58) || n === 62) return 'en-ndan-determiners-few-little';
  if ([46, 59, 60, 61, 63, 97].includes(n)) return 'en-ndan-agreement-det';
  if ((n >= 65 && n <= 74) && n !== 73) return 'en-ndan-articles-use';
  if ([64, 73, 75, 76, 77, 78].includes(n)) return 'en-ndan-articles-omission';
  return 'en-ndan-number-plurals';
}

function classifyItem(item: StudyMcqItem): string {
  switch (item.topic) {
    case 'preposition':
      return classifyEnglishPreposition(item);
    case 'sentence':
      return classifyEnglishSentence(item);
    case 'gerund-participle':
      return classifyGerundParticiple(item);
    case 'noun-determiner-article-number':
      return classifyNounDeterminerArticleNumber(item);
    case 'sandhi':
      return classifyBanglaSandhi(item);
    case 'math-exponent':
    case 'bank-math-exponent':
      return classifyMathExponent(item);
    case 'math-logarithm':
      return classifyMathLogarithm(item);
    case 'mental-coding':
    case 'mental-blood':
      return classifyMentalAbility(item);
  }
}

function pickPrimaryIndex(items: StudyMcqItem[]): number {
  let bestIdx = 0;
  let bestScore = -1;
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const score =
      (it.repeatCount ? it.repeatCount * 10 : 0) +
      (it.importance ? it.importance * 3 : 0) +
      (it.explanation ? 2 : 0) +
      (it.exams && it.exams.length > 0 ? 1 : 0);
    if (score > bestScore) {
      bestScore = score;
      bestIdx = i;
    }
  }
  return bestIdx;
}

const SUBJECT_CHAPTERS: Record<CoreConceptSubject, Array<{ id: string; label: string }>> = {
  english: [
    { id: 'all', label: 'All Chapters' },
    { id: 'preposition', label: 'Preposition' },
    { id: 'sentence', label: 'Sentence Transformation' },
    { id: 'gerund-participle', label: 'Gerund & Participle' },
    { id: 'noun-determiner-article-number', label: 'Noun, Determiner, Article & Number' },
  ],
  bangla: [
    { id: 'all', label: 'সব নিয়ম (All)' },
    { id: 'swar', label: 'স্বরসন্ধি' },
    { id: 'byanjan', label: 'ব্যঞ্জনসন্ধি' },
    { id: 'visarga', label: 'বিসর্গ ও নিপাতনে সিদ্ধ' },
  ],
  math: [
    { id: 'all', label: 'All Chapters' },
    { id: 'math-exponent', label: 'Math · সূচক' },
    { id: 'math-logarithm', label: 'Math · লগারিদম' },
    { id: 'bank-math-exponent', label: 'Bank Math · Exponent' },
  ],
  'mental-ability': [
    { id: 'all', label: 'All Chapters' },
    { id: 'mental-coding', label: 'Coding & Decoding' },
    { id: 'mental-blood', label: 'Blood Relation' },
  ],
};

let cachedBySubject: Record<CoreConceptSubject, SubjectConceptSummary> | null = null;

function buildAllSummaries(): Record<CoreConceptSubject, SubjectConceptSummary> {
  const buckets = new Map<string, StudyMcqItem[]>();
  for (const def of CONCEPT_DEFINITIONS) {
    buckets.set(def.id, []);
  }

  for (const item of MCQ_STUDY_BANK) {
    const groupId = classifyItem(item);
    const list = buckets.get(groupId);
    if (list) {
      list.push(item);
    }
  }

  const subjects: CoreConceptSubject[] = ['english', 'bangla', 'math', 'mental-ability'];
  const result = {} as Record<CoreConceptSubject, SubjectConceptSummary>;

  for (const subject of subjects) {
    const defs = CONCEPT_DEFINITIONS.filter((d) => d.subject === subject);
    const groups: CoreConceptGroup[] = [];
    let totalQuestions = 0;

    for (const def of defs) {
      const items = buckets.get(def.id) || [];
      if (items.length === 0) continue;

      const primaryIdx = pickPrimaryIndex(items);
      const primaryItem = items[primaryIdx];
      const similarItems = items.filter((_, idx) => idx !== primaryIdx);

      // For Math / Mental Ability chapters with mixed topic items, use real chapterId if requested
      totalQuestions += items.length;
      groups.push({
        ...def,
        primaryItem,
        similarItems,
        totalCount: items.length,
      });
    }

    result[subject] = {
      subject,
      totalQuestions,
      totalConcepts: groups.length,
      chapters: SUBJECT_CHAPTERS[subject],
      groups,
    };
  }

  return result;
}

export function getSubjectConceptSummary(
  subject: CoreConceptSubject
): SubjectConceptSummary {
  if (!cachedBySubject) {
    cachedBySubject = buildAllSummaries();
  }
  return cachedBySubject[subject];
}

export interface TopicConceptSummary {
  topic: McqTopic;
  totalQuestions: number;
  totalConcepts: number;
  subFilters: Array<{ id: string; label: string }>;
  groups: CoreConceptGroup[];
}

export function getTopicConceptSummary(topic: McqTopic): TopicConceptSummary {
  const subject: CoreConceptSubject =
    topic === 'sandhi'
      ? 'bangla'
      : topic === 'math-exponent' || topic === 'bank-math-exponent' || topic === 'math-logarithm'
        ? 'math'
        : topic === 'mental-coding' || topic === 'mental-blood'
          ? 'mental-ability'
          : 'english';

  const summary = getSubjectConceptSummary(subject);
  const groups: CoreConceptGroup[] = [];
  let totalQuestions = 0;

  for (const g of summary.groups) {
    const matchingItems = [g.primaryItem, ...g.similarItems].filter(
      (it) => it.topic === topic
    );
    if (matchingItems.length === 0) continue;

    const pIdx = pickPrimaryIndex(matchingItems);
    const primaryItem = matchingItems[pIdx];
    const similarItems = matchingItems.filter((_, i) => i !== pIdx);
    totalQuestions += matchingItems.length;

    groups.push({
      ...g,
      primaryItem,
      similarItems,
      totalCount: matchingItems.length,
    });
  }

  const subFilters =
    topic === 'sandhi'
      ? [
          { id: 'all', label: 'সব নিয়ম (All)' },
          { id: 'swar', label: 'স্বরসন্ধি' },
          { id: 'byanjan', label: 'ব্যঞ্জনসন্ধি' },
          { id: 'visarga', label: 'বিসর্গ ও নিপাতনে সিদ্ধ' },
        ]
      : [];

  return {
    topic,
    totalQuestions,
    totalConcepts: groups.length,
    subFilters,
    groups,
  };
}

