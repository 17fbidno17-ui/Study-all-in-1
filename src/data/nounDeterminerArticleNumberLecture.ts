import type { SolutionBlock } from './mcqBank';

export interface NounLectureSection {
  id:
    | 'noun-kinds'
    | 'noun-recognition'
    | 'noun-transformation'
    | 'countable-uncountable'
    | 'determiners'
    | 'articles'
    | 'number';
  label: string;
  title: string;
  subtitle: string;
  blocks: SolutionBlock[];
}

export const NOUN_LECTURE_SECTIONS: NounLectureSection[] = [
  {
    id: 'noun-kinds',
    label: 'Kinds of Noun',
    title: 'Noun & Its 5 Classifications (প্রকারভেদ)',
    subtitle: 'MASTER (pp. 1–6) · English Magic (pp. 14–19) · Preceptors’ Digest',
    blocks: [
      { type: 'heading', text: 'Noun (নামবাচক পদ)' },
      {
        type: 'text',
        text: 'যে word দ্বারা কোনো ব্যক্তি, বস্তু, স্থান, প্রাণী, পদার্থ, গুণ বা ধারণার নাম বোঝায় তাকে **Noun** বলে। আধুনিক গ্রামারে Material Noun-কে বাদ দিয়ে ৪ প্রকার ধরা হলেও প্রতিযোগিতামূলক পরীক্ষায় মূলত **৫ প্রকার** পড়ানো হয়।',
      },
      {
        type: 'table',
        rows: [
          [
            { text: 'প্রকারভেদ', bold: true },
            { text: 'মূল পরিচয় (Definition)', bold: true },
            { text: 'উদাহরণ (Examples)', bold: true },
          ],
          [
            { text: '1. Proper Noun', bold: true },
            { text: 'নির্দিষ্ট ব্যক্তি, বস্তু বা স্থানের নিজস্ব নাম (প্রথম অক্ষর Capital হয়; সাধারণত article বসে না)।' },
            { text: 'Dhaka, Padma, Karim, Sunday, January, The Ittefaq' },
          ],
          [
            { text: '2. Common Noun', bold: true },
            { text: 'একই শ্রেণির সাধারণ নাম (গণনাযোগ্য ও plural হয়)। `The + Adjective` = Plural Common Noun।' },
            { text: 'boy, girl, river, city, ring, book, voice, the poor, the rich' },
          ],
          [
            { text: '3. Collective Noun', bold: true },
            { text: 'সমজাতীয় ব্যক্তি বা বস্তুর সমষ্টি (অবিভক্ত সমষ্টি হলে Singular verb ও `its` বসে)।' },
            { text: 'army, jury, family, committee, team, flock, herd, fleet, library' },
          ],
          [
            { text: '4. Material Noun', bold: true },
            { text: 'অগণনাযোগ্য পদার্থ বা উপাদান (একক দ্বারা পরিমাপ করা যায়; এ দিয়ে তৈরি বস্তু Common Noun)।' },
            { text: 'gold, iron, water, milk, paper, wood, brick, mutton, beef' },
          ],
          [
            { text: '5. Abstract Noun', bold: true },
            { text: 'নিরপেক্ষ গুণ, দোষ, অবস্থা বা কাজের নাম যা দেখা/স্পর্শ করা যায় না (শিল্প-বিজ্ঞান ও বিষয়ের নামও Abstract)।' },
            { text: 'honesty, childhood, beauty, bravery, slavery, chemistry, wisdom' },
          ],
        ],
      },
      {
        type: 'note',
        title: 'Collective Noun বনাম Noun of Multitude ও ব্যতিক্রম',
        text: '• **অবিভক্ত সমষ্টি (Collective Noun):** verb singular (`The jury is unanimous in its decision.`).\n• **মতভেদ বা বিভাজন (Noun of Multitude):** verb ও pronoun plural (`The jury were divided in their opinions.`).\n• **সর্বদা Plural verb গ্রহণকারী Collective-জাতীয় Noun:** `cattle, people, police (singular/plural উভয়), poultry, gentry, peasantry, vermin, majority`.',
      },
      { type: 'heading', text: 'গুরুত্বপূর্ণ Collective Noun-সমূহ (Common Noun-এর সমষ্টি)' },
      {
        type: 'table',
        rows: [
          [
            { text: 'People / Persons', bold: true },
            { text: 'Animals / Birds / Fish', bold: true },
            { text: 'Things / Objects', bold: true },
          ],
          [
            { text: 'A batch of students · A panel of experts · A bevy of ladies' },
            { text: 'A pride of lions · A herd of cows/cattle/deer' },
            { text: 'A bunch of keys/grapes · A bouquet of flowers' },
          ],
          [
            { text: 'A board of directors · A posse of constables · A tribe of Arabs' },
            { text: 'A flock of birds/sheep · A troop of monkeys/horses' },
            { text: 'A wad of banknotes · A heap of rubbish/sand' },
          ],
          [
            { text: 'A regiment/army of soldiers · A band of musicians · A crew of sailors' },
            { text: 'A school/shoal of fish · A swarm of bees/locusts · A covey of partridges' },
            { text: 'Cutlery (spoons/knives) · Crockery (plates/cups) · A galaxy of stars' },
          ],
        ],
      },
    ],
  },
  {
    id: 'noun-recognition',
    label: 'Suffix & PAD',
    title: 'Noun চেনার উপায় (Position, PAD Trick & Suffixes)',
    subtitle: 'Preceptors’ Digest (pp. 253–254) · English Magic (pp. 12–13)',
    blocks: [
      { type: 'heading', text: '1. PAD Trick (অবস্থান দেখে Noun নির্ণয়)' },
      {
        type: 'bullets',
        items: [
          '**P = Preposition / Possessive** · **A = Article / Adjective** · **D = Determiner**।',
          '• **PAD + Word₁** → Word₁ = **Noun** (`We should speak the truth.` / `It depends on his honesty.`)',
          '• **PAD + Word₁ + Word₂** → Word₁ = **Adjective**, Word₂ = **Noun** (`He is a good boy.`)',
          '• **PAD + Word₁ + Word₂ + Word₃** → Word₁ = **Adverb**, Word₂ = **Adjective**, Word₃ = **Noun** (`It was my extremely favourite book.`)',
          '• **Article (`the`) + ______ + `of`** → মাঝে একটি শব্দ থাকলে তা **Noun** (`The determination of Jahid...`)',
          '• **Subject বা Object স্থান:** Verb-এর আগে Subject, Transitive verb বা Preposition-এর পরে Object এবং নামবাচক `Part of speech`-এর নাম (`Noun`, `Adjective`) নিজেও **Noun**।',
        ],
      },
      { type: 'heading', text: '2. Suffix দেখে Noun চেনার তালিকা (অধিকাংশ ক্ষেত্রে Abstract Noun)' },
      {
        type: 'table',
        rows: [
          [
            { text: 'Suffix', bold: true },
            { text: 'Examples', bold: true },
            { text: 'Suffix', bold: true },
            { text: 'Examples', bold: true },
          ],
          [
            { text: '-tion / -sion' },
            { text: 'action, repetition, conclusion, passion' },
            { text: '-ness / -ment' },
            { text: 'kindness, awareness, judgement, argument' },
          ],
          [
            { text: '-hood / -ship' },
            { text: 'childhood, manhood, friendship, kingship' },
            { text: '-ty / -ity' },
            { text: 'honesty, brevity, beauty, purity' },
          ],
          [
            { text: '-ce / -cy' },
            { text: 'prudence, innocence, infancy, agency, urgency' },
            { text: '-th / -ure' },
            { text: 'truth, length, breadth, width, seizure, pleasure' },
          ],
          [
            { text: '-dom / -age' },
            { text: 'wisdom, freedom, wastage, marriage (ব্যতিক্রম: Kingdom = Common)' },
            { text: '-ry / -ism / -tude' },
            { text: 'bravery, beggary, roguery, heroism, solitude, servitude' },
          ],
          [
            { text: '-al / -red / -mony' },
            { text: 'denial, removal, retrieval, hatred, kindred, parsimony' },
            { text: '-ock / -let' },
            { text: 'bullock, hillock, booklet (Common Noun suffixes)' },
          ],
        ],
      },
      {
        type: 'note',
        title: 'পরীক্ষায় বহুল আগত Verb/Adjective → Noun রূপান্তর',
        text: 'Brief → **Brevity** · Deter → **Deterrence** · Waste → **Wastage** · Educate → **Education** · Retrieve → **Retrieval** · Assemble → **Assemblage** · Bore → **Boredom** · Wide → **Width** · Long → **Length** · Broad → **Breadth** · Urgent → **Urgency** · Deny → **Denial** · Refuse → **Refusal** · Compel → **Compulsion** · Defer → **Deferment** · See → **Sight** · Do → **Deed** · Poor → **Poverty** · Hate → **Hatred** · Grand → **Grandeur**.',
      },
    ],
  },
  {
    id: 'noun-transformation',
    label: 'Transformation',
    title: 'Transformation of Nouns & Compound Nouns',
    subtitle: 'MASTER (pp. 11–12, 27) · English Magic (pp. 19–21)',
    blocks: [
      { type: 'heading', text: 'এক Noun থেকে অন্য Noun-এ রূপান্তর' },
      {
        type: 'table',
        rows: [
          [
            { text: 'রূপান্তর', bold: true },
            { text: 'নিয়ম (Rule)', bold: true },
            { text: 'উদাহরণ', bold: true },
          ],
          [
            { text: 'Proper → Common' },
            { text: 'তুলনা বোঝাতে আগে `the/a/an` + `of` বা plural (`s`) করলে Common Noun হয়।' },
            { text: 'Nazrul is **the Byron** of Bangladesh. · A **Newton** is not born every year. · Two **Nahids**' },
          ],
          [
            { text: 'Material → Common' },
            { text: 'আগে `the ... of` দিয়ে নির্দিষ্ট করলে অথবা উপাদান দিয়ে তৈরি গণনাযোগ্য বস্তু বোঝালে।' },
            { text: '**The rice** of Dinajpur is fine. · Drive the **nail** (from iron) · He bought an **iron**.' },
          ],
          [
            { text: 'Abstract → Common' },
            { text: 'আগে `the ... of` দিয়ে নির্দিষ্ট করলে বা গুণসম্পন্ন ব্যক্তি বোঝাতে `a/an` বা plural করলে।' },
            { text: '**The charity** of Hatem Tai · He is **a justice** of the High Court. · She is **a beauty**.' },
          ],
          [
            { text: 'Collective → Common' },
            { text: 'পূর্বে সংখ্যাবাচক শব্দ বসালে বা শেষে `s/es` যোগ করে plural করলে Common Noun হয়।' },
            { text: '**The armies** of Bangladesh · There are ten **classes**. · Twenty **public**' },
          ],
          [
            { text: 'Common → Abstract / Proper' },
            { text: '`The + common noun + in` (অভ্যন্তরীণ গুণ) → Abstract। Capital letter-এ নির্দিষ্ট নাম → Proper।' },
            { text: 'Check **the beast** in you. (`Abstract`) · **The United States** of America (`Proper`)' },
          ],
        ],
      },
      { type: 'heading', text: 'Same Word as Different Nouns ও Compound Noun' },
      {
        type: 'bullets',
        items: [
          '**Fish / Mango / Poultry:** জীবিত বা সংখ্যায় গণনাযোগ্য হলে **Common Noun** (`Fish live in water.`), আর খাদ্য/মাংস বোঝালে **Material Noun** (`Fish is my favourite food.` / `Beef / Mutton = Material`).',
          '**Beauty / Sound / Voice:** `Beauty is truth.` (Abstract) · `She is a beauty.` (Common) · `Beauty is my friend.` (Proper) · `Voice` = শোনা যায় ও plural (`voices`) হয় তাই Common Noun, কিন্তু `Music` = Abstract Noun।',
          '**Compound Noun গঠন:** Noun+Noun (`Classroom, Headmaster, Hair-brush, Sunlight`), Gerund+Noun (`Swimming pool, Writing table`), Noun+Gerund (`Hand writing`), Preposition+Noun (`Afternoon, Bypass`), Noun+Verb (`Haircut, Sunrise`), Verb+Noun (`Watch dog, Pick pocket`).',
        ],
      },
    ],
  },
  {
    id: 'countable-uncountable',
    label: 'Count / Uncount',
    title: 'Countable vs Uncountable Nouns & Idiomatic Units',
    subtitle: 'MASTER (pp. 15–16) · English Magic (p. 22) · Preceptors’ Digest (pp. 254–255)',
    blocks: [
      { type: 'heading', text: 'Uncountable Noun ব্যবহারের ৩টি স্বর্ণসূত্র' },
      {
        type: 'bullets',
        items: [
          '১. Uncountable Noun-এর সাথে কখনো **s/es যুক্ত হয়ে plural হয় না** (ভুল: *advices, furnitures, informations, luggages, machineries, sceneries, poetries, equipments*)।',
          '২. এর পূর্বে সরাসরি **a/an বা সংখ্যাবাচক শব্দ (one, two)** বসে না (ভুল: *a furniture, two breads, a news*)। তবে নির্দিষ্ট বোঝালে **the** বসে (`The water of this glass...`)।',
          '৩. Subject হিসেবে সবসময় **Singular Verb** নেয় (`The furniture of the office is/will be...`, `Physics is...`)।',
        ],
      },
      { type: 'heading', text: 'পরীক্ষায় বহুল আগত Uncountable ও তার Countable সমার্থক শব্দ' },
      {
        type: 'table',
        rows: [
          [
            { text: 'Uncountable (Non-count)', bold: true },
            { text: 'Countable Equivalent / Unit', bold: true },
            { text: 'Uncountable (Non-count)', bold: true },
            { text: 'Countable Equivalent / Unit', bold: true },
          ],
          [
            { text: 'Advice, Information, News' },
            { text: 'A piece / item of advice, news' },
            { text: 'Furniture, Luggage, Equipment' },
            { text: 'A piece of furniture / two pieces of equipment' },
          ],
          [
            { text: 'Work (কাজ), Homework' },
            { text: 'A job / task / assignment (works = কারখানা/রচনা)' },
            { text: 'Machinery, Poetry, Scenery' },
            { text: 'A machine, a poem, a sight/scene' },
          ],
          [
            { text: 'Bread, Soap, Corn, Toast' },
            { text: 'A loaf/slice of bread, a bar of soap, an ear of corn' },
            { text: 'Money, Traffic, Travel, Music' },
            { text: 'Taka/dollar/coin, traffic jam/car, journey/trip, a piece of music' },
          ],
          [
            { text: 'Time, Hair, Advertising, Thunder' },
            { text: 'Minute/second, an advertisement, a clap of thunder' },
            { text: 'Water, Salt, Rain, Lighting' },
            { text: 'A glass of water, a shower, a bolt of lighting' },
          ],
        ],
      },
    ],
  },
  {
    id: 'determiners',
    label: 'Determiners',
    title: 'Determiners & Quantifiers (Complete Usage Grid)',
    subtitle: 'MASTER (pp. 16–22) · Preceptors’ Digest (p. 255)',
    blocks: [
      { type: 'heading', text: 'Countable ও Uncountable অনুযায়ী Determiner ব্যবহার' },
      {
        type: 'table',
        rows: [
          [
            { text: 'কোথায় বসে', bold: true },
            { text: 'সঠিক Determiners', bold: true },
            { text: 'গুরুত্বপূর্ণ পার্থক্য ও উদাহরণ', bold: true },
          ],
          [
            { text: 'শুধু Plural Countable-এর পূর্বে' },
            { text: 'many, few, a few, the few, only a few, fewer, several, a (large) number of, the number of, these, those, both' },
            { text: '`Few` = নেই বললেই চলে (Negative) · `A few` = অল্প কিছু (Positive) · `The few` = অল্প যা আছে সব।' },
          ],
          [
            { text: 'শুধু Uncountable-এর পূর্বে' },
            { text: 'much, little, a little, the little, only a little, less, a (large/small) amount of, a great/good deal of' },
            { text: '`Little` = নেই বললেই চলে (Negative) · `A little` = সামান্য পরিমাণ (Positive) · `The little` = সামান্য যা আছে সব।' },
          ],
          [
            { text: 'Plural Count ও Uncountable উভয়ের পূর্বে' },
            { text: 'some, any, no, a lot of, lots of (সাধারণত plural), plenty of, enough, more, most, most of the, all, the' },
            { text: 'হ্যাঁ-বোধকে `some`; না-বোধক/প্রশ্নে `any`; ক্রিয়াবিহীন নেতিবাচক noun-এর পূর্বে `no` (`I have no interest`).' },
          ],
          [
            { text: 'শুধু Singular Count-এর পূর্বে' },
            { text: 'a, an, the, each, every, another, this, that, either, neither, many a/an' },
            { text: '`Each child` / `Each hand` (plural noun হবে না)।' },
          ],
        ],
      },
      {
        type: 'note',
        title: 'পরীক্ষায় সবচেয়ে বেশি আসা ৫টি Determiner সূক্ষ্মতা',
        text: '1. **Only + a few / a little** বসে (কখনোই *only few / only little* নয়)।\n2. **Fewer than** (Countable plural) vs **Less than** (Uncountable); তবে সংখ্যার পূর্বে `No fewer than 50 men` ও পরিমাণের পূর্বে `No less than 50 kg` বসে।\n3. **A number of + Plural Noun + Plural Verb** vs **The number of + Plural Noun + Singular Verb**।\n4. **Most + Plural Noun** (কোনো `the` নেই: `Most tourists`), কিন্তু নির্দিষ্ট হলে **Most of the + Noun**।\n5. **As many as + সংখ্যা + Plural Noun** (e.g. `as many as one lakh people`), **As much as + পরিমাণ** (`prices increased by as much as 300%`)।',
      },
    ],
  },
  {
    id: 'articles',
    label: 'Articles',
    title: 'Use of Articles (A, An, The) & Omission of Articles',
    subtitle: 'Preceptors’ Digest (pp. 256–259)',
    blocks: [
      { type: 'heading', text: '1. A এবং An-এর ব্যবহার (উচ্চারণভিত্তিক স্বর্ণনিয়ম)' },
      {
        type: 'bullets',
        items: [
          '• **Vowel sound** (অ/আ/ই/এ/ও-এর মতো উচ্চারণ) হলে **an**, **Consonant sound** হলে **a** বসে: `an egg, a pen`।',
          '• শব্দের শুরুতে `O`-এর উচ্চারণ **ওয়া** হলে **a** বসে: `a one-taka note, a one-eyed man` (ব্যতিক্রম: `an orange`)।',
          '• `U / E / Eu`-এর উচ্চারণ **ইউ (Yu)**-এর মতো হলে **a** বসে: `a university student, a unique case, a uniform, a European`।',
          '• শুরুতে `h` উহ্য (silent) থাকলে **an** (`an hour, an honest man, an heir`), কিন্তু `হ` উচ্চারিত হলে **a** (`a horse, a heart attack`)।',
          '• Abbreviation-এর প্রথম অক্ষর vowel sound হলে **an** (`an M.B.A., an F.C.P.S., an S.S.C.`), consonant sound হলে **a** (`a B.B.A., a B.A.`)।',
          '• `very` অর্থে `most` বসলে **a**: `He saw a most wonderful sight.` · `each/per` অর্থে: `50 miles an hour`, `1000 taka a month`।',
        ],
      },
      { type: 'heading', text: '2. The-এর ব্যবহার ও ব্যতিক্রম' },
      {
        type: 'bullets',
        items: [
          '• নদী, সাগর, মহাসাগর, পর্বতশ্রেণি, দ্বীপপুঞ্জ, মরুভূমি, ধর্মগ্রন্থ, সংবাদপত্র, জাহাজ, বিখ্যাত অট্টালিকা, দিক ও বিশ্বে একক কিছুর পূর্বে **the** (`The Atlantic, The Meghna, The Nile, the earth, the east`)। তবে **একটি মাত্র দ্বীপ/পর্বত/হ্রদ** (`Lake Chilka`, `Mount Everest`) হলে `the` বসে না।',
          '• ভাষার নামের পূর্বে `the` বসে না (`She speaks English`), কিন্তু **`the` বসালে জাতি বোঝায়** (`the English` = ইংরেজ জাতি, `the French` = ফরাসি জাতি)। তবে `language` শব্দ থাকলে `the English language` সঠিক।',
          '• **Superlative degree** (`the most beautiful girl, the longest river`), **যত-তত** (`The more you read, the more you learn`), এবং **of the two** থাকলে Comparative-এর আগে `the` (`Marouf is the better of the two boys`)।',
          '• **The + Adjective** = Plural Common Noun (`The brave are respected`, `The rich should pay more taxes`)। **समষ্টিবাচক দেশ**: `The USA, The UK, The UAE`।',
        ],
      },
      { type: 'heading', text: '3. Omission of Article (কোথায় Article বসে না)' },
      {
        type: 'bullets',
        items: [
          '• সাধারণভাবে **Proper, Material ও Abstract Noun**-এর পূর্বে article বসে না (`Honesty is the best policy`, `Gold is precious`); তবে `the ... of` দিয়ে নির্দিষ্ট করলে `the` বসে (`The gold of Australia is pure`)।',
          '• প্রশ্নবোধক বাক্যে `kind of / sort of / species of`-এর পরে সাধারণত article বসে না (`What kind of flower is it?`)।',
          '• **সংশ্লিষ্ট মৌলিক উদ্দেশ্যে** (`school, college, hospital, church, bed, market, prison`) গেলে article বসে না (`He went to hospital` = রোগী হিসেবে); বিশেষ/অন্য উদ্দেশ্যে গেলে `the` বসে (`He went to the hospital to see his uncle`)।',
          '• খেলা, খাবার (`have dinner/breakfast`), দিন/মাস/ঋতু/উৎসব, Apposition ও Transitive verb-এর Complement (`elected him chairman / made him President`) এবং `at home, by train, on foot, at dawn` phrase-এর মাঝে article বসে না।',
        ],
      },
    ],
  },
  {
    id: 'number',
    label: 'Number & Plural',
    title: 'Number: Singular ↔ Plural Rules & Tricky Exceptions',
    subtitle: 'Preceptors’ Digest (pp. 262–264)',
    blocks: [
      { type: 'heading', text: '1. সাধারণ ও ব্যতিক্রমী Plural রূপান্তর' },
      {
        type: 'table',
        rows: [
          [
            { text: 'নিয়ম (Rule)', bold: true },
            { text: 'Singular → Plural উদাহরণ', bold: true },
          ],
          [
            { text: 'শেষে `f / fe` → `ves`' },
            { text: 'calf→calves, half→halves, knife→knives, leaf→leaves, life→lives, loaf→loaves, thief→thieves, wife→wives, wolf→wolves' },
          ],
          [
            { text: 'শেষে `ief / if / oof / rf / ff` → শুধু `+ s`' },
            { text: 'belief→beliefs, chief→chiefs, cliff→cliffs, dwarf→dwarfs, gulf→gulfs, hoof→hoofs, roof→roofs, scarf→scarfs/scarves' },
          ],
          [
            { text: 'শেষে `consonant + o` → `+ es` (ব্যতিক্রম `+ s`)' },
            { text: 'mango→mangoes, hero→heroes, zero→zeroes · ব্যতিক্রম: piano→pianos, photo→photos, dynamo→dynamos, canto→cantos' },
          ],
          [
            { text: 'Compound Noun-এর মূল শব্দ Plural' },
            { text: 'father-in-law → fathers-in-law · commander-in-chief → commanders-in-chief · son-in-law → sons-in-law' },
          ],
          [
            { text: 'মাঝের Vowel পরিবর্তন' },
            { text: 'foot→feet, goose→geese, louse→lice, man→men, mouse→mice, tooth→teeth, woman→women' },
          ],
        ],
      },
      { type: 'heading', text: '2. বিদেশি / Greek / Latin Nouns (পরীক্ষায় সর্বাধিক আসে)' },
      {
        type: 'table',
        rows: [
          [
            { text: 'Ending Pattern', bold: true },
            { text: 'Singular → Plural Examples', bold: true },
          ],
          [
            { text: '`-um` → `-a`' },
            { text: 'addendum→addenda, agendum→agenda, bacterium→bacteria, corrigendum→corrigenda, curriculum→curricula, datum→data, erratum→errata, medium→media, memorandum→memoranda, ovum→ova, referendum→referenda, spectrum→spectra, stratum→strata' },
          ],
          [
            { text: '`-us` → `-i` (বা `-es`)' },
            { text: 'alumnus→alumni (alumna→alumnae), focus→foci/focuses, genius→genii/geniuses, locus→loci, radius→radii/radiuses, stimulus→stimuli, syllabus→syllabi/syllabuses, terminus→termini' },
          ],
          [
            { text: '`-is` → `-es`' },
            { text: 'analysis→analyses, axis→axes, basis→bases, crisis→crises, diagnosis→diagnoses, hypothesis→hypotheses, oasis→oases, parenthesis→parentheses, synopsis→synopses, thesis→theses' },
          ],
          [
            { text: '`-on` → `-a` / `-ex, -ix` → `-ices`' },
            { text: 'criterion→criteria, phenomenon→phenomena · appendix→appendices, index→indices, radix→radices, vertex→vertices' },
          ],
          [
            { text: '`-eau / -u` → `+ x / + s`' },
            { text: 'adieu→adieus/adieux, bureau→bureaux/bureaus, milieu→milieux, plateau→plateaux/plateaus · formula → formulae/formulas' },
          ],
        ],
      },
      { type: 'heading', text: '3. দেখতে এক কিন্তু আচরণে ভিন্ন Nouns' },
      {
        type: 'bullets',
        items: [
          '• **Always Plural (সর্বদা Plural ও Plural Verb নেয়):** `scissors, glasses, trousers, belongings, goods, surroundings, ashes, proceeds, riches, wages, billiards, vegetables`. (e.g. `two pairs of jeans`)',
          '• **Look Plural but Singular (দেখতে `s`-যুক্ত কিন্তু অর্থ ও Verb Singular):** `physics, mathematics, economics, politics, statistics, athletics, optics, ethics, news, innings, gallows`.',
          '• **Look Singular but Plural (দেখতে Singular কিন্তু Verb Plural):** `cattle, people, police, poultry, gentry, clergy, aristocracy, peasantry, vermin, majority, children, folk`.',
          '• **Same Singular & Plural Form (উভয় রূপ এক):** `sheep, deer, fish, species, aircraft, canon, dice, pair, dozen, score, series, offspring`.',
        ],
      },
    ],
  },
];
