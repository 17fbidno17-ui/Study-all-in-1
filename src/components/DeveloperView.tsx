import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Cloud,
  Database,
  FolderTree,
  Gamepad2,
  LayoutGrid,
  LogOut,
  MonitorSmartphone,
  Moon,
  RefreshCw,
  Smartphone,
  Sparkles,
  Square,
  Sun,
} from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import {
  getCloudSyncState,
  signInWithGoogleDeveloperOnly,
  signOutDeveloperOnly,
  subscribeCloudSyncState,
  syncLocalProgressToCloud,
  type CloudSyncState,
} from '../lib/cloudSync';

export type ThemeMode = 'system' | 'light' | 'dark';
export type UiMode = 'classic' | 'studio' | 'ps5' | 'aura' | 'lumia' | 'nokia2700';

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
  const [cloudState, setCloudState] = useState<CloudSyncState>(() => getCloudSyncState());

  useEffect(() => {
    return subscribeCloudSyncState(setCloudState);
  }, []);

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
    {
      id: 'nokia2700',
      name: 'Nokia 2700 Classic',
      badge: 'Series 40 UI',
      description:
        'Retro Nokia S40 3x3 icon menu, active standby clock & signal bar, blue highlight strips, and 3-softkey bar.',
      icon: Smartphone,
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
            : uiMode === 'nokia2700'
              ? 'from-[#124191] to-[#1e64c8]'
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
            : uiMode === 'nokia2700'
              ? 'bg-[#124191]'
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
            : uiMode === 'nokia2700'
              ? 'Nokia 2700 Classic'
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

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-[#262a34] dark:text-slate-300">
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

      {/* Google Account & Cloud Backup Card (Developer tab only) */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                uiMode === 'studio'
                  ? 'bg-[#047857]/10 text-[#047857] dark:bg-[#10b981]/15 dark:text-[#34d399]'
                  : uiMode === 'aura'
                    ? 'bg-[#f1724d]/10 text-[#d95b3d] dark:bg-[#f1724d]/15 dark:text-[#ff9a7a]'
                    : uiMode === 'nokia2700'
                      ? 'bg-[#124191]/10 text-[#124191] dark:bg-[#3b82f6]/15 dark:text-[#60a5fa]'
                      : 'bg-[#0099FF]/10 text-[#0099FF] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]'
              }`}
            >
              <Cloud className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Cloud Backup &amp; Google Sync
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {cloudState.user
                  ? 'Your answered questions, completed tests, scores, and settings sync silently in the background.'
                  : 'Optional: Sign in with Google to back up your progress to the cloud and restore it after reinstalling. Offline mode continues to work normally.'}
              </p>
            </div>
          </div>

          {!cloudState.user && (
            <button
              type="button"
              disabled={cloudState.busy}
              onClick={() => void signInWithGoogleDeveloperOnly()}
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#313644] dark:bg-[#111318] dark:text-slate-100 dark:hover:bg-[#262a34]"
            >
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>{cloudState.busy ? 'Signing in…' : 'Sign in with Google'}</span>
            </button>
          )}
        </div>

        {cloudState.user && (
          <div className="mt-4 flex flex-col gap-3 rounded-xl border border-slate-200/80 bg-[#f5f6fa]/75 p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-[#262a34] dark:bg-[#111318]">
            <div className="flex min-w-0 items-center gap-3">
              {cloudState.user.photoURL ? (
                <img
                  src={cloudState.user.photoURL}
                  alt={cloudState.user.displayName || 'Google user'}
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 shrink-0 rounded-full object-cover border border-slate-200 dark:border-[#313644]"
                />
              ) : (
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${avatarBg}`}
                >
                  {(cloudState.user.displayName || cloudState.user.email || 'U')
                    .slice(0, 1)
                    .toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {cloudState.user.displayName || 'Google Account'}
                </div>
                <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                  {cloudState.user.email || cloudState.user.uid}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {cloudState.syncing
                    ? 'Syncing with cloud…'
                    : cloudState.lastRestoredAt
                      ? `Restored ${cloudState.restoredKeyCount} saved items · ${new Date(
                          cloudState.lastRestoredAt
                        ).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                      : cloudState.lastSyncedAt
                        ? `Last synced · ${new Date(cloudState.lastSyncedAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}`
                        : isOnline
                          ? 'Cloud sync active'
                          : 'Offline · changes will sync when online'}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={cloudState.busy || cloudState.syncing || !isOnline}
                onClick={() => void syncLocalProgressToCloud(true)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#313644] dark:bg-[#1b1e24] dark:text-slate-200 dark:hover:bg-[#262a34]"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${cloudState.syncing ? 'animate-spin' : ''}`} />
                <span>Sync Now</span>
              </button>
              <button
                type="button"
                disabled={cloudState.busy}
                onClick={() => void signOutDeveloperOnly()}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{cloudState.busy ? 'Signing out…' : 'Sign out'}</span>
              </button>
            </div>
          </div>
        )}

        {cloudState.error && (
          <div
            role="alert"
            className="mt-3 flex items-start gap-2.5 rounded-xl border border-rose-300/80 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800 dark:border-rose-500/35 dark:bg-rose-500/10 dark:text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            <span className="min-w-0 break-words leading-relaxed">{cloudState.error}</span>
          </div>
        )}
      </div>

      {/* Interface Layout Switcher Card */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-[#262a34] dark:bg-[#1b1e24]">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Interface Layout (UI Mode)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Switch anytime between Classic Explorer, Atelier Studio, PS5 Horizon, Aura Glass, Nokia Lumia, and Nokia 2700 Classic. All study progress stays synced.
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
                      : uiMode === 'nokia2700'
                        ? 'text-[#124191] dark:text-[#60a5fa]'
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
                      : opt.id === 'nokia2700'
                        ? 'border-[#124191] bg-[#124191]/[0.08] dark:border-[#60a5fa] dark:bg-[#2563eb]/[0.16]'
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
                      : opt.id === 'nokia2700'
                        ? active
                          ? 'bg-[#124191] text-white dark:bg-[#2563eb]'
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
                                  : opt.id === 'nokia2700'
                                    ? 'text-[#124191] dark:text-[#60a5fa]'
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
                            : uiMode === 'nokia2700'
                              ? 'bg-[#124191] text-white dark:bg-[#2563eb]'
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
