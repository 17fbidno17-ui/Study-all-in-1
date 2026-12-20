import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  Database,
  FolderTree,
  Gamepad2,
  LayoutGrid,
  MonitorSmartphone,
  Moon,
  Sparkles,
  Square,
  Sun,
} from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export type ThemeMode = 'system' | 'light' | 'dark';
export type UiMode = 'classic' | 'studio' | 'ps5' | 'aura' | 'lumia';

interface DeveloperViewProps {
  themeMode: ThemeMode;
  onChangeTheme: (mode: ThemeMode) => void;
  uiMode: UiMode;
  onChangeUiMode: (mode: UiMode) => void;
  totalAnswered: number;
  totalQuestions: number;
}

export const DeveloperView: React.FC<DeveloperViewProps> = ({
  themeMode,
  onChangeTheme,
  uiMode,
  onChangeUiMode,
  totalAnswered,
  totalQuestions,
}) => {
  const isOnline = useOnlineStatus();

  const uiOptions: {
    id: UiMode;
    name: string;
    badge: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'classic',
      name: 'Classic Explorer',
      badge: 'Original UI',
      description:
        'PC folder & numbered file list order with Azure top/bottom navigation bars.',
      icon: FolderTree,
    },
    {
      id: 'studio',
      name: 'Atelier Studio',
      badge: 'Workbench UI',
      description:
        'Split-pane workbench, docked command rail, quick jump (⌘K), editorial serif & grid.',
      icon: LayoutGrid,
    },
    {
      id: 'ps5',
      name: 'PS5 Horizon',
      badge: 'Console Sliding UI',
      description:
        'PlayStation 5 style sliding tile carousel, ambient hero spotlight & circular subject orbs.',
      icon: Gamepad2,
    },
    {
      id: 'aura',
      name: 'Aura Glass',
      badge: 'Liquid Glass UI',
      description:
        'Ethereal pastel aurora, liquid glass refraction, glowing orb bento dashboard & floating pill dock injected everywhere.',
      icon: Sparkles,
    },
    {
      id: 'lumia',
      name: 'Nokia Lumia',
      badge: 'Metro Live Tiles',
      description:
        'Windows Phone 8.1 flat live tiles, pure OLED black/white canvas, 0px sharp corners, lowercase panorama headers & circular app bar.',
      icon: Square,
    },
  ];

  const accentGradient =
    uiMode === 'studio'
      ? 'from-[#047857] to-[#0d9488]'
      : uiMode === 'ps5'
        ? 'from-[#0050b3] to-[#00a2ff]'
        : uiMode === 'aura'
          ? 'from-[#f1724d] to-[#c984d8]'
          : uiMode === 'lumia'
            ? 'from-[#1ba1e2] to-[#0050ef]'
            : 'from-[#0099FF] to-[#12B7F5]';

  const avatarBg =
    uiMode === 'studio'
      ? 'bg-[#047857]'
      : uiMode === 'ps5'
        ? 'bg-[#0070d1]'
        : uiMode === 'aura'
          ? 'aura-orb'
          : uiMode === 'lumia'
            ? 'bg-[#1ba1e2]'
            : 'bg-[#0099FF]';

  const activeModeLabel =
    uiMode === 'studio'
      ? 'Atelier Studio'
      : uiMode === 'ps5'
        ? 'PS5 Horizon'
        : uiMode === 'aura'
          ? 'Aura Glass'
          : uiMode === 'lumia'
            ? 'Nokia Lumia'
            : 'Classic Explorer';

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:py-8">
      {/* Developer Profile Header Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-[#262a34] dark:bg-[#1b1e24]">
        <div className={`h-24 bg-gradient-to-r ${accentGradient}`} />
        <div className="px-6 pb-6">
          <div className="-mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div
                className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 border-white text-2xl font-bold text-white dark:border-[#1b1e24] ${avatarBg}`}
              >
                SH
              </div>
              <div className="pb-1">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Developer Options
                </p>
                <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
                  Shahariar Hasan Shaon
                </h1>
              </div>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400">
              Study All in 1 · English, Bangla, Math &amp; Mental Ability
            </div>
          </div>

          <p className="mt-5 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600 dark:border-[#262a34] dark:text-slate-300">
            Built by <span className="font-semibold text-slate-900 dark:text-slate-100">Shahariar Hasan Shaon</span> to bring fast, offline-ready lectures and interactive quizzes across English, Bangla, Math, and Mental Ability into one study app.
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-slate-800 dark:text-slate-100">Contact (WhatsApp):</span>
            <a
              href="https://wa.me/8801571056139"
              target="_blank"
              rel="noopener noreferrer"
              className={`font-semibold hover:underline ${
                uiMode === 'studio'
                  ? 'text-[#047857] dark:text-[#34d399]'
                  : 'text-[#0099FF] dark:text-[#38BDF8]'
              }`}
            >
              01571056139
            </a>
          </div>
        </div>
      </div>

      {/* Interface Layout Switcher Card */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Interface Layout (UI Mode)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Switch anytime between Classic Explorer, Atelier Studio, PS5 Horizon, Aura Glass, and Nokia Lumia. All study progress stays synced.
            </p>
          </div>
          <span
            className={`mt-1 self-start text-xs font-semibold sm:mt-0 sm:self-auto ${
              uiMode === 'studio'
                ? 'text-[#047857] dark:text-[#34d399]'
                : uiMode === 'ps5'
                  ? 'text-[#0070d1] dark:text-[#38BDF8]'
                  : uiMode === 'aura'
                    ? 'text-[#d95b3d] dark:text-[#ff9a7a]'
                    : uiMode === 'lumia'
                      ? 'text-[#1ba1e2] dark:text-[#38bdf8]'
                      : 'text-[#0099FF] dark:text-[#38BDF8]'
            }`}
          >
            Active: {activeModeLabel}
          </span>
        </div>

        <div
          className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3"
          role="radiogroup"
          aria-label="Interface UI mode"
        >
          {uiOptions.map((opt) => {
            const Icon = opt.icon;
            const active = uiMode === opt.id;
            const activeAccent =
              opt.id === 'studio'
                ? 'border-[#047857] bg-[#047857]/[0.06] dark:border-[#34d399] dark:bg-[#10b981]/[0.1]'
                : opt.id === 'ps5'
                  ? 'border-[#0070d1] bg-[#0070d1]/[0.07] dark:border-[#00a2ff] dark:bg-[#00a2ff]/[0.12]'
                  : opt.id === 'aura'
                    ? 'border-[#f1724d] bg-[#f1724d]/[0.08] dark:border-[#ff9a7a] dark:bg-[#f1724d]/[0.14]'
                    : opt.id === 'lumia'
                      ? 'border-[#1ba1e2] bg-[#1ba1e2]/[0.09] dark:border-[#1ba1e2] dark:bg-[#1ba1e2]/[0.16]'
                      : 'border-[#0099FF] bg-[#0099FF]/[0.06] dark:border-[#38BDF8] dark:bg-[#38BDF8]/[0.1]';
            const iconBg =
              opt.id === 'studio'
                ? active
                  ? 'bg-[#047857] text-white dark:bg-[#059669]'
                  : 'bg-slate-100 text-slate-600 dark:bg-[#262a34] dark:text-slate-300'
                : opt.id === 'ps5'
                  ? active
                    ? 'bg-[#0070d1] text-white dark:bg-[#00a2ff]'
                    : 'bg-slate-100 text-slate-600 dark:bg-[#262a34] dark:text-slate-300'
                  : opt.id === 'aura'
                    ? active
                      ? 'aura-orb text-white'
                      : 'bg-slate-100 text-slate-600 dark:bg-[#262a34] dark:text-slate-300'
                    : opt.id === 'lumia'
                      ? active
                        ? 'bg-[#1ba1e2] text-white'
                        : 'bg-slate-100 text-slate-600 dark:bg-[#262a34] dark:text-slate-300'
                      : active
                        ? 'bg-[#0099FF] text-white'
                        : 'bg-slate-100 text-slate-600 dark:bg-[#262a34] dark:text-slate-300';

            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onChangeUiMode(opt.id)}
                className={`flex min-h-[104px] items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${
                  active
                    ? activeAccent
                    : 'border-slate-200/80 bg-[#f5f6fa]/70 hover:border-slate-300 dark:border-[#262a34] dark:bg-[#111318] dark:hover:border-slate-600'
                }`}
              >
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconBg}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {opt.name}
                    </span>
                    {active && (
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${
                          opt.id === 'studio'
                            ? 'text-[#047857] dark:text-[#34d399]'
                            : opt.id === 'ps5'
                              ? 'text-[#0070d1] dark:text-[#00a2ff]'
                              : opt.id === 'aura'
                                ? 'text-[#f1724d] dark:text-[#ff9a7a]'
                                : opt.id === 'lumia'
                                  ? 'text-[#1ba1e2] dark:text-[#38bdf8]'
                                  : 'text-[#0099FF] dark:text-[#38BDF8]'
                        }`}
                      />
                    )}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {opt.badge}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {opt.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped Settings Rows */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white divide-y divide-slate-100 dark:border-[#262a34] dark:bg-[#1b1e24] dark:divide-[#262a34]">
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0099FF]/10 text-[#0099FF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Subjects &amp; Quizzes
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                English, Bangla, Math, Mental Ability &amp; P2A Last Minute Suggestion
              </div>
            </div>
          </div>
          <div className="text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100 shrink-0">
            {totalQuestions} Qs
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0099FF]/10 text-[#0099FF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
              <Database className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Local Device Storage
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {isOnline ? 'Connected · Saved locally' : 'Offline mode · Saved locally'}
              </div>
            </div>
          </div>
          <div className="text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {totalAnswered}/{totalQuestions}
          </div>
        </div>

        <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Appearance
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Switch between System, Light, and Dark themes
            </div>
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-xl bg-[#f5f6fa] p-1 dark:bg-[#111318] self-start sm:self-auto"
            role="group"
            aria-label="Theme preference"
          >
            {(
              [
                { id: 'system', label: 'System', icon: MonitorSmartphone },
                { id: 'light', label: 'Light', icon: Sun },
                { id: 'dark', label: 'Dark', icon: Moon },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const active = themeMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeTheme(opt.id)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? uiMode === 'studio'
                        ? 'bg-white text-[#047857] shadow-xs dark:bg-[#262a34] dark:text-[#34d399]'
                        : uiMode === 'aura'
                          ? 'bg-white text-[#d95b3d] shadow-xs dark:bg-[#262a34] dark:text-[#ff9a7a]'
                          : uiMode === 'lumia'
                            ? 'bg-[#1ba1e2] text-white'
                            : 'bg-white text-[#0099FF] shadow-xs dark:bg-[#262a34] dark:text-[#38BDF8]'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
