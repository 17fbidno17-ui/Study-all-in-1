import React from 'react';
import { ArrowLeft, ChevronRight, Folder } from 'lucide-react';
import { ProgressRing } from './ProgressRing';

export interface BreadcrumbSegment {
  label: string;
  onClick?: () => void;
}

interface ExplorerBreadcrumbProps {
  segments: BreadcrumbSegment[];
  onBack: () => void;
}

export const ExplorerBreadcrumb: React.FC<ExplorerBreadcrumbProps> = ({
  segments,
  onBack,
}) => {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 dark:border-[#262a34] dark:bg-[#1b1e24]">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#f5f6fa] px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:bg-[#262a34] dark:text-slate-200 dark:hover:bg-[#313644] whitespace-nowrap shrink-0"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back</span>
      </button>

      <nav aria-label="Folder path" className="flex min-w-0 flex-wrap items-center gap-1 text-xs">
        {segments.map((seg, idx) => {
          const isLast = idx === segments.length - 1;
          return (
            <React.Fragment key={`${seg.label}-${idx}`}>
              {idx > 0 && (
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500"
                  aria-hidden="true"
                />
              )}
              {seg.onClick && !isLast ? (
                <button
                  type="button"
                  onClick={seg.onClick}
                  className="rounded-md px-1.5 py-1 font-medium text-[#0077CC] transition-colors hover:bg-[#0099FF]/10 hover:underline dark:text-[#38BDF8] whitespace-nowrap"
                >
                  {seg.label}
                </button>
              ) : (
                <span
                  className={`px-1.5 py-1 whitespace-nowrap ${
                    isLast
                      ? 'font-bold text-slate-900 dark:text-slate-100'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {seg.label}
                </span>
              )}
            </React.Fragment>
          );
        })}
      </nav>
    </div>
  );
};

interface ExplorerListProps {
  children: React.ReactNode;
}

export const ExplorerList: React.FC<ExplorerListProps> = ({ children }) => {
  return (
    <ol className="divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:divide-[#262a34] dark:border-[#262a34] dark:bg-[#1b1e24]">
      {children}
    </ol>
  );
};

interface ExplorerRowProps {
  index: number;
  kind: 'folder' | 'file';
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  rightLabel?: string;
  progressPercent?: number;
  highlight?: boolean;
  onClick: () => void;
}

export const ExplorerRow: React.FC<ExplorerRowProps> = ({
  index,
  kind,
  icon,
  title,
  subtitle,
  rightLabel,
  progressPercent,
  highlight = false,
  onClick,
}) => {
  const indexText = String(index).padStart(2, '0');

  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className={`flex min-h-[64px] w-full items-center gap-3 px-4 py-3 text-left transition-colors sm:gap-4 sm:px-5 ${
          highlight
            ? 'bg-[#0099FF]/[0.04] hover:bg-[#0099FF]/[0.09] dark:bg-[#38BDF8]/[0.06] dark:hover:bg-[#38BDF8]/[0.12]'
            : 'hover:bg-[#f5f6fa]/90 dark:hover:bg-[#232730]'
        }`}
      >
        <span className="w-6 shrink-0 text-right text-xs font-semibold tabular-nums text-slate-400 dark:text-slate-500">
          {indexText}.
        </span>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
            highlight
              ? 'bg-gradient-to-br from-[#0099FF] to-[#12B7F5] text-white'
              : kind === 'folder'
                ? 'bg-amber-500/12 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300'
                : 'bg-[#0099FF]/10 text-[#0077CC] dark:bg-[#38BDF8]/12 dark:text-[#38BDF8]'
          }`}
        >
          {icon ?? <Folder className="h-4 w-4" />}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-[15px] font-bold text-slate-900 dark:text-slate-100">
              {title}
            </span>
          </div>
          {subtitle && (
            <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {rightLabel && (
            <span
              className={`hidden text-xs font-semibold tabular-nums sm:inline ${
                highlight
                  ? 'text-[#0077CC] dark:text-[#38BDF8]'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {rightLabel}
            </span>
          )}
          {typeof progressPercent === 'number' && (
            <ProgressRing percent={progressPercent} size={34} strokeWidth={3.5} />
          )}
          <ChevronRight className="h-4 w-4 text-slate-400" />
        </div>
      </button>
    </li>
  );
};
