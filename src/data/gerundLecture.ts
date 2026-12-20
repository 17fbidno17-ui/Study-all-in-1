import type { SolutionBlock } from './mcqBank';

export interface GerundLectureSection {
  id:
    | 'verbals-gerund'
    | 'positions'
    | 'infinitive'
    | 'participle'
    | 'comparison-rules'
    | 'difference-table'
    | 'special-types'
    | 'identification-tricks';
  label: string;
  title: string;
  subtitle: string;
  blocks: SolutionBlock[];
}

export const GERUND_LECTURE_SECTIONS: GerundLectureSection[] = [
  {
    id: 'verbals-gerund',
    label: 'Gerund Intro',
    title: 'Verbals / Non-finite Verbs & Gerund',
    subtitle: 'MASTER (p. 78) · English Magic (p. 8)',
    blocks: [
      { type: 'heading', text: 'Gerund (জেরান্ড)' },
      {
        type: 'text',
        text: 'Gerund (জেরান্ড) হচ্ছে **verb + ing** এবং **verb এবং noun** এর কাজ করে। কিন্তু এটি মূলত **noun** এবং বাক্যে একটি সাধারণ noun এর মত ব্যবহৃত হয়। কারণ gerund (জেরান্ড) সর্বদাই noun এর স্থানে ব্যবহৃত হয়।',
      },
      {
        type: 'note',
        title: 'মূল সূত্র (English Magic)',
        text: '• Gerund + Participle উভয়ই হচ্ছে verb + ing; কিন্তু **Gerund → noun** এর মতো কাজ করে। আর **Participle → adjective / verb / adverb** এর মতো কাজ করে।\n• **(verb + ing) → Noun = Gerund** · **(verb + ing) → Adjective = Participle**\n• *উদাহরণ*: <u>Walking</u> is good for health. (Here walking = **gerund**) | I am <u>walking</u> on road. (Here walking = **participle**)',
      },
      {
        type: 'text',
        text: 'তবে আধুনিক Grammar অনুযায়ী Gerund বলে কিছু নেই—verb + ing হলেই তা Participle। কিন্তু প্রচলিত Grammar অনুযায়ী এখনো প্রতিযোগিতামূলক পরীক্ষায় (BCS, Bank, University Admission) Gerund ও Participle আলাদাভাবে প্রশ্ন করা হয়।',
      },
    ],
  },
  {
    id: 'positions',
    label: '7 Positions',
    title: 'Positions of Gerund (Gerund যে ৭টি স্থানে বসে)',
    subtitle: 'MASTER (pp. 78–80)',
    blocks: [
      {
        type: 'text',
        text: 'Gerund মূলত noun; তাই noun যে যে স্থানগুলোতে বসে gerund-ও সেই স্থানগুলোতে বসে:',
      },
      {
        type: 'bullets',
        items: [
          '**1. Subject of a verb:** verb এর subject হিসেবে verb+ing বসলে তা gerund হবে। যেমন: <u>Working</u> in the morning is good for health. / <u>Reading</u> is an excellent habit. / <u>Swimming</u> is a good exercise.',
          '**2. Object of a verb:** Transitive verb (vt) এর object হিসেবে verb+ing বসলে তা gerund হবে। সাধারণত যে verb-এর পরে *it* বসে সেটাই vt (e.g. I like it. Avoid it. Start it. Stop it. Enjoy it.)। যেমন: It has stopped <u>raining</u>. He started <u>teaching</u> Hamlet.',
          '**3. Object of a preposition:** Preposition এর পরে object হিসেবে verb+ing বসলে তা gerund হবে। যেমন: I have no objection to <u>walking</u>. By <u>working</u> hard, you can prosper.\n⚠️ *ব্যতিক্রম*: **in, out, inside, outside, about/around** এরা adverb হিসেবে কাজ করলে এদের পরের verb+ing টি **present participle** হবে। যেমন: He walked out <u>smiling</u>. He came in <u>running</u>. He went out <u>crying</u>.',
          '**4. Complement of a verb:** be verb এর পরে gerund (verb+ing) যা কোনো কাজের নাম বুঝাবে (reading, walking, waiting, running, riding, gardening, teaching) বসলে তা complement হবে। যেমন: My favourite activity is <u>reading</u>. Seeing is <u>believing</u>.',
          '**5. As a part of compound noun:** দুটি noun একসাথে যুক্ত হয়ে compound noun গঠন করলে। যেমন: a <u>walking</u> stick (= a stick for walking), a <u>swimming</u> pool, a <u>sleeping</u> room.',
          '**6. After determiner / adjective:** determiner এবং adjective এর পরে noun এর স্থানে verb+ing বসলে তা gerund হবে। যেমন: No <u>smoking</u>. No <u>parking</u>. A little <u>learning</u>, some/a lot of <u>shopping</u>.',
          '**7. After fixed expressions:** **can’t help, can’t bear/stand, it’s no use/good, worth (adj.)** এর পরে verb+ing বসলে তা gerund হবে। যেমন: I cannot help <u>smoking</u>. It is no good/use <u>arguing</u>. There’s nothing worth <u>reading</u> in this newspaper. It is no use <u>trying</u> to escape.',
        ],
      },
    ],
  },
  {
    id: 'infinitive',
    label: 'Infinitive',
    title: 'Infinitive (Simple vs Gerundial Infinitive)',
    subtitle: 'MASTER (p. 80)',
    blocks: [
      {
        type: 'text',
        text: 'Infinitive হচ্ছে **verb এর base form** অথবা **to + base form**। Infinitive এর use দুই ধরনের: **1. Simple Infinitive** (এটি noun এর কাজ করে) এবং **2. Gerundial or Qualifying Infinitive**।',
      },
      {
        type: 'table',
        rows: [
          [
            { text: 'Use of Simple Infinitive', bold: true, muted: true },
            { text: 'Example', bold: true, muted: true },
          ],
          [
            { text: '1. Subject of a verb', align: 'left' },
            { text: '**To err** is human.', align: 'left' },
          ],
          [
            { text: '2. Object of a verb', align: 'left' },
            { text: 'He likes **to play** cricket.', align: 'left' },
          ],
          [
            { text: '3. Complement of a verb', align: 'left' },
            { text: 'To see is **to believe**.', align: 'left' },
          ],
          [
            { text: '4. Object of a Preposition', align: 'left' },
            { text: 'He is about **to die**.', align: 'left' },
          ],
          [
            { text: '5. Objective Complement', align: 'left' },
            { text: 'I saw him **go**.', align: 'left' },
          ],
          [
            {
              text: '*Simple infinitive উপরোক্ত পাঁচটি স্থানে noun এর মত ব্যবহৃত হয়।*',
              colSpan: 2,
              muted: true,
            },
          ],
        ],
      },
      {
        type: 'table',
        rows: [
          [
            { text: 'Use of Gerundial Infinitive', bold: true, muted: true, colSpan: 2 },
          ],
          [
            { text: '**Adjective** (To qualify a noun)', align: 'left' },
            { text: 'This house is **to let**.', align: 'left' },
          ],
          [
            { text: '**Adverb** (To qualify verb/adjective)', align: 'left' },
            { text: 'We eat **to live**. / It’s good **to eat**.', align: 'left' },
          ],
          [
            { text: '**Absolute** (To qualify a sentence)', align: 'left' },
            { text: '**To tell the truth**, I don’t trust you.', align: 'left' },
          ],
        ],
      },
    ],
  },
  {
    id: 'participle',
    label: 'Participle Uses',
    title: 'Participle & Uses of Present Participle (Use 1–5)',
    subtitle: 'MASTER (pp. 81–82)',
    blocks: [
      { type: 'heading', text: 'Participle ও এর প্রকারভেদ' },
      {
        type: 'text',
        text: 'Participle কাজ করে **adjective এবং verb** এর। কিন্তু প্রাথমিকভাবে ইহা **adjective** এবং বাক্যে noun কে qualify করে। Participle তিন প্রকার: **1. Present participle** (verb+ing), **2. Past participle** (verb এর V3) এবং **3. Perfect participle** (Having + V3)।',
      },
      {
        type: 'note',
        title: 'NOTE',
        text: "'Participle' verb, adjective ছাড়াও adverb, preposition এবং conjunction হিসেবেও কাজ করে। Present participle হচ্ছে verb + ing যোগে গঠিত এবং adjective ও verb এর কাজ করে।",
      },
      { type: 'heading', text: 'Use of the Present Participle (Use 1–5)' },
      {
        type: 'bullets',
        items: [
          '**Use-1:** **Article এবং noun এর মাঝে** verb+ing বসে noun কে modify করলে present participle হবে। এক্ষেত্রে verb থেকে উৎপন্ন হয়ে adjective এর কাজ করে বলে present participle কে **verbal adjective** বলা হয়। যেমন: A <u>rolling</u> stone gathers no moss. Do not get into the <u>running</u> train. A <u>swimming</u> snake bit him.',
          '**Use-2:** **Intransitive verb** (go, come, die, lie, run etc.) এর পরে present participle বসে। যেমন: The rain came <u>pouring</u> down in torrents. She went away <u>dancing</u>.',
          '**Use-3:** **Preposition + possessive** এর পরে gerund বসে (e.g. He insisted on **my going** there)। কিন্তু কোনো Pronoun এর নির্দিষ্ট possessive না থাকলে (যেমন this, that, all) তার পরবর্তী verb+ing যুক্ত word টি **present participle** হবে। যেমন: I have doubts about **this happening** at all. Please oblige me by **all leaving** the room.',
          '**Use-4:** **Adverb দ্বারা verb+ing যদি modified হয়** (সহজভাবে, Adverb এর পরে verb+ing থাকলে) তবে তা **present participle** হবে। যেমন: Suddenly <u>finding</u> himself alone, he became frightened. **Truly speaking**, -------',
          '**Use-5:** Simple sentence-এ দুটি কাজ থাকলে Simple sentence এর শুরুতে **প্রথম কাজটির present participle** হয়। যেমন: <u>Riding</u> a horse he went to a distant place. <u>Opening</u> the file, the detective took out a newspaper cutting.',
        ],
      },
    ],
  },
  {
    id: 'comparison-rules',
    label: 'Present vs Past',
    title: 'Comparison between Present Participle & Past Participle (Rule 1–3)',
    subtitle: 'MASTER (pp. 82–83)',
    blocks: [
      {
        type: 'bullets',
        items: [
          '**Rule-1 (Person vs Thing):** **Person** কে modify করলে **past participle** (V3) এবং **thing** কে modify করলে **present participle** (verb+ing) হবে।\n*উদাহরণ*: I am **interested** কিন্তু It is **interesting**. I am **thrilled** কিন্তু It is a **thrilling** story. The movie was **boring** as soon he became **bored**.',
          '**Rule-2 (Action Doer vs Action Receiver):** Noun টি **action doer** (কাজটি নিজে করে) হলে তার পূর্বে **present participle** বসে: an *interesting* man, an *irritating* habit, a *drowning* man। অপরপক্ষে, noun টি **action receiver** (তার ওপর কাজটি করা হয়) হলে তার পূর্বে **past participle** বসে: a *burnt* child, a *written* test, a *written* order, *spoken* English, *drunk* drivers, *mixed* reactions।',
          '**Rule-3 (Relative pronoun + verb এর সংক্ষিপ্ত রূপ):** Relative pronoun + verb এর পরিবর্তে noun এর পরেই participle বসে। Relative pronoun এর পরবর্তী verb টি **Active voice**-এ থাকলে **present participle** এবং **Passive voice**-এ থাকলে **past participle** হবে।\n*উদাহরণ*: There is a man **living** (= who lives) next door to me. Some of the people **invited** (= who were invited) to the party can’t come. Smoke **created** (= which is created) by fire pollutes air. The man **sitting** (= who is sitting) there is happy.',
        ],
      },
    ],
  },
  {
    id: 'difference-table',
    label: 'Comparison Table',
    title: 'এক নজরে Gerund এবং Present Participle এর পার্থক্যগুলো',
    subtitle: 'MASTER (p. 84)',
    blocks: [
      {
        type: 'table',
        rows: [
          [
            { text: 'Gerund', bold: true, muted: true },
            { text: 'Present Participle', bold: true, muted: true },
          ],
          [
            {
              text: 'Gerund, verb+ing যোগে গঠিত এবং সর্বদাই verb এবং noun এর কাজ করে। তবে এটি মূলত **noun**।',
              align: 'left',
            },
            {
              text: 'Present participle, verb+ing যোগে গঠিত এবং verb এবং মূলত **adjective** এর কাজ করে।',
              align: 'left',
            },
          ],
          [
            {
              text: '**adjective** এর পরে verb+ing থাকলে তা gerund হবে। *Structured teaching facilitates learning.*',
              align: 'left',
            },
            {
              text: '**Adverb** এর পরে verb+ing থাকলে তা present participle হবে। *Truly speaking, ---*',
              align: 'left',
            },
          ],
          [
            {
              text: '**i)** v+ing এর পরে অথবা v+ing + preposition সহযোগে যুক্ত কোনো phrase এর পরে অন্য একটি **verb** থাকলে v+ing টি **gerund** হবে।\n• *Walking* in the morning **is** good for health.\n• *Riding* a horse **is** my passionate hobby.\n• He found *parking* **is** difficult.',
              align: 'left',
            },
            {
              text: '**i)** v+ing এর পরে অথবা v+ing + preposition সহযোগে যুক্ত কোনো phrase এর পরে অন্য একটি verb না থেকে **subject** থাকলে v+ing টি **present participle** হবে।\n• *Walking* a long way, **I** found the shop.\n• *Riding* a horse, **he** went to a distant place.\n• *Parking* the car at the gate, **he** went inside.',
              align: 'left',
            },
          ],
          [
            {
              text: '**ii)** Transitive verb (vt) পরে v+ing বসলে তা **gerund** হবে। e.g. He started *teaching* Hamlet. He avoided *making* the same mistakes again. Do you enjoy *teaching*? I learned *drawing*.\n*N.B. যে সকল verb এর পরে it বসানো যায় তারাই vt (like it, avoid it, start it, stop it, enjoy it)।*',
              align: 'left',
            },
            {
              text: '**ii)** Intransitive verb (vi) এর পরে অথবা vt + object এর পরে v+ing বসলে তা **present participle** হবে। e.g. The rain came *pouring* down in torrents. She went away *dancing*. The girl entered the room *laughing*.\n*N.B. যে সকল verb এর পরে it নয় বরং here/there বসে তারাই vi (Come here, Go there)।*',
              align: 'left',
            },
          ],
          [
            {
              text: '**iii)** preposition এর পরে v+ing বসলে তা **gerund** হবে। *By working hard, you can prosper.* অথবা, **possessive** এর পরে v+ing বসলে তা gerund হবে। *He insisted on my going there. Excuse my interrupting you.*',
              align: 'left',
            },
            {
              text: '**iii)** objective এর পরে v+ing বসলে তা **present participle** হবে। *I found him sleeping.* কিন্তু যাদের আলাদা possessive নেই (this, that, all etc.) তাদের পরেও v+ing present participle হবে। *Please oblige me by all leaving the room.*',
              align: 'left',
            },
          ],
          [
            {
              text: '**iv)** complement হিসেবে v+ing যদি **কাজের নাম** (reading, walking, waiting, riding, teaching, gardening) বোঝায় তবে তা **gerund** হবে। *Seeing is believing. My favourite activity is reading/gardening.*',
              align: 'left',
            },
            {
              text: '**iv)** complement হিসেবে v+ing বসে কোনো noun বা pronoun এর **বিশেষণ/অবস্থা** বোঝালে তা **present participle** হবে। *The scenery looks charming. It is interesting. The story was thrilling. The discussion was enlightening.*',
              align: 'left',
            },
          ],
          [
            {
              text: '**v)** v+ing যদি noun এর পূর্বে বসে **compound noun** বোঝালে v+ing টি gerund হবে। এক্ষেত্রে বাংলায় ‘আর’ noun এর পূর্বে আসবে। e.g. a *sleeping* room (শোবার ঘর), a *writing* table (লেখার টেবিল)।',
              align: 'left',
            },
            {
              text: '**v)** article এবং noun মধ্যবর্তী v+ing বসে noun কে বাংলায় মান/অন্ত/কর প্রত্যয় নির্দেশ করলে **present participle** হবে। e.g. I helped a *drowning* (ডুবন্ত) man. He gave a *telling* (কার্যকর) speech.',
              align: 'left',
            },
          ],
          [
            {
              text: '**N.B.** continuous tense এ ব্যবহৃত v+ing হচ্ছে **present participle** হবে। যেমন: *I am working now.*',
              colSpan: 2,
              muted: true,
            },
          ],
        ],
      },
    ],
  },
  {
    id: 'special-types',
    label: 'Verbal Noun & Prep',
    title: 'Perfect Participle, Verbal Noun, Participial Preposition & Conjunction',
    subtitle: 'MASTER (pp. 85–86)',
    blocks: [
      {
        type: 'bullets',
        items: [
          '**Perfect Participle:** **Having** এর পরে যদি **Past participle (V3)** বসে তাহলে তা perfect participle হবে। যেমন: <u>Having gained</u> truth, keep truth.',
          '**Verbal Noun:** যখন **verb+ing (gerund) এর পূর্বে the এবং পরে of** বসে (`The + gerund + of = Verbal noun`) তখন তাকে verbal noun বলে। যেমন: I like **the reading of** English. **The writing of** a good letter is difficult.\nআবার **verb + suffix = noun**-কেও verbal noun বলে। যেমন: refuse+al = *refusal*, discover+y = *discovery*, judge+ment = *judgement*।',
          '**Participle as Conjunction:** *assuming, considering, providing/provided, supposing* ইত্যাদির পরে clause বসে complex sentence গঠন করলে এরা **conjunction** হিসেবে কাজ করে।',
        ],
      },
      { type: 'heading', text: 'Participial Prepositions' },
      {
        type: 'text',
        text: '**barring/excepting/excluding** (ছাড়া, ব্যতীত, বাদে), **concerning/regarding/respecting** (সম্পর্কে, ব্যাপারে), **considering/given** (বিবেচনায়), **failing** (না হলে), **following** (পরে), **gone** (পেরিয়েছে), **counting/including** (সহ, সমেত), **notwithstanding** (সত্ত্বেও), **pending** (পর্যন্ত), **saving** (ব্যতীত), **touching** (সম্পর্কে) ইত্যাদি participle গুলো noun phrase এর পূর্বে বসে **Preposition** হিসেবে কাজ করে।',
      },
      {
        type: 'note',
        title: 'Participial Preposition Examples',
        text: '• **Barring** accident, the parcel will arrive tomorrow. (দুর্ঘটনা না হলে পার্সেলটি আগামীকাল পৌঁছাবে)\n• **Considering** the quality, the price is not high. (গুণাগুণ বিবেচনায় দাম বেশি নয়)\n• He was released on bail **pending** further inquiries.\n• It is **gone** six already. (ইতিমধ্যে ছটা পার হয়েছে)\n• **Given** his age, he is very active. (বয়স বিবেচনায় সে খুব কর্মিষ্ঠ)\n• **Touching** this matter I have not as yet made up my mind.\n• He took charge of the family business **following** his father’s death.\n• All cases **concerning** children are dealt with in a special children’s court.',
      },
    ],
  },
  {
    id: 'identification-tricks',
    label: '2 Golden Tricks',
    title: 'Two Special Rules of Gerund & Participle Identification',
    subtitle: 'MASTER (p. 86)',
    blocks: [
      { type: 'heading', text: 'Special Rule 1: Article/Determiner + verb+ing + Noun' },
      {
        type: 'text',
        text: 'Article/Determiner এবং noun এর মাঝে gerund ও present participle চেনার সহজ উপায়:\n• **Present participle হলে:** `Article + noun + is + verb+ing` করা যাবে (অর্থাৎ meaningful present continuous tense হবে)।\n• **Gerund হলে:** `Article + noun + for + verb+ing` করা যাবে।',
      },
      {
        type: 'bullets',
        items: [
          '**Participle:** A swimming snake (= A snake *is* swimming হয়; A snake *for* swimming হয় না।)',
          '**Gerund:** A swimming pool (= A pool *for* swimming হয়; A pool *is* swimming হয় না।)',
          '**Participle:** A sleeping baby (= A baby *is* sleeping হয়; A baby *for* sleeping হয় না।)',
          '**Gerund:** A sleeping room (= A room *for* sleeping হয়; A room *is* sleeping হয় না।)',
          '**Gerund:** A sleeping pill (= A pill *is* sleeping হয় না; A pill *for* sleeping হয়।)',
        ],
      },
      {
        type: 'note',
        title: 'Part of Speech পরীক্ষার সতর্কতা',
        text: 'প্রশ্নে **part of speech** চাইলে অথবা অপশনগুলোর মধ্যে **adjective** উল্লেখ থাকলে এবং participle না থাকলে তখন **adjective** সঠিক উত্তর হবে (যেমন: *A rolling stone* → 11th BCS অনুযায়ী Adjective)।',
      },
      { type: 'heading', text: 'Special Rule 2: Complement Position (What vs How Shortcut)' },
      {
        type: 'text',
        text: 'Complement হিসেবে verb+ing **কাজের নাম** বুঝালে **gerund** হবে। কিন্তু কাজের নাম না বুঝিয়ে দোষ, গুণ বা অবস্থা বর্ণনামূলক শব্দ হলে **participle** হবে। Participle এর পূর্বে **very** বসানো যায়; কিন্তু gerund এর পূর্বে সাধারণত very বসানো যায় না।',
      },
      {
        type: 'note',
        title: 'শর্টকাট (What vs How)',
        text: '• **Gerund (What দিয়ে প্রশ্ন):** *His profession is teaching.* → প্রশ্ন: What is his profession? উত্তর: **teaching** (কাজের নাম)।\n• **Participle (How দিয়ে প্রশ্ন):** *Education is enlightening.* → প্রশ্ন: How is education? উত্তর: **enlightening** (জ্ঞানগর্ভ/অবস্থা, এর পূর্বে very বসতে পারে)।\n• *উল্লেখ্য*, প্রশ্নের অপশনগুলোর মধ্যে **complement** উল্লেখ থাকলে উত্তর complement হবে (যেমন: Seeing is believing)।',
      },
      {
        type: 'text',
        text: '**Extra Rule:** সাধারণত কোনো noun/pronoun এর পরে verb+ing (modifier) থাকলে তা **present participle** হবে। যেমন: *It’s Runa speaking (on the phone).* / *I saw a woman speaking to him.* / *The girl dancing is my daughter.*',
      },
    ],
  },
];
