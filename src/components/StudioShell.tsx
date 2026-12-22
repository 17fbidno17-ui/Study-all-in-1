import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Brain,
  Calculator,
  ClipboardCheck,
  Compass,
  Languages,
  ListOrdered,
  Moon,
  Search,
  SlidersHorizontal,
  Sun,
  User,
} from 'lucide-react';
import {
  BANGLA_BEKORON_MODULES,
  BANK_MATH_MODULES,
  ENGLISH_GRAMMAR_MODULES,
  MATH_MODULES,
  MENTAL_ABILITY_MODULES,
  QuizId,
  QuizProgressStats,
} from '../data/quizzes';
import { StudioActionTarget, StudioCommandPalette } from './StudioCommandPalette';

export type StudioNavTab =
  | 'english'
  | 'bangla'
  | 'math'
  | 'mental'
  | 'exam'
  | 'p2a'
  | 'progress'
  | 'developer';

interface StudioShellProps {
  activeTab: StudioNavTab;
  onSelectTab: (tab: StudioNavTab) => void;
  statsByQuiz: Record<QuizId, QuizProgressStats>;
  totalAnswered: number;
  totalQuestions: number;
  isDarkActive: boolean;
  onToggleTheme: () => void;
  isInsideFullPage: boolean;
  onQuickJump: (target: StudioActionTarget) => void;
  children: React.ReactNode;
}

export const StudioShell: React.FC<StudioShellProps> = ({
  activeTab,
  onSelectTab,
  statsByQuiz,
  totalAnswered,
  totalQuestions,
  isDarkActive,
  onToggleTheme,
  isInsideFullPage,
  onQuickJump,
  children,
}) => {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const overallPercent =
    totalQuestions > 0 ? Math.round((totalAnswered / totalQuestions) * 100) : 0;

  const pctFor = (mods: { id: QuizId; totalQuestions: number }[]) => {
    const tot = mods.reduce((s, m) => s + m.totalQuestions, 0);
    const ans = mods.reduce((s, m) => s + statsByQuiz[m.id].answered, 0);
    return tot > 0 ? `${Math.round((ans / tot) * 100)}%` : '0%';
  };

  const navItems: {
    id: StudioNavTab;
    code: string;
    label: string;
    meta: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'english',
      code: '01',
      label: 'English',
      meta: pctFor(ENGLISH_GRAMMAR_MODULES),
      icon: BookOpen,
    },
    {
      id: 'bangla',
      code: '02',
      label: 'Bangla',
      meta: pctFor(BANGLA_BEKORON_MODULES),
      icon: Languages,
    },
    {
      id: 'math',
      code: '03',
      label: 'Math',
      meta: pctFor([...MATH_MODULES, ...BANK_MATH_MODULES]),
      icon: Calculator,
    },
    {
      id: 'mental',
      code: '04',
      label: 'Mental Ability',
      meta: pctFor(MENTAL_ABILITY_MODULES),
      icon: Brain,
    },
    {
      id: 'exam',
      code: '05',
      label: 'Model Test 100',
      meta: '100M',
      icon: ClipboardCheck,
    },
    {
      id: 'p2a',
      code: '06',
      label: 'P2A Suggestion',
      meta: '10 sub',
      icon: ListOrdered,
    },
    {
      id: 'progress',
      code: '07',
      label: 'Analytics',
      meta: `${overallPercent}%`,
      icon: BarChart3,
    },
    {
      id: 'developer',
      code: '08',
      label: 'Developer & UI',
      meta: 'Config',
      icon: User,
    },
  ];

  const studyTabs: { id: StudioNavTab; label: string }[] = [
    { id: 'english', label: 'English' },
    { id: 'bangla', label: 'Bangla' },
    { id: 'math', label: 'Math' },
    { id: 'mental', label: 'Mental' },
  ];

  const isStudySubjectTab =
    activeTab === 'english' ||
    activeTab === 'bangla' ||
    activeTab === 'math' ||
    activeTab === 'mental';

  return (
    <div className="studio-canvas flex min-h-dvh w-full pt-safe px-safe text-slate-900 dark:text-slate-100">
      {/* Desktop Left Docked Studio Rail */}
      {!isInsideFullPage && (
        <aside className="hidden md:flex md:w-64 lg:w-72 md:shrink-0 md:flex-col md:border-r md:border-[#d8d3c8] md:bg-[#fffefb]/95 md:backdrop-blur-xs dark:md:border-[#24303a] dark:md:bg-[#101519]/95 md:sticky md:top-0 md:h-dvh">
          {/* Masthead */}
          <div className="border-b border-[#d8d3c8] px-5 py-5 dark:border-[#24303a]">
            <div className="flex items-center gap-2 font-studio-mono text-[10px] font-semibold tracking-widest text-[#047857] dark:text-[#34d399]">
              <Compass className="h-3.5 w-3.5" />
              <span>ATELIER STUDIO</span>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab('english')}
              className="font-display mt-1 text-left text-xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              Study All in 1
            </button>

            {/* Overall Progress Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-[11px] font-studio-mono text-slate-500 dark:text-slate-400">
                <span>TOTAL MASTERY</span>
                <span>
                  {totalAnswered}/{totalQuestions}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#e6e1d5] dark:bg-[#1f2932]">
                <div
                  className="h-full rounded-full bg-[#047857] transition-all duration-300 dark:bg-[#10b981]"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick Jump Trigger */}
          <div className="px-4 pt-4">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="studio-surface flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-xs text-slate-500 transition-colors hover:border-[#047857] hover:text-slate-900 dark:text-slate-400 dark:hover:border-[#34d399] dark:hover:text-slate-100"
            >
              <span className="flex items-center gap-2 truncate">
                <Search className="h-3.5 w-3.5 shrink-0 text-[#047857] dark:text-[#34d399]" />
                <span className="truncate">Quick Jump...</span>
              </span>
              <span className="font-studio-mono rounded bg-[#f3f1eb] px-1.5 py-0.5 text-[10px] text-slate-600 dark:bg-[#1d262e] dark:text-slate-300">
                ⌘K
              </span>
            </button>
          </div>

          {/* Vertical Navigation Index */}
          <nav
            aria-label="Studio workspace navigation"
            className="flex-1 overflow-y-auto px-3 py-4 space-y-1"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left transition-all ${
                    active
                      ? 'bg-[#047857] text-white shadow-xs dark:bg-[#059669]'
                      : 'text-slate-700 hover:bg-[#f3f1eb] dark:text-slate-300 dark:hover:bg-[#1a2229]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`font-studio-mono text-[11px] shrink-0 ${
                        active ? 'text-white/80' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {item.code}
                    </span>
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate text-sm font-semibold">{item.label}</span>
                  </div>
                  <span
                    className={`font-studio-mono text-[11px] shrink-0 ${
                      active ? 'text-white/90' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {item.meta}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Bottom Controls */}
          <div className="border-t border-[#d8d3c8] p-3.5 space-y-2 dark:border-[#24303a]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                className="studio-surface flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-xl px-3 text-xs font-semibold text-slate-800 transition-colors hover:border-[#047857] dark:text-slate-100 dark:hover:border-[#34d399]"
              >
                {isDarkActive ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-amber-400" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#047857]" />
                    <span>Dark</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('developer')}
                title="Switch UI in Developer Options"
                className="studio-surface flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-[#047857] transition-colors hover:border-[#047857] dark:text-[#34d399] dark:hover:border-[#34d399]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>UI</span>
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Right Main Canvas Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Studio Header + Subject Pill Bar */}
        {!isInsideFullPage && (
          <header className="sticky top-0 z-30 border-b border-[#d8d3c8] bg-[#fffefb]/95 backdrop-blur-md dark:border-[#24303a] dark:bg-[#101519]/95 md:hidden">
            <div className="flex h-13 items-center justify-between gap-3 px-4">
              <button
                type="button"
                onClick={() => onSelectTab('english')}
                className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
              >
                Study All in 1
              </button>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setPaletteOpen(true)}
                  aria-label="Quick search"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d8d3c8] bg-[#f8f6f0] text-slate-700 dark:border-[#24303a] dark:bg-[#161e24] dark:text-slate-200"
                >
                  <Search className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={isDarkActive ? 'Switch to light theme' : 'Switch to dark theme'}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d8d3c8] bg-[#f8f6f0] text-slate-700 dark:border-[#24303a] dark:bg-[#161e24] dark:text-slate-200"
                >
                  {isDarkActive ? (
                    <Sun className="h-4 w-4 text-amber-400" />
                  ) : (
                    <Moon className="h-4 w-4 text-[#047857]" />
                  )}
                </button>
              </div>
            </div>

            {isStudySubjectTab && (
              <div className="grid grid-cols-4 gap-1 border-t border-[#e8e3d9] px-3 py-1.5 dark:border-[#1c252d]">
                {studyTabs.map((st) => {
                  const active = activeTab === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => onSelectTab(st.id)}
                      className={`min-h-[34px] rounded-lg px-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#047857] text-white dark:bg-[#059669]'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                      }`}
                    >
                      {st.label}
                    </button>
                  );
                })}
              </div>
            )}
          </header>
        )}

        <main className={`flex flex-1 flex-col ${isInsideFullPage ? '' : 'pb-20 md:pb-4'}`}>
          {children}
        </main>

        {/* Mobile Floating Studio Bottom Dock */}
        {!isInsideFullPage && (
          <nav
            aria-label="Mobile Studio dock"
            className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#d8d3c8] bg-[#fffefb]/95 backdrop-blur-md pb-safe dark:border-[#24303a] dark:bg-[#101519]/95 md:hidden"
          >
            <div className="grid h-16 grid-cols-5 items-center">
              {(
                [
                  { id: 'study', label: 'Subjects', icon: BookOpen, active: isStudySubjectTab },
                  { id: 'exam', label: 'Model 100', icon: ClipboardCheck, active: activeTab === 'exam' },
                  { id: 'p2a', label: 'P2A', icon: ListOrdered, active: activeTab === 'p2a' },
                  { id: 'progress', label: 'Progress', icon: BarChart3, active: activeTab === 'progress' },
                  { id: 'developer', label: 'Dev / UI', icon: User, active: activeTab === 'developer' },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.id === 'study') {
                        onSelectTab(isStudySubjectTab ? activeTab : 'english');
                      } else {
                        onSelectTab(item.id);
                      }
                    }}
                    className={`flex min-h-[44px] flex-col items-center justify-center gap-1 px-1 text-[10px] font-semibold tracking-tight transition-colors ${
                      item.active
                        ? 'text-[#047857] dark:text-[#34d399]'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    <Icon className="h-[19px] w-[19px] shrink-0" />
                    <span className="truncate max-w-full">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </div>

      <StudioCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onExecute={onQuickJump}
      />
    </div>
  );
};
