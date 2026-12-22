import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Moon, RotateCw, Sun } from 'lucide-react';
import { QuizModuleMeta } from '../data/quizzes';

interface QuizViewerProps {
  activeModule: QuizModuleMeta;
  onBack: () => void;
  onSyncStats: () => void;
  isDarkActive?: boolean;
  onToggleTheme?: () => void;
}

export function tryAutoFullscreen() {
  try {
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
    };
    const el = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
      msRequestFullscreen?: () => Promise<void> | void;
    };
    if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
      const req =
        el.requestFullscreen ||
        el.webkitRequestFullscreen ||
        el.msRequestFullscreen;
      if (typeof req === 'function') {
        const result = req.call(el);
        if (result && typeof (result as Promise<void>).catch === 'function') {
          (result as Promise<void>).catch(() => {});
        }
      }
    }
  } catch {
    // Ignore when browser/iframe/WebView blocks fullscreen
  }
}

export const QuizViewer: React.FC<QuizViewerProps> = ({
  activeModule,
  onBack,
  onSyncStats,
  isDarkActive = false,
  onToggleTheme,
}) => {
  const [reloadKey, setReloadKey] = useState(0);
  const [swipeState, setSwipeState] = useState<{
    edge: 'left' | 'right';
    progress: number;
  } | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const gestureRef = useRef<{
    active: boolean;
    edge: 'left' | 'right';
    startX: number;
    startY: number;
    progress: number;
  }>({
    active: false,
    edge: 'left',
    startX: 0,
    startY: 0,
    progress: 0,
  });

  const handleBack = useCallback(() => {
    onSyncStats();
    onBack();
  }, [onBack, onSyncStats]);

  const sendThemeToIframe = useCallback(() => {
    try {
      const win = iframeRef.current?.contentWindow;
      win?.postMessage(
        { type: 'QUIZ_THEME', isDark: isDarkActive },
        window.location.origin
      );

      const doc = iframeRef.current?.contentDocument;
      if (!doc?.head) return;

      const uiAttr = document.documentElement.getAttribute('data-ui');
      const isPs5 = uiAttr === 'ps5';
      const isAura = uiAttr === 'aura';
      const isLumia = uiAttr === 'lumia';
      const isNokia2700 = uiAttr === 'nokia2700';
      const existing = doc.getElementById('ui-mode-iframe-skin');
      doc.getElementById('ps5-iframe-skin')?.remove();

      if (!isPs5 && !isAura && !isLumia && !isNokia2700) {
        existing?.remove();
        return;
      }

      const styleEl = existing ?? doc.createElement('style');
      styleEl.id = 'ui-mode-iframe-skin';
      styleEl.textContent = isNokia2700
        ? `
        :root, :root.light {
          --bg: #eef3f9;
          --card: #ffffff;
          --text: #0f172a;
          --muted: #475569;
          --accent: #124191;
          --picked: #1957b8;
          --imp2: #124191;
          --line: #b9c8db;
        }
        :root.dark {
          --bg: #0b1019;
          --card: #141d2b;
          --text: #f1f5f9;
          --muted: #94a3b8;
          --accent: #3b82f6;
          --picked: #2563eb;
          --imp2: #60a5fa;
          --line: #29384d;
        }
        *, *::before, *::after {
          border-radius: 4px !important;
          box-shadow: none !important;
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
        }
        body {
          background-color: var(--bg) !important;
          background-image: none !important;
          color: var(--text) !important;
          font-family: "Plus Jakarta Sans", "Segoe UI", Tahoma, sans-serif !important;
        }
        .card {
          background: var(--card) !important;
          border: 1px solid var(--line) !important;
        }
        .stat, .exams-line, .opt, .flag, .hard-btn, .btn.secondary {
          background: var(--bg) !important;
          border: 1px solid var(--line) !important;
        }
        .opt:hover {
          border-color: var(--accent) !important;
        }
        .btn:not(.secondary) {
          background: linear-gradient(180deg, #2563eb 0%, #124191 100%) !important;
          color: #ffffff !important;
          border: 1px solid #0e3375 !important;
        }
      `
        : isLumia
        ? `
        :root, :root.light {
          --bg: #ffffff;
          --card: #f2f2f2;
          --text: #000000;
          --muted: #5a5a5a;
          --accent: #1ba1e2;
          --picked: #1ba1e2;
          --imp2: #0050ef;
          --line: #d4d4d4;
        }
        :root.dark {
          --bg: #000000;
          --card: #141414;
          --text: #ffffff;
          --muted: #9b9b9b;
          --accent: #1ba1e2;
          --picked: #1ba1e2;
          --imp2: #38bdf8;
          --line: #2c2c2c;
        }
        *, *::before, *::after {
          border-radius: 0px !important;
          box-shadow: none !important;
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
        }
        body {
          background-color: var(--bg) !important;
          background-image: none !important;
          color: var(--text) !important;
          font-family: "Segoe UI", system-ui, -apple-system, sans-serif !important;
        }
        .card {
          background: var(--card) !important;
          border: 2px solid var(--line) !important;
        }
        .stat, .exams-line, .opt, .flag, .hard-btn, .btn.secondary {
          background: var(--bg) !important;
          border: 2px solid var(--line) !important;
        }
        .opt:hover {
          border-color: var(--accent) !important;
        }
        .btn:not(.secondary) {
          background: #1ba1e2 !important;
          color: #ffffff !important;
          border: 2px solid #1ba1e2 !important;
        }
      `
        : isAura
        ? `
        :root, :root.light {
          --bg: #efecf1;
          --card: rgba(255, 255, 255, 0.58);
          --text: #1e1d26;
          --muted: #5d5b6c;
          --accent: #f1724d;
          --picked: #e75c82;
          --imp2: #d95b3d;
          --line: rgba(255, 255, 255, 0.85);
        }
        :root.dark {
          --bg: #0e0f18;
          --card: rgba(24, 26, 42, 0.56);
          --text: #f4f2f8;
          --muted: #b0acc2;
          --accent: #ff8c66;
          --picked: #f472b6;
          --imp2: #ff9a7a;
          --line: rgba(255, 255, 255, 0.16);
        }
        body {
          background-color: var(--bg) !important;
          background-image:
            radial-gradient(ellipse 68% 58% at 14% 92%, rgba(250, 178, 148, 0.42), transparent 62%),
            radial-gradient(ellipse 64% 56% at 88% 96%, rgba(196, 154, 242, 0.38), transparent 60%),
            radial-gradient(ellipse 52% 48% at 48% 12%, rgba(255, 255, 255, 0.45), transparent 66%) !important;
          background-attachment: fixed !important;
        }
        :root.dark body {
          background-image:
            radial-gradient(ellipse 68% 58% at 14% 92%, rgba(194, 96, 78, 0.28), transparent 62%),
            radial-gradient(ellipse 64% 56% at 88% 96%, rgba(114, 72, 186, 0.34), transparent 60%) !important;
        }
        .card {
          backdrop-filter: blur(28px) saturate(175%);
          -webkit-backdrop-filter: blur(28px) saturate(175%);
          border: 1.5px solid var(--line) !important;
          border-radius: 26px !important;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), 0 18px 44px -20px rgba(84, 62, 114, 0.28) !important;
        }
        .stat, .exams-line, .opt, .flag, .hard-btn, .btn.secondary {
          background: rgba(255, 255, 255, 0.38) !important;
          backdrop-filter: blur(18px);
          border: 1px solid var(--line) !important;
        }
        :root.dark .stat, :root.dark .exams-line, :root.dark .opt, :root.dark .flag, :root.dark .hard-btn, :root.dark .btn.secondary {
          background: rgba(255, 255, 255, 0.065) !important;
        }
        .opt {
          border-radius: 18px !important;
          transition: transform .15s ease, border-color .15s ease, background .15s ease;
        }
        .opt:hover {
          border-color: var(--accent) !important;
          transform: translateY(-1px);
        }
        .btn {
          border-radius: 9999px !important;
        }
        .btn:not(.secondary) {
          background: linear-gradient(135deg, #f1724d 0%, #e75c82 100%) !important;
          box-shadow: 0 8px 20px -8px rgba(235, 96, 118, 0.55) !important;
        }
      `
        : `
        :root, :root.light {
          --bg: #ecf1f8;
          --card: rgba(255, 255, 255, 0.78);
          --text: #0b1220;
          --muted: #556278;
          --accent: #0070d1;
          --picked: #0070d1;
          --imp2: #0070d1;
          --line: rgba(15, 23, 42, 0.1);
        }
        :root.dark {
          --bg: #050811;
          --card: rgba(15, 22, 38, 0.74);
          --text: #f3f6fc;
          --muted: #9aa7c0;
          --accent: #00a2ff;
          --picked: #38bdf8;
          --imp2: #38bdf8;
          --line: rgba(255, 255, 255, 0.11);
        }
        body {
          background-color: var(--bg) !important;
          background-image:
            radial-gradient(circle at 88% 8%, rgba(0, 140, 255, 0.22), transparent 46%),
            radial-gradient(circle at 10% 90%, rgba(0, 112, 209, 0.16), transparent 44%) !important;
        }
        .card {
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid var(--line);
          border-radius: 22px !important;
          box-shadow: 0 18px 42px -20px rgba(0, 0, 0, 0.45) !important;
        }
        .stat, .exams-line, .opt, .flag, .hard-btn, .btn.secondary {
          background: rgba(127, 148, 184, 0.1) !important;
          border: 1px solid var(--line);
        }
        .opt {
          border-radius: 14px !important;
          transition: transform .15s ease, border-color .15s ease, background .15s ease;
        }
        .opt:hover {
          border-color: var(--accent) !important;
        }
        .btn {
          border-radius: 9999px !important;
        }
      `;
      if (!existing) {
        doc.head.appendChild(styleEl);
      }
    } catch {
      // Ignore cross-origin edge cases
    }
  }, [isDarkActive]);

  useEffect(() => {
    sendThemeToIframe();
    const observer = new MutationObserver(() => sendThemeToIframe());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-ui', 'class'],
    });
    return () => observer.disconnect();
  }, [sendThemeToIframe]);

  useEffect(() => {
    tryAutoFullscreen();

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type === 'QUIZ_BACK') {
        handleBack();
      } else if (event.data?.type === 'QUIZ_ENSURE_FULLSCREEN') {
        tryAutoFullscreen();
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [handleBack]);

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) {
      gestureRef.current.active = false;
      return;
    }
    const touch = e.touches[0];
    const width = window.innerWidth;
    if (touch.clientX <= 36) {
      gestureRef.current = {
        active: true,
        edge: 'left',
        startX: touch.clientX,
        startY: touch.clientY,
        progress: 0,
      };
    } else if (touch.clientX >= width - 36) {
      gestureRef.current = {
        active: true,
        edge: 'right',
        startX: touch.clientX,
        startY: touch.clientY,
        progress: 0,
      };
    } else {
      gestureRef.current.active = false;
    }
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const g = gestureRef.current;
    if (!g.active || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - g.startX;
    const dy = touch.clientY - g.startY;
    if (Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx)) {
      g.active = false;
      setSwipeState(null);
      return;
    }
    const progress = g.edge === 'left' ? dx : -dx;
    g.progress = progress;
    if (progress > 14) {
      setSwipeState({ edge: g.edge, progress });
    } else {
      setSwipeState(null);
    }
  };

  const onTouchEnd = () => {
    const g = gestureRef.current;
    if (g.active && g.progress >= 65) {
      handleBack();
    }
    g.active = false;
    g.progress = 0;
    setSwipeState(null);
  };

  const iframeSrc = `${activeModule.htmlPath}?theme=${isDarkActive ? 'dark' : 'light'}`;

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      className="fixed inset-0 z-50 flex h-dvh w-screen flex-col bg-[#f5f6fa] pt-safe pb-safe px-safe dark:bg-[#111318]"
    >
      {/* Full-Page Top Bar with Top-Left Back Button */}
      <header className="flex h-13 shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-2 sm:px-4 dark:border-[#262a34] dark:bg-[#1b1e24]">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-2.5 text-sm font-semibold text-[#0099FF] transition-colors hover:bg-[#f5f6fa] active:bg-[#eef3fc] dark:text-[#38BDF8] dark:hover:bg-[#262a34] whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" />
          <span>Back</span>
        </button>

        <div className="min-w-0 text-center">
          <div className="text-sm font-bold text-slate-900 truncate dark:text-slate-100">
            {activeModule.title}
          </div>
          <div className="text-[11px] text-slate-500 truncate dark:text-slate-400">
            {activeModule.kicker} · {activeModule.totalQuestions} Qs
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDarkActive ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDarkActive ? 'Light mode' : 'Dark mode'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-[#f5f6fa] hover:text-[#0099FF] dark:text-slate-300 dark:hover:bg-[#262a34] dark:hover:text-[#38BDF8]"
            >
              {isDarkActive ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          )}

          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            aria-label="Reload quiz"
            title="Reload quiz"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-[#f5f6fa] hover:text-[#0099FF] dark:text-slate-400 dark:hover:bg-[#262a34] dark:hover:text-[#38BDF8]"
          >
            <RotateCw className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Edge-to-edge Full-Page Quiz Frame */}
      <div className="relative flex-1 min-h-0 w-full">
        <iframe
          ref={iframeRef}
          key={`${activeModule.id}-${reloadKey}`}
          src={iframeSrc}
          title={activeModule.title}
          onLoad={() => {
            sendThemeToIframe();
            onSyncStats();
          }}
          allowFullScreen
          className="h-full w-full border-0 bg-[#f5f6fa] dark:bg-[#111318]"
        />
      </div>

      {/* Android Edge-Swipe Back Indicator */}
      {swipeState && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed top-1/2 z-50 flex h-14 w-9 -translate-y-1/2 items-center justify-center rounded-xl shadow-lg transition-colors ${
            swipeState.edge === 'left' ? 'left-3' : 'right-3'
          } ${
            swipeState.progress >= 65
              ? 'bg-[#0099FF] text-white'
              : 'bg-white/95 text-slate-700 dark:bg-[#1b1e24]/95 dark:text-slate-200'
          }`}
        >
          {swipeState.edge === 'left' ? (
            <ChevronLeft className="h-5 w-5" />
          ) : (
            <ChevronRight className="h-5 w-5" />
          )}
        </div>
      )}
    </div>
  );
};
