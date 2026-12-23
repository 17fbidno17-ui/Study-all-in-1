import React from 'react';

type Rule = { name: string; rule: string; examples: string[] };

const RULES: Rule[] = [
  { name: 'Adjective প্রধানত দুই প্রকার', rule: '১. Attributive Adjective  ২. Predicative Adjective', examples: ['He is a good boy. (Attributive)', 'He is intelligent. (Predicative)'] },
  { name: 'Proper Adjective', rule: 'Proper noun থেকে proper adjective হয়।', examples: ['He is an Asian boy.'] },
  { name: 'Numeral Adjective', rule: 'Noun বা pronoun-এর সংখ্যা বা ক্রম বুঝায়।', examples: ['He is the first boy.', 'He has two pens.'] },
  { name: 'Definite Numeral', rule: 'Noun-এর নির্দিষ্ট সংখ্যা, গুণিতক বা ক্রম বুঝায়। এটি তিন প্রকার।', examples: ['Cardinal: One', 'Ordinal: First', 'Multiplicative: Single'] },
  { name: 'Indefinite Numeral', rule: 'Noun-এর অনির্দিষ্ট সংখ্যা বুঝায়।', examples: ['He has a few pens.'] },
  { name: 'Pronominal Adjective', rule: 'Pronoun যখন noun-এর পূর্বে বসে, তখন তাকে Pronominal Adjective বলে।', examples: ['This is his pen.'] },
  { name: 'Demonstrative Adjective', rule: 'Noun-কে নির্দিষ্ট করে: this, that, same, such.', examples: ['Say the same thing twice over.'] },
  { name: 'Distributive Adjective', rule: 'Distributive pronoun যখন noun-এর আগে বসে (either, neither, each, every)।', examples: ['Neither report is true.'] },
  { name: 'Interrogative Adjective', rule: 'Noun-এর পূর্বে interrogative pronoun বসলে তাকে Interrogative Adjective বলে।', examples: ['Which color is this pen?'] },
  { name: 'Relative Adjective', rule: 'Which, what যখন বাক্যের মাঝে noun-এর পূর্বে বসে।', examples: ['Do you know which phone it is?'] },
  { name: 'Possessive Adjective', rule: 'Noun-এর পূর্বে his, her, my, your, their, its বসলে তাকে Possessive Adjective বলে।', examples: ['This is his pen.'] },
  { name: 'Exclamatory Adjective', rule: 'What যখন বিস্ময় প্রকাশ করতে noun-এর পূর্বে বসে।', examples: ['What a pretty girl!'] },
  { name: 'Emphasizing Adjective', rule: 'Own এবং very জোরসূচকভাবে ব্যবহৃত হয়।', examples: ['He is my own brother.'] },
];

export const AdjectiveCoreRules: React.FC = () => (
  <div className="flex flex-col gap-3">
    {RULES.map((r) => (
      <article key={r.name} className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-[#262a34] dark:bg-[#1b1e24]">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">{r.name}</h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{r.rule}</p>
        <ul className="mt-2 text-sm font-medium text-[#0099FF]">
          {r.examples.map((e) => <li key={e}>{e}</li>)}
        </ul>
      </article>
    ))}
  </div>
);
