export type MathBookBlock =
  | {
      type: 'bannerHeader';
      title: string;
      bookMeta: string;
    }
  | {
      type: 'introDiagram';
      heading: string;
      bullets: string[];
      diagramExpression: string;
      diagramLabels: { topLeft: string; topRight: string; bottom: string };
    }
  | {
      type: 'sectionBanner';
      title: string;
      subtitle?: string;
    }
  | {
      type: 'numberedRules';
      items: {
        num: string;
        text: string;
        callout?: {
          title: string;
          lines: string[];
        };
      }[];
      footerBox?: string;
    }
  | {
      type: 'twoColTable';
      title: string;
      headers: [string, string];
      rows: [string, string][];
    }
  | {
      type: 'powerMemoryBox';
      topWarning?: string;
      tableTitle: string;
      columns: string[][];
      tip: string;
    }
  | {
      type: 'calloutBox';
      title: string;
      lines: string[];
    }
  | {
      type: 'workingTools';
      title: string;
      items: string[];
    }
  | {
      type: 'workedBox';
      title: string;
      source?: string;
      lines: string[];
      noteBox?: {
        title: string;
        text: string;
      };
    };

export interface MathBookChapterSection {
  id: string;
  label: string;
  sourceBook: string;
  blocks: MathBookBlock[];
}

export const MATH_EXPONENT_LECTURE: MathBookChapterSection[] = [
  {
    id: 'math-working-tools',
    label: 'সূত্রাবলি ও পাওয়ার ছক',
    sourceBook: "Khairul's Basic Math & BCS Preliminary Analysis",
    blocks: [
      {
        type: 'bannerHeader',
        title: 'সূচক (Exponent)',
        bookMeta: 'মূল ধারণা ও সমন্বিত সূত্রাবলি',
      },
      {
        type: 'introDiagram',
        heading: 'প্রাথমিক ধারণা:',
        bullets: [
          "'সূচক' শব্দের অর্থ হলো 'শক্তি' (Power)। $a^n = a \\times a \\times a \\times \\dots \\times a$ ($n$ সংখ্যক $a$)।",
          '$a^n$ রাশিতে $a$-কে ভিত্তি (Base) এবং $n$-কে সূচক বা পাওয়ার (Power) বলা হয়।',
          'কোনো সংখ্যার পাওয়ার $1$ হলে সাধারণত তা লেখা হয় না, অর্থাৎ $a = a^1$।',
        ],
        diagramExpression: '$2x^5$',
        diagramLabels: {
          topLeft: '2 → সহগ',
          topRight: '5 → সূচক বা পাওয়ার',
          bottom: 'x → Base বা ভিত্তি',
        },
      },
      {
        type: 'workingTools',
        title: 'প্রয়োজনীয় সূত্রাবলি (Working Tools):',
        items: [
          '$a^m \\times a^n = a^{m+n}$ — ভিত্তি একই ও গুণ থাকলে পাওয়ার যোগ হয় (যেমন: $x^2 \\times x^3 = x^5$)',
          '$\\frac{a^m}{a^n} = a^m \\div a^n = a^{m-n}$ — ভিত্তি একই ও ভাগ থাকলে পাওয়ার বিয়োগ হয়',
          '$(a^m)^n = a^{mn}$ — পাওয়ারের ওপর পাওয়ার থাকলে গুণ হয় (যেমন: $(x^2)^3 = x^6$)',
          '$a^0 = 1$ ($a \\neq 0$); $0^0 =$ অসংজ্ঞায়িত — যেমন: $4^a = 1 \\Rightarrow 4^a = 4^0 \\Rightarrow a = 0$',
          '$a^{-n} = \\frac{1}{a^n}$ ($a \\neq 0$) — যেমন: $a^{-1} = \\frac{1}{a}$, $a^{-2} = \\frac{1}{a^2}$',
          '$(ab)^m = a^m b^m$ এবং $(\\frac{a}{b})^m = \\frac{a^m}{b^m}$ — যেমন: $\\sqrt{2} \\times \\sqrt{3} = \\sqrt{6}$',
          '$(\\frac{m}{n})^{-p} = (\\frac{n}{m})^p$ — যেমন: $(\\frac{b}{a})^{-2} = (\\frac{a}{b})^2$',
          '$\\sqrt[n]{a^m} = a^{\\frac{m}{n}}$ এবং $\\sqrt[n]{a} = a^{\\frac{1}{n}}$ — যেমন: $\\sqrt{a} = a^{\\frac{1}{2}}$, $\\sqrt[3]{a^2} = a^{\\frac{2}{3}}$',
          '$a^x = a^y \\Rightarrow x = y$ ($a > 0, a \\neq 1$) — ভিত্তি সমান হলে পাওয়ার সমান হয়',
          '$a^x = b^x \\Rightarrow a = b$ ($x \\neq 0$) — পাওয়ার সমান হলে ভিত্তি সমান হয়',
        ],
      },
      {
        type: 'powerMemoryBox',
        tableTitle: 'দ্রুত হিসাবের জন্য গুরুত্বপূর্ণ ঘাতের মান',
        columns: [
          ['$2^2 = 4$', '$2^3 = 8$', '$2^4 = 16$', '$2^5 = 32$'],
          ['$2^6 = 64$', '$2^7 = 128$', '$2^8 = 256$'],
          ['$3^2 = 9$', '$3^3 = 27$', '$3^4 = 81$', '$3^5 = 243$'],
          ['$4^2 = 16$', '$4^3 = 64$', '$4^4 = 256$', '$4^5 = 1024$'],
          ['$5^2 = 25$', '$5^3 = 125$', '$5^4 = 625$'],
          ['$6^2 = 36$', '$6^3 = 216$', '$6^4 = 1296$'],
        ],
        tip: 'উভয় দিক থেকে মনে রাখুন: $3^4 = 81 \\Leftrightarrow 81 = 3^4$',
      },
    ],
  },
];

export const BANK_MATH_EXPONENT_LECTURE: MathBookChapterSection[] = [
  {
    id: 'eminent-working-tools',
    label: 'Working Tools & Power Table',
    sourceBook: 'Eminent 7 in 1 Bank Job Solution · Page 803',
    blocks: [
      {
        type: 'bannerHeader',
        title: 'Exponent',
        bookMeta: 'Eminent 7 in 1 Bank Job Solution · Core Rules',
      },
      {
        type: 'workingTools',
        title: 'Working Tools:',
        items: [
          '$a^m \\times a^n = a^{m+n}$',
          '$\\frac{a^m}{a^n} = a^m \\div a^n = a^{m-n}$',
          '$(a^m)^n = a^{mn}$',
          '$a^{-n} = \\frac{1}{a^n}$ (e.g. $a^{-1} = \\frac{1}{a}$)',
          '$(ab)^n = a^n b^n$ and $(\\frac{a}{b})^n = \\frac{a^n}{b^n}$',
          '$(\\frac{a}{b})^{-n} = (\\frac{b}{a})^n$',
          '$a^{\\frac{m}{n}} = \\sqrt[n]{a^m}$ and $\\sqrt[n]{a} = a^{\\frac{1}{n}}$',
          '$a^0 = 1$ ($a \\neq 0$); $0^0 =$ Undefined',
          '$a^x = a^y \\Rightarrow x = y$ and $a^x = b^x \\Rightarrow a = b$',
        ],
      },
      {
        type: 'powerMemoryBox',
        tableTitle: 'Fast-Lookup Power Table',
        columns: [
          ['$2^2 = 4$', '$2^3 = 8$', '$2^4 = 16$', '$2^5 = 32$'],
          ['$2^6 = 64$', '$2^7 = 128$', '$2^8 = 256$'],
          ['$3^2 = 9$', '$3^3 = 27$', '$3^4 = 81$', '$3^5 = 243$'],
          ['$4^2 = 16$', '$4^3 = 64$', '$4^4 = 256$', '$4^5 = 1024$'],
          ['$5^2 = 25$', '$5^3 = 125$', '$5^4 = 625$'],
          ['$6^2 = 36$', '$6^3 = 216$', '$6^4 = 1296$'],
        ],
        tip: 'Tip: Think both ways — $3^4 = 81 \\Leftrightarrow 81 = 3^4$, $17^2 = 289 \\Leftrightarrow 289^{0.17} = 17^{0.34}$.',
      },
    ],
  },
  {
    id: 'bank-faculty-patterns',
    label: 'Faculty Patterns (Arts / FBS / BIBM / IBA)',
    sourceBook: 'Eminent 7 in 1 · Pages 803–809',
    blocks: [
      {
        type: 'workedBox',
        title: 'Pattern 1 (Arts Faculty): Cyclic Substitution ($abc = 1$ / $xyz = 1$)',
        source: 'BB AD 2018 · Rupali OC 2018 · BKB SO 2017 · BB Cash 2023',
        lines: [
          'Given: $x = y^a$, $y = z^b$, $z = x^c$',
          '$z = x^c$',
          '$= (y^a)^c = y^{ac}$',
          '$= (z^b)^{ac} = z^{abc}$',
          '$\\Rightarrow z^1 = z^{abc}$',
          '$\\therefore abc = 1$',
          'Similarly:',
          '$a^x = b, b^y = c, c^z = a \\Rightarrow xyz = 1$',
          '$a^x = b, b^y = a \\Rightarrow xy = 1$',
        ],
      },
      {
        type: 'workedBox',
        title: 'Pattern 2 (FBS): Equal Power Chain ($K$-Method)',
        source: 'Combined 8 Banks OG 2026 · Combined 5 Banks OC 2025',
        lines: [
          'Given: $2^x = 3^y = 6^{-z} = k$',
          '(i) $2 = k^{\\frac{1}{x}}$',
          '(ii) $3 = k^{\\frac{1}{y}}$',
          '(iii) $6 = k^{-\\frac{1}{z}}$',
          'Multiplying (i) and (ii):',
          '$2 \\times 3 = 6$',
          '$\\Rightarrow k^{\\frac{1}{x}} \\times k^{\\frac{1}{y}} = k^{-\\frac{1}{z}}$',
          '$\\Rightarrow k^{\\frac{1}{x} + \\frac{1}{y}} = k^{-\\frac{1}{z}}$',
          '$\\Rightarrow \\frac{1}{x} + \\frac{1}{y} = -\\frac{1}{z}$',
          '$\\therefore \\frac{1}{x} + \\frac{1}{y} + \\frac{1}{z} = 0$',
        ],
      },
      {
        type: 'workedBox',
        title: 'Pattern 3 (BKB SO / IBA): Units Digit Cycle & Remainder',
        source: 'BKB SO 2017 FBS · Bank Asia MTO 2017 IBA',
        lines: [
          'Units digit cycle of powers of $3$: $3, 9, 7, 1$ (repeats every $4$)',
          'Example A: Find the units digit of $n = (33)^{43} + (43)^{33}$',
          '$43 = (4 \\times 10) + 3 \\Rightarrow$ 3rd digit in cycle $= 7$',
          '$33 = (4 \\times 8) + 1 \\Rightarrow$ 1st digit in cycle $= 3$',
          'Sum $= 7 + 3 = 10 \\Rightarrow$ units digit $= 0$',
          'Example B: Remainder when $3^{24}$ is divided by $5$',
          '$3^{24} = (3^4)^6 = (81)^6$',
          'Any positive power of a number ending in $1$ ends in $1$',
          '$\\therefore$ Dividing by $5$ leaves remainder $= 1$',
        ],
      },
      {
        type: 'workedBox',
        title: 'Pattern 4 (BIBM / SUST): Identical Sum of Powers & Scientific Notation',
        source: 'BB Officer Cash 2023 · BB Officer G 2022 · Agrani SO 2017 · Pubali PO 2023',
        lines: [
          '1. $2^{30} + 2^{30} + 2^{30} + 2^{30}$',
          '$= 4 \\times 2^{30}$',
          '$= 2^2 \\times 2^{30} = 2^{32}$',
          '2. $5^{-3} + 5^{-3} + 5^{-3} + 5^{-3} + 5^{-3}$',
          '$= 5 \\times 5^{-3}$',
          '$= 5^{1-3} = 5^{-2}$',
          '3. $50^7 \\times 20^7$',
          '$= (50 \\times 20)^7$',
          '$= 1000^7 = (10^3)^7 = 10^{21}$',
        ],
      },
    ],
  },
];

export const MATH_LOGARITHM_LECTURE: MathBookChapterSection[] = [
  {
    id: 'log-khairul-formulas',
    label: 'প্রাথমিক আলোচনা ও ৯টি মূল সূত্র',
    sourceBook: "Khairul's Basic Math · পৃষ্ঠা ৫৮৭",
    blocks: [
      {
        type: 'bannerHeader',
        title: 'লগারিদম (Logarithm)',
        bookMeta: "Khairul's Basic Math · প্রাথমিক আলোচনা ও সূত্রাবলি",
      },
      {
        type: 'introDiagram',
        heading: 'প্রাথমিক আলোচনা:',
        bullets: [
          "সর্বপ্রথম স্কটল্যান্ডের গণিতবিদ 'জন নেপিয়ার' (1550–1617) লগারিদম আবিষ্কার করেন।",
          'শুধু ধনাত্মক সংখ্যার লগারিদম আছে; শূন্য ও ঋণাত্মক সংখ্যার লগারিদম নেই।',
          'যদি $a^x = M$ হয় তবে $x$-কে $M$-এর $a$ ভিত্তিক লগারিদম বা সংক্ষেপে $\\log_{a} M = x$ লেখা হয়।',
          'সাধারণ লগারিদমের ভিত্তি $10$ ধরা হয়; অর্থাৎ $\\log_{10} M$ বোঝাতে $\\log M$ লেখা হয়।',
        ],
        diagramExpression: '$\\log_{a} M = x$',
        diagramLabels: {
          topLeft: 'M → মান (ধনাত্মক)',
          topRight: 'x → লগ / পাওয়ার',
          bottom: 'a → ভিত্তিমূল (a > 0, a ≠ 1)',
        },
      },
      {
        type: 'workingTools',
        title: 'এই অধ্যায়ের ৯টি মূল সূত্র (Khairul পৃষ্ঠা ৫৮৭):',
        items: [
          '1) $\\log_{a}(MN) = \\log_{a} M + \\log_{a} N$ — গুণ থাকলে যোগ করতে হয়',
          '2) $\\log_{a}\\left(\\frac{M}{N}\\right) = \\log_{a} M - \\log_{a} N$ — ভাগ থাকলে বিয়োগ করতে হয়',
          '3) $\\log_{a} M^n = n\\log_{a} M$ — ভিত্তির ওপর পাওয়ার থাকলে পাওয়ারটি শুরুতে বসে (যেমন: $\\log_{x} 10^5 = 5\\log_{x} 10$)',
          '4) $\\log_{a} 1 = 0$ — যেকোনো বৈধ ভিত্তিমূলের ওপর ভিত্তি $1$ হলে তার উত্তর $0$ হয়',
          '5) $\\log_{a} a = 1$ — ভিত্তিমূল এবং ভিত্তি মিলে গেলে তার মান সবসময় $1$ হয় (যেমন: $\\log_{10} 10 = 1$)',
          '6) $\\log_{a} a^2 = 2$ বা $\\log_{x} x^4 = 4$ — ভিত্তিমূল ও ভিত্তি সমান হলে দুটোই বাদ গিয়ে পাওয়ারটিই উত্তর হয়',
          '7) $\\log a + \\log b + \\log c = \\log(abc)$ — $\\log$ কমন নেয়ার সময় যোগ থাকলে গুণ',
          '8) $\\log a - \\log b = \\log\\left(\\frac{a}{b}\\right)$ — $\\log$ কমন নেয়ার সময় বিয়োগ থাকলে ভাগ (প্রথমটি উপরে বসে)',
          '9) $\\log_{a} y = x \\iff a^x = y$ — সবথেকে গুরুত্বপূর্ণ সূত্র: পাওয়ার ও মান স্থান বদল করে $\\log$ উঠে যায়!',
        ],
      },
      {
        type: 'calloutBox',
        title: 'গুরুত্বপূর্ণ কৌশল (Learning Point):',
        lines: [
          '☛ কোনো পাওয়ার বা মান দেয়া থাকলে $\\log$ তুলে দিয়ে ভিত্তিমূলের ওপর ডানপাশের পাওয়ার বসিয়ে মানটির সাথে সমান করুন: $\\log_{a} x = b \\implies a^b = x$ এবং $\\log_{x} 4 = 2 \\implies x^2 = 4$।',
          '☛ ভিত্তিমূল ও ওপরের মান একই ঘাতে আনতে পারলে অংক ২ সেকেন্ডেই শেষ: $\\log_{\\sqrt{2}} 16 = \\log_{\\sqrt{2}}(\\sqrt{2})^8 = 8$।',
        ],
      },
    ],
  },
  {
    id: 'log-essential-rules',
    label: 'সূত্রের ছক ও ৭টি শর্তাবলি',
    sourceBook: "Preceptors' Digest ও সমন্বিত সূত্র তালিকা",
    blocks: [
      {
        type: 'twoColTable',
        title: 'দ্রুত মুখস্থ রাখার সূত্রের ছক:',
        headers: ['সূত্রাবলি', 'মনে রাখুন'],
        rows: [
          ['$\\log_{a}(mn) = \\log_{a} m + \\log_{a} n$', 'গুণ থাকলে যোগ হয়'],
          ['$\\log_{a}\\left(\\frac{m}{n}\\right) = \\log_{a} m - \\log_{a} n$', 'ভাগ থাকলে বিয়োগ হয়'],
          ['$\\log_{a} a = 1$', '$\\log$-এর ক্ষেত্রে base এবং value সমান হলে $1$ হয়'],
          ['$\\log_{10} 1 = 0,\\ \\log_{a} 1 = 0$', 'Base যাই থাকুক না কেন, $\\log 1$ এর মান শূন্য ($0$) হয়'],
          ['$\\log_{a} m^r = r\\log_{a} m$', 'power ($r$) শুরুতে লেখা যায় ($m$ ধনাত্মক ও $r$ বাস্তব সংখ্যা)'],
        ],
      },
      {
        type: 'numberedRules',
        items: [
          {
            num: '১.',
            text: '$a^x = N\\ (a > 0,\\ a \\neq 1)$ হলে, $x = \\log_{a} N$-কে $N$-এর $a$ ভিত্তিক লগ বলা হয়।',
          },
          {
            num: '২.',
            text: '$a > 0,\\ a \\neq 1$ হলে $\\log_{a} 1 = 0$ এবং $\\log_{a} a = 1$। (৪০তম বিসিএস-এ এই শর্ত এসেছিল)',
          },
          {
            num: '৩.',
            text: '$a > 0,\\ a \\neq 1$ ও $b > 0$ হলে $\\log_{a}(a^x) = x$ এবং $a^{\\log_{a} b} = b$ (যেমন $2^{\\log_{2} 15} = 15$)।',
          },
          {
            num: '৪.',
            text: '$x > 0,\\ y > 0$ এবং $a > 0,\\ a \\neq 1$ হলে $\\log_{a} x = \\log_{a} y \\iff x = y$।',
          },
          {
            num: '৫.',
            text: '$a > 1$ এবং $x > 1$ হলে $\\log_{a} x > 0$; আবার $0 < a < 1$ এবং $0 < x < 1$ হলেও $\\log_{a} x > 0$।',
          },
          {
            num: '৬.',
            text: '$a > 1$ এবং $0 < x < 1$ হলে $\\log_{a} x < 0$ (অর্থাৎ $0$ ও $1$-এর মধ্যবর্তী ভগ্নাংশের লগ ঋণাত্মক হয়)।',
          },
          {
            num: '৭.',
            text: 'ভিত্তি পরিবর্তন সূত্র (Base Change): $\\log_{a} b \\times \\log_{b} a = 1$ এবং $\\log_{a} b \\times \\log_{b} c = \\log_{a} c$। বৈজ্ঞানিক আকার $a \\times 10^n$-এ সর্বদা $1 \\leq a < 10$।',
          },
        ],
        footerBox: 'সূচক ও লগারিদম পরস্পর বিপরীত প্রক্রিয়া: $a^x = y \\iff \\log_{a} y = x$',
      } as unknown as MathBookBlock,
    ],
  },
];

