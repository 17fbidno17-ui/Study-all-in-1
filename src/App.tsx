import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Brain,
  Calculator,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Languages,
  ListOrdered,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import { AuraScreen, AuraWorkspace } from './components/AuraWorkspace';
import {
  BanglaPart,
  BanglaSection,
  BanglaSubView,
  BanglaTopicId,
} from './components/BanglaSection';
import { DeveloperView, ThemeMode, UiMode } from './components/DeveloperView';
import {
  EnglishPart,
  EnglishSection,
  EnglishSubView,
  EnglishTopicId,
} from './components/EnglishSection';
import {
  MathPart,
  MathSection,
  MathSubView,
  MathTopicId,
} from './components/MathSection';
import {
  MentalAbilitySection,
  MentalChapterId,
  MentalSubView,
} from './components/MentalAbilitySection';
import { LumiaScreen, LumiaWorkspace } from './components/LumiaWorkspace';
import { ModelTestSection } from './components/ModelTestSection';
import { Nokia2700Workspace, NokiaScreen } from './components/Nokia2700Workspace';
import { OfflineIndicator } from './components/OfflineIndicator';
import { P2ASuggestionSection } from './components/P2ASuggestionSection';
import { ProgressView } from './components/ProgressView';
import { PS5Screen, PS5Workspace } from './components/PS5Workspace';
import { tryAutoFullscreen } from './components/QuizViewer';
import { StudioActionTarget } from './components/StudioCommandPalette';
import { StudioShell } from './components/StudioShell';
import {
  StudioActiveViewer,
  StudioFolderPath,
  StudioSubject,
  StudioWorkspace,
} from './components/StudioWorkspace';
import {
  ALL_QUIZ_MODULES,
  QuizId,
  QuizProgressStats,
  readQuizStats,
} from './data/quizzes';
import {
  initCloudSync,
  scheduleCloudSync,
  subscribeCloudRestore,
} from './lib/cloudSync';

type AppTab =
  | 'english'
  | 'bangla'
  | 'math'
  | 'mental'
  | 'exam'
  | 'p2a'
  | 'progress'
  | 'developer';

const THEME_STORAGE_KEY = 'eng2nd_theme_mode';
const UI_MODE_STORAGE_KEY = 'eng2nd_ui_mode';

function statsFor(id: QuizId): QuizProgressStats {
  const mod = ALL_QUIZ_MODULES.find((m) => m.id === id)!;
  return readQuizStats(mod);
}

function computeAllStats(): Record<QuizId, QuizProgressStats> {
  return {
    preposition: statsFor('preposition'),
    sentence: statsFor('sentence'),
    'gerund-participle': statsFor('gerund-participle'),
    'noun-determiner-article-number': statsFor('noun-determiner-article-number'),
    sandhi: statsFor('sandhi'),
    'math-exponent': statsFor('math-exponent'),
    'bank-math-exponent': statsFor('bank-math-exponent'),
    'math-logarithm': statsFor('math-logarithm'),
    'mental-coding': statsFor('mental-coding'),
    'mental-blood': statsFor('mental-blood'),
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('english');
  const [englishPart, setEnglishPart] = useState<EnglishPart>(null);
  const [englishTopic, setEnglishTopic] = useState<EnglishTopicId>(null);
  const [englishSubView, setEnglishSubView] = useState<EnglishSubView>('overview');

  const [banglaPart, setBanglaPart] = useState<BanglaPart>(null);
  const [banglaTopic, setBanglaTopic] = useState<BanglaTopicId>(null);
  const [banglaSubView, setBanglaSubView] = useState<BanglaSubView>('overview');

  const [mathPart, setMathPart] = useState<MathPart>(null);
  const [mathTopic, setMathTopic] = useState<MathTopicId>(null);
  const [mathSubView, setMathSubView] = useState<MathSubView>('overview');

  const [mentalChapter, setMentalChapter] = useState<MentalChapterId>(null);
  const [mentalSubView, setMentalSubView] = useState<MentalSubView>('overview');

  const [p2aSubjectId, setP2aSubjectId] = useState<string | null>(null);
  const [selectedModelTestNumber, setSelectedModelTestNumber] = useState<number | null>(null);

  const [statsByQuiz, setStatsByQuiz] = useState<Record<QuizId, QuizProgressStats>>(() =>
    computeAllStats()
  );
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'system';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
    return 'system';
  });
  const [uiMode, setUiMode] = useState<UiMode>(() => {
    if (typeof window === 'undefined') return 'classic';
    const saved = window.localStorage.getItem(UI_MODE_STORAGE_KEY);
    if (
      saved === 'studio' ||
      saved === 'ps5' ||
      saved === 'aura' ||
      saved === 'lumia' ||
      saved === 'nokia2700' ||
      saved === 'classic'
    ) {
      return saved;
    }
    return 'classic';
  });
  const [auraScreen, setAuraScreen] = useState<AuraScreen>('home');
  const [lumiaScreen, setLumiaScreen] = useState<LumiaScreen>('home');
  const [nokiaScreen, setNokiaScreen] = useState<NokiaScreen>('home');
  const [ps5Screen, setPs5Screen] = useState<PS5Screen>('hub');
  const [ps5Subject, setPs5Subject] = useState<StudioSubject | null>(null);
  const [studioFolderBySubject, setStudioFolderBySubject] = useState<
    Record<StudioSubject, StudioFolderPath>
  >({
    english: { part: null, topic: null },
    bangla: { part: null, topic: null },
    math: { part: null, topic: null },
    mental: { part: null, topic: null },
  });
  const [studioActiveViewer, setStudioActiveViewer] =
    useState<StudioActiveViewer>(null);

  const [isDarkActive, setIsDarkActive] = useState(false);
  const [swipeState, setSwipeState] = useState<{
    edge: 'left' | 'right';
    progress: number;
  } | null>(null);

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

  const syncStats = useCallback(() => {
    setStatsByQuiz(computeAllStats());
    scheduleCloudSync();
  }, []);

  useEffect(() => {
    initCloudSync();
    return subscribeCloudRestore(() => {
      setStatsByQuiz(computeAllStats());
      if (typeof window !== 'undefined') {
        const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'system') {
          setThemeMode(savedTheme);
        }
        const savedUi = window.localStorage.getItem(UI_MODE_STORAGE_KEY);
        if (
          savedUi === 'studio' ||
          savedUi === 'ps5' ||
          savedUi === 'aura' ||
          savedUi === 'lumia' ||
          savedUi === 'nokia2700' ||
          savedUi === 'classic'
        ) {
          setUiMode(savedUi);
        }
      }
    });
  }, []);

  const openTab = useCallback(
    (nextTab: AppTab) => {
      tryAutoFullscreen();
      if (nextTab === activeTab) {
        if (nextTab === 'english') {
          setEnglishSubView('overview');
          setEnglishTopic(null);
          setEnglishPart(null);
        } else if (nextTab === 'bangla') {
          setBanglaSubView('overview');
          setBanglaTopic(null);
          setBanglaPart(null);
        } else if (nextTab === 'math') {
          setMathSubView('overview');
          setMathTopic(null);
          setMathPart(null);
        } else if (nextTab === 'mental') {
          setMentalSubView('overview');
          setMentalChapter(null);
        } else if (nextTab === 'exam') {
          setSelectedModelTestNumber(null);
        } else if (nextTab === 'p2a') {
          setP2aSubjectId(null);
        }
        return;
      }
      if (nextTab !== 'english') {
        window.history.pushState({ tab: nextTab }, '');
      }
      setActiveTab(nextTab);
    },
    [activeTab]
  );

  const handleEnglishPart = useCallback(
    (next: EnglishPart) => {
      if (next !== null && englishPart === null) {
        window.history.pushState({ englishPart: next }, '');
      }
      setEnglishPart(next);
    },
    [englishPart]
  );

  const handleEnglishTopic = useCallback(
    (next: EnglishTopicId) => {
      if (next !== null && englishTopic === null) {
        window.history.pushState({ englishTopic: next }, '');
      }
      setEnglishTopic(next);
    },
    [englishTopic]
  );

  const openEnglishSubView = useCallback(
    (next: EnglishSubView) => {
      if (next !== 'overview') {
        tryAutoFullscreen();
        if (englishSubView === 'overview') {
          window.history.pushState({ englishSub: next }, '');
        }
      }
      setEnglishSubView(next);
    },
    [englishSubView]
  );

  const handleBanglaPart = useCallback(
    (next: BanglaPart) => {
      if (next !== null && banglaPart === null) {
        window.history.pushState({ banglaPart: next }, '');
      }
      setBanglaPart(next);
    },
    [banglaPart]
  );

  const handleBanglaTopic = useCallback(
    (next: BanglaTopicId) => {
      if (next !== null && banglaTopic === null) {
        window.history.pushState({ banglaTopic: next }, '');
      }
      setBanglaTopic(next);
    },
    [banglaTopic]
  );

  const openBanglaSubView = useCallback(
    (next: BanglaSubView) => {
      if (next !== 'overview') {
        tryAutoFullscreen();
        if (banglaSubView === 'overview') {
          window.history.pushState({ banglaSub: next }, '');
        }
      }
      setBanglaSubView(next);
    },
    [banglaSubView]
  );

  const handleMathPart = useCallback(
    (next: MathPart) => {
      if (next !== null && mathPart === null) {
        window.history.pushState({ mathPart: next }, '');
      }
      setMathPart(next);
    },
    [mathPart]
  );

  const handleMathTopic = useCallback(
    (next: MathTopicId) => {
      if (next !== null && mathTopic === null) {
        window.history.pushState({ mathTopic: next }, '');
      }
      setMathTopic(next);
    },
    [mathTopic]
  );

  const openMathSubView = useCallback(
    (next: MathSubView) => {
      if (next !== 'overview') {
        tryAutoFullscreen();
        if (mathSubView === 'overview') {
          window.history.pushState({ mathSub: next }, '');
        }
      }
      setMathSubView(next);
    },
    [mathSubView]
  );

  const handleMentalChapter = useCallback(
    (next: MentalChapterId) => {
      if (next !== null && mentalChapter === null) {
        window.history.pushState({ mentalChapter: next }, '');
      }
      setMentalChapter(next);
    },
    [mentalChapter]
  );

  const openMentalSubView = useCallback(
    (next: MentalSubView) => {
      if (next !== 'overview') {
        tryAutoFullscreen();
        if (mentalSubView === 'overview') {
          window.history.pushState({ mentalSub: next }, '');
        }
      }
      setMentalSubView(next);
    },
    [mentalSubView]
  );

  const openP2ASubject = useCallback(
    (nextId: string | null) => {
      if (nextId !== null) {
        tryAutoFullscreen();
        if (p2aSubjectId === null) {
          window.history.pushState({ p2aSubject: nextId }, '');
        }
      }
      setP2aSubjectId(nextId);
    },
    [p2aSubjectId]
  );

  const openModelTestNumber = useCallback(
    (nextNumber: number | null) => {
      if (nextNumber !== null) {
        tryAutoFullscreen();
        if (selectedModelTestNumber === null) {
          window.history.pushState({ modelTest: nextNumber }, '');
        }
      }
      setSelectedModelTestNumber(nextNumber);
    },
    [selectedModelTestNumber]
  );

  useEffect(() => {
    const onFirstTap = () => {
      tryAutoFullscreen();
    };
    window.addEventListener('pointerup', onFirstTap, { once: true, capture: true });
    return () => window.removeEventListener('pointerup', onFirstTap, { capture: true });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      syncStats();
      if (uiMode === 'aura') {
        if (studioActiveViewer !== null) {
          setStudioActiveViewer(null);
        } else if (auraScreen === 'exam' && selectedModelTestNumber !== null) {
          setSelectedModelTestNumber(null);
        } else if (auraScreen === 'p2a' && p2aSubjectId !== null) {
          setP2aSubjectId(null);
        } else if (
          auraScreen === 'english' ||
          auraScreen === 'bangla' ||
          auraScreen === 'math' ||
          auraScreen === 'mental'
        ) {
          const cur = studioFolderBySubject[auraScreen];
          if (auraScreen === 'mental') {
            if (cur.part !== null || cur.topic !== null) {
              setStudioFolderBySubject((prev) => ({
                ...prev,
                mental: { part: null, topic: null },
              }));
            } else {
              setAuraScreen('home');
            }
          } else if (cur.topic !== null) {
            setStudioFolderBySubject((prev) => ({
              ...prev,
              [auraScreen]: { part: cur.part, topic: null },
            }));
          } else if (cur.part !== null) {
            setStudioFolderBySubject((prev) => ({
              ...prev,
              [auraScreen]: { part: null, topic: null },
            }));
          } else {
            setAuraScreen('home');
          }
        } else if (auraScreen !== 'home') {
          setAuraScreen('home');
        }
        return;
      }
      if (uiMode === 'lumia') {
        if (studioActiveViewer !== null) {
          setStudioActiveViewer(null);
        } else if (lumiaScreen === 'exam' && selectedModelTestNumber !== null) {
          setSelectedModelTestNumber(null);
        } else if (lumiaScreen === 'p2a' && p2aSubjectId !== null) {
          setP2aSubjectId(null);
        } else if (
          lumiaScreen === 'english' ||
          lumiaScreen === 'bangla' ||
          lumiaScreen === 'math' ||
          lumiaScreen === 'mental'
        ) {
          const cur = studioFolderBySubject[lumiaScreen];
          if (lumiaScreen === 'mental') {
            if (cur.part !== null || cur.topic !== null) {
              setStudioFolderBySubject((prev) => ({
                ...prev,
                mental: { part: null, topic: null },
              }));
            } else {
              setLumiaScreen('home');
            }
          } else if (cur.topic !== null) {
            setStudioFolderBySubject((prev) => ({
              ...prev,
              [lumiaScreen]: { part: cur.part, topic: null },
            }));
          } else if (cur.part !== null) {
            setStudioFolderBySubject((prev) => ({
              ...prev,
              [lumiaScreen]: { part: null, topic: null },
            }));
          } else {
            setLumiaScreen('home');
          }
        } else if (lumiaScreen !== 'home') {
          setLumiaScreen('home');
        }
        return;
      }
      if (uiMode === 'nokia2700') {
        if (studioActiveViewer !== null) {
          setStudioActiveViewer(null);
        } else if (nokiaScreen === 'exam' && selectedModelTestNumber !== null) {
          setSelectedModelTestNumber(null);
        } else if (nokiaScreen === 'p2a' && p2aSubjectId !== null) {
          setP2aSubjectId(null);
        } else if (
          nokiaScreen === 'english' ||
          nokiaScreen === 'bangla' ||
          nokiaScreen === 'math' ||
          nokiaScreen === 'mental'
        ) {
          const cur = studioFolderBySubject[nokiaScreen];
          if (nokiaScreen === 'mental') {
            if (cur.part !== null || cur.topic !== null) {
              setStudioFolderBySubject((prev) => ({
                ...prev,
                mental: { part: null, topic: null },
              }));
            } else {
              setNokiaScreen('menu');
            }
          } else if (cur.topic !== null) {
            setStudioFolderBySubject((prev) => ({
              ...prev,
              [nokiaScreen]: { part: cur.part, topic: null },
            }));
          } else if (cur.part !== null) {
            setStudioFolderBySubject((prev) => ({
              ...prev,
              [nokiaScreen]: { part: null, topic: null },
            }));
          } else {
            setNokiaScreen('menu');
          }
        } else if (nokiaScreen === 'menu') {
          setNokiaScreen('home');
        } else if (nokiaScreen !== 'home') {
          setNokiaScreen('menu');
        }
        return;
      }
      if (uiMode === 'ps5') {
        if (studioActiveViewer !== null) {
          setStudioActiveViewer(null);
        } else if (ps5Screen === 'exam' && selectedModelTestNumber !== null) {
          setSelectedModelTestNumber(null);
        } else if (ps5Screen === 'p2a' && p2aSubjectId !== null) {
          setP2aSubjectId(null);
        } else if (ps5Screen !== 'hub') {
          setPs5Screen('hub');
        } else if (ps5Subject !== null) {
          setPs5Subject(null);
        }
        return;
      }
      if (uiMode === 'studio') {
        if (studioActiveViewer !== null) {
          setStudioActiveViewer(null);
        } else if (activeTab === 'exam' && selectedModelTestNumber !== null) {
          setSelectedModelTestNumber(null);
        } else if (activeTab === 'p2a' && p2aSubjectId !== null) {
          setP2aSubjectId(null);
        } else if (
          activeTab === 'english' ||
          activeTab === 'bangla' ||
          activeTab === 'math' ||
          activeTab === 'mental'
        ) {
          const cur = studioFolderBySubject[activeTab];
          if (activeTab === 'mental') {
            if (cur.part !== null || cur.topic !== null) {
              setStudioFolderBySubject((prev) => ({
                ...prev,
                mental: { part: null, topic: null },
              }));
            } else {
              setActiveTab('english');
            }
          } else if (cur.topic !== null) {
            setStudioFolderBySubject((prev) => ({
              ...prev,
              [activeTab]: { part: cur.part, topic: null },
            }));
          } else if (cur.part !== null) {
            setStudioFolderBySubject((prev) => ({
              ...prev,
              [activeTab]: { part: null, topic: null },
            }));
          } else if (activeTab !== 'english') {
            setActiveTab('english');
          }
        } else {
          setActiveTab('english');
        }
        return;
      }
      if (activeTab === 'english') {
        if (englishSubView !== 'overview') {
          setEnglishSubView('overview');
        } else if (englishTopic !== null) {
          setEnglishTopic(null);
        } else if (englishPart !== null) {
          setEnglishPart(null);
        }
      } else if (activeTab === 'bangla') {
        if (banglaSubView !== 'overview') {
          setBanglaSubView('overview');
        } else if (banglaTopic !== null) {
          setBanglaTopic(null);
        } else if (banglaPart !== null) {
          setBanglaPart(null);
        } else {
          setActiveTab('english');
        }
      } else if (activeTab === 'math') {
        if (mathSubView !== 'overview') {
          setMathSubView('overview');
        } else if (mathTopic !== null) {
          setMathTopic(null);
        } else if (mathPart !== null) {
          setMathPart(null);
        } else {
          setActiveTab('english');
        }
      } else if (activeTab === 'mental') {
        if (mentalSubView !== 'overview') {
          setMentalSubView('overview');
        } else if (mentalChapter !== null) {
          setMentalChapter(null);
        } else {
          setActiveTab('english');
        }
      } else if (activeTab === 'exam') {
        if (selectedModelTestNumber !== null) {
          setSelectedModelTestNumber(null);
        } else {
          setActiveTab('english');
        }
      } else if (activeTab === 'p2a') {
        if (p2aSubjectId !== null) {
          setP2aSubjectId(null);
        } else {
          setActiveTab('english');
        }
      } else {
        setActiveTab('english');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [
    activeTab,
    auraScreen,
    lumiaScreen,
    nokiaScreen,
    banglaPart,
    banglaSubView,
    banglaTopic,
    englishPart,
    englishSubView,
    englishTopic,
    mathPart,
    mathSubView,
    mathTopic,
    mentalChapter,
    mentalSubView,
    p2aSubjectId,
    ps5Screen,
    ps5Subject,
    selectedModelTestNumber,
    studioActiveViewer,
    studioFolderBySubject,
    syncStats,
    uiMode,
  ]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () => {
      const useDark = themeMode === 'dark' || (themeMode === 'system' && media.matches);
      document.documentElement.classList.toggle('dark', useDark);
      setIsDarkActive(useDark);
    };

    applyTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [themeMode]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(UI_MODE_STORAGE_KEY, uiMode);
    document.documentElement.setAttribute('data-ui', uiMode);
  }, [uiMode]);

  useEffect(() => {
    const onFocus = () => syncStats();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') syncStats();
    };
    const onStorage = () => syncStats();

    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('storage', onStorage);

    const interval = window.setInterval(syncStats, 2500);

    return () => {
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('storage', onStorage);
      window.clearInterval(interval);
    };
  }, [syncStats]);

  const totalQuestions = ALL_QUIZ_MODULES.reduce(
    (acc, m) => acc + m.totalQuestions,
    0
  );
  const totalAnswered = ALL_QUIZ_MODULES.reduce(
    (acc, m) => acc + statsByQuiz[m.id].answered,
    0
  );

  const isInsideFullPage =
    uiMode === 'studio'
      ? studioActiveViewer !== null ||
        (activeTab === 'p2a' && p2aSubjectId !== null) ||
        (activeTab === 'exam' && selectedModelTestNumber !== null)
      : uiMode === 'aura'
        ? studioActiveViewer !== null ||
          (auraScreen === 'p2a' && p2aSubjectId !== null) ||
          (auraScreen === 'exam' && selectedModelTestNumber !== null)
        : uiMode === 'lumia'
          ? studioActiveViewer !== null ||
            (lumiaScreen === 'p2a' && p2aSubjectId !== null) ||
            (lumiaScreen === 'exam' && selectedModelTestNumber !== null)
          : uiMode === 'nokia2700'
            ? studioActiveViewer !== null ||
              (nokiaScreen === 'p2a' && p2aSubjectId !== null) ||
              (nokiaScreen === 'exam' && selectedModelTestNumber !== null)
            : uiMode === 'ps5'
            ? studioActiveViewer !== null ||
              (ps5Screen === 'p2a' && p2aSubjectId !== null) ||
              (ps5Screen === 'exam' && selectedModelTestNumber !== null)
            : (activeTab === 'english' && englishSubView !== 'overview') ||
              (activeTab === 'bangla' && banglaSubView !== 'overview') ||
              (activeTab === 'math' && mathSubView !== 'overview') ||
              (activeTab === 'mental' && mentalSubView !== 'overview') ||
              (activeTab === 'exam' && selectedModelTestNumber !== null) ||
              (activeTab === 'p2a' && p2aSubjectId !== null);
  const isInsideFolder =
    uiMode === 'classic' &&
    ((activeTab === 'english' && (englishTopic !== null || englishPart !== null)) ||
      (activeTab === 'bangla' && (banglaTopic !== null || banglaPart !== null)) ||
      (activeTab === 'math' && (mathTopic !== null || mathPart !== null)) ||
      (activeTab === 'mental' && mentalChapter !== null));
  const canSwipeBackOuter = !isInsideFullPage && (isInsideFolder || activeTab !== 'english');

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!canSwipeBackOuter || e.touches.length !== 1) {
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
      syncStats();
      if (activeTab === 'english') {
        if (englishTopic !== null) setEnglishTopic(null);
        else if (englishPart !== null) setEnglishPart(null);
      } else if (activeTab === 'bangla') {
        if (banglaTopic !== null) setBanglaTopic(null);
        else if (banglaPart !== null) setBanglaPart(null);
        else setActiveTab('english');
      } else if (activeTab === 'math') {
        if (mathTopic !== null) setMathTopic(null);
        else if (mathPart !== null) setMathPart(null);
        else setActiveTab('english');
      } else if (activeTab === 'mental') {
        if (mentalChapter !== null) setMentalChapter(null);
        else setActiveTab('english');
      } else {
        setActiveTab('english');
      }
    }
    g.active = false;
    g.progress = 0;
    setSwipeState(null);
  };

  const navTabs = [
    { id: 'english', label: 'English', mobileLabel: 'Eng', icon: BookOpen },
    { id: 'bangla', label: 'Bangla', mobileLabel: 'Ban', icon: Languages },
    { id: 'math', label: 'Math', mobileLabel: 'Math', icon: Calculator },
    { id: 'mental', label: 'Mental Ability', mobileLabel: 'IQ', icon: Brain },
    { id: 'exam', label: 'Model Test', mobileLabel: 'Exam', icon: ClipboardCheck },
    { id: 'p2a', label: 'P2A', mobileLabel: 'P2A', icon: ListOrdered },
    { id: 'progress', label: 'Progress', mobileLabel: 'Stats', icon: BarChart3 },
    { id: 'developer', label: 'Developer', mobileLabel: 'Dev', icon: User },
  ] as const;

  const subjectForQuiz = (id: QuizId): StudioSubject =>
    id === 'sandhi'
      ? 'bangla'
      : id === 'math-exponent' || id === 'bank-math-exponent' || id === 'math-logarithm'
        ? 'math'
        : id === 'mental-coding' || id === 'mental-blood'
          ? 'mental'
          : 'english';

  const openStudioViewer = useCallback(
    (next: StudioActiveViewer) => {
      if (next !== null) {
        tryAutoFullscreen();
        if (studioActiveViewer === null) {
          window.history.pushState({ studioViewer: next.kind }, '');
        }
      }
      setStudioActiveViewer(next);
    },
    [studioActiveViewer]
  );

  const openAuraScreen = useCallback(
    (next: AuraScreen) => {
      tryAutoFullscreen();
      setStudioActiveViewer(null);
      if (next !== auraScreen && next !== 'home') {
        window.history.pushState({ auraScreen: next }, '');
      }
      setAuraScreen(next);
    },
    [auraScreen]
  );

  const openLumiaScreen = useCallback(
    (next: LumiaScreen) => {
      tryAutoFullscreen();
      setStudioActiveViewer(null);
      if (next !== lumiaScreen && next !== 'home') {
        window.history.pushState({ lumiaScreen: next }, '');
      }
      setLumiaScreen(next);
    },
    [lumiaScreen]
  );

  const openNokiaScreen = useCallback(
    (next: NokiaScreen) => {
      tryAutoFullscreen();
      setStudioActiveViewer(null);
      if (next !== nokiaScreen && next !== 'home') {
        window.history.pushState({ nokiaScreen: next }, '');
      }
      setNokiaScreen(next);
    },
    [nokiaScreen]
  );

  const openPs5Screen = useCallback(
    (next: PS5Screen) => {
      tryAutoFullscreen();
      setStudioActiveViewer(null);
      if (next === ps5Screen) {
        if (next === 'p2a') {
          setP2aSubjectId(null);
        }
        return;
      }
      if (next !== 'hub') {
        window.history.pushState({ ps5Screen: next }, '');
      }
      setPs5Screen(next);
    },
    [ps5Screen]
  );

  const folderPathForQuiz = (id: QuizId): { subject: StudioSubject; path: StudioFolderPath } => {
    if (id === 'sandhi') return { subject: 'bangla', path: { part: 'bekoron', topic: 'sandhi' } };
    if (id === 'math-exponent') {
      return { subject: 'math', path: { part: 'math', topic: 'math-exponent' } };
    }
    if (id === 'bank-math-exponent') {
      return { subject: 'math', path: { part: 'bank-math', topic: 'bank-math-exponent' } };
    }
    if (id === 'math-logarithm') {
      return { subject: 'math', path: { part: 'math', topic: 'math-logarithm' } };
    }
    if (id === 'mental-coding' || id === 'mental-blood') {
      return { subject: 'mental', path: { part: id, topic: id } };
    }
    return { subject: 'english', path: { part: 'grammar', topic: id } };
  };

  const handleStudioFolderChange = useCallback(
    (sub: StudioSubject, next: StudioFolderPath) => {
      const prevPath = studioFolderBySubject[sub];
      if (
        (next.part !== null && prevPath.part === null) ||
        (next.topic !== null && prevPath.topic === null)
      ) {
        window.history.pushState({ studioFolder: sub, ...next }, '');
      }
      setStudioFolderBySubject((prev) => ({ ...prev, [sub]: next }));
    },
    [studioFolderBySubject]
  );

  const openPs5Subject = useCallback(
    (next: StudioSubject | null) => {
      tryAutoFullscreen();
      if (next !== null && ps5Subject === null) {
        window.history.pushState({ ps5Subject: next }, '');
      }
      setPs5Subject(next);
    },
    [ps5Subject]
  );

  const handleUiModeSwitch = useCallback((nextMode: UiMode) => {
    setStudioActiveViewer(null);
    setP2aSubjectId(null);
    setSelectedModelTestNumber(null);
    setAuraScreen('home');
    setLumiaScreen('home');
    setNokiaScreen('home');
    setPs5Screen('hub');
    setPs5Subject(null);
    setUiMode(nextMode);
  }, []);

  const handleStudioQuickJump = useCallback(
    (target: StudioActionTarget) => {
      syncStats();
      tryAutoFullscreen();
      if (target.kind === 'model-exam') {
        setStudioActiveViewer(null);
        setSelectedModelTestNumber(null);
        setActiveTab('exam');
        setAuraScreen('exam');
        setLumiaScreen('exam');
        setNokiaScreen('exam');
        setPs5Screen('exam');
        return;
      }
      if (target.kind === 'p2a-subject') {
        setStudioActiveViewer(null);
        setActiveTab('p2a');
        setAuraScreen('p2a');
        setLumiaScreen('p2a');
        setNokiaScreen('p2a');
        setPs5Screen('p2a');
        openP2ASubject(target.subjectId);
        return;
      }
      if (target.kind === 'book-2012') {
        setActiveTab('bangla');
        setAuraScreen('bangla');
        setLumiaScreen('bangla');
        setNokiaScreen('bangla');
        setPs5Subject('bangla');
        setStudioFolderBySubject((prev) => ({
          ...prev,
          bangla: { part: 'bekoron', topic: 'sandhi' },
        }));
        openStudioViewer({ kind: 'book-2012' });
        return;
      }
      const { subject: sub, path } = folderPathForQuiz(target.quizId);
      setActiveTab(sub);
      setAuraScreen(sub);
      setLumiaScreen(sub);
      setNokiaScreen(sub);
      setPs5Subject(sub);
      setStudioFolderBySubject((prev) => ({ ...prev, [sub]: path }));
      if (target.kind === 'lecture') {
        openStudioViewer({ kind: 'lecture', quizId: target.quizId });
      } else if (target.kind === 'quiz-study') {
        openStudioViewer({ kind: 'study', quizId: target.quizId });
      } else if (target.kind === 'quiz-core') {
        openStudioViewer({ kind: 'core', quizId: target.quizId });
      } else {
        openStudioViewer({ kind: 'quiz', quizId: target.quizId });
      }
    },
    [openP2ASubject, openStudioViewer, syncStats]
  );

  const handleProgressJumpToQuiz = useCallback(
    (id: QuizId) => {
      syncStats();
      if (uiMode === 'nokia2700') {
        const { subject: sub, path } = folderPathForQuiz(id);
        setNokiaScreen(sub);
        setStudioFolderBySubject((prev) => ({ ...prev, [sub]: path }));
        openStudioViewer({ kind: 'quiz', quizId: id });
        return;
      }
      if (uiMode === 'lumia') {
        const { subject: sub, path } = folderPathForQuiz(id);
        setLumiaScreen(sub);
        setStudioFolderBySubject((prev) => ({ ...prev, [sub]: path }));
        openStudioViewer({ kind: 'quiz', quizId: id });
        return;
      }
      if (uiMode === 'aura') {
        const { subject: sub, path } = folderPathForQuiz(id);
        setAuraScreen(sub);
        setStudioFolderBySubject((prev) => ({ ...prev, [sub]: path }));
        openStudioViewer({ kind: 'quiz', quizId: id });
        return;
      }
      if (uiMode === 'ps5') {
        const { subject: sub } = folderPathForQuiz(id);
        setPs5Screen('hub');
        setPs5Subject(sub);
        openStudioViewer({ kind: 'quiz', quizId: id });
        return;
      }
      if (uiMode === 'studio') {
        const { subject: sub, path } = folderPathForQuiz(id);
        setActiveTab(sub);
        setStudioFolderBySubject((prev) => ({ ...prev, [sub]: path }));
        openStudioViewer({ kind: 'quiz', quizId: id });
        return;
      }
      if (id === 'sandhi') {
        setActiveTab('bangla');
        setBanglaPart('bekoron');
        setBanglaTopic('sandhi');
        openBanglaSubView('sandhi-quiz');
      } else if (id === 'math-exponent') {
        setActiveTab('math');
        setMathPart('math');
        setMathTopic('math-exponent');
        openMathSubView('math-quiz');
      } else if (id === 'bank-math-exponent') {
        setActiveTab('math');
        setMathPart('bank-math');
        setMathTopic('bank-math-exponent');
        openMathSubView('bank-quiz');
      } else if (id === 'math-logarithm') {
        setActiveTab('math');
        setMathPart('math');
        setMathTopic('math-logarithm');
        openMathSubView('log-quiz');
      } else if (id === 'mental-coding') {
        setActiveTab('mental');
        setMentalChapter('coding');
        openMentalSubView('coding-quiz');
      } else if (id === 'mental-blood') {
        setActiveTab('mental');
        setMentalChapter('blood-relation');
        openMentalSubView('blood-quiz');
      } else if (id === 'gerund-participle') {
        setActiveTab('english');
        setEnglishPart('grammar');
        setEnglishTopic('gerund-participle');
        openEnglishSubView('gerund-quiz');
      } else if (id === 'noun-determiner-article-number') {
        setActiveTab('english');
        setEnglishPart('grammar');
        setEnglishTopic('noun-determiner-article-number');
        openEnglishSubView('noun-quiz');
      } else {
        setActiveTab('english');
        setEnglishPart('grammar');
        setEnglishTopic(id === 'preposition' ? 'preposition' : 'sentence');
        openEnglishSubView(id);
      }
    },
    [
      openBanglaSubView,
      openEnglishSubView,
      openMathSubView,
      openMentalSubView,
      openStudioViewer,
      syncStats,
      uiMode,
    ]
  );

  if (uiMode === 'nokia2700') {
    return (
      <>
        <Nokia2700Workspace
          activeScreen={nokiaScreen}
          onChangeScreen={openNokiaScreen}
          folderBySubject={studioFolderBySubject}
          onChangeFolder={handleStudioFolderChange}
          activeViewer={studioActiveViewer}
          onOpenViewer={openStudioViewer}
          p2aSubjectId={p2aSubjectId}
          onSelectP2ASubject={openP2ASubject}
          selectedModelTestNumber={selectedModelTestNumber}
          onSelectModelTestNumber={openModelTestNumber}
          statsByQuiz={statsByQuiz}
          onSyncStats={syncStats}
          onJumpToQuiz={handleProgressJumpToQuiz}
          onQuickJump={handleStudioQuickJump}
          themeMode={themeMode}
          onChangeTheme={setThemeMode}
          uiMode={uiMode}
          onChangeUiMode={handleUiModeSwitch}
          isDarkActive={isDarkActive}
          totalAnswered={totalAnswered}
          totalQuestions={totalQuestions}
        />
        <OfflineIndicator />
      </>
    );
  }

  if (uiMode === 'lumia') {
    return (
      <>
        <LumiaWorkspace
          activeScreen={lumiaScreen}
          onChangeScreen={openLumiaScreen}
          folderBySubject={studioFolderBySubject}
          onChangeFolder={handleStudioFolderChange}
          activeViewer={studioActiveViewer}
          onOpenViewer={openStudioViewer}
          p2aSubjectId={p2aSubjectId}
          onSelectP2ASubject={openP2ASubject}
          selectedModelTestNumber={selectedModelTestNumber}
          onSelectModelTestNumber={openModelTestNumber}
          statsByQuiz={statsByQuiz}
          onSyncStats={syncStats}
          onJumpToQuiz={handleProgressJumpToQuiz}
          onQuickJump={handleStudioQuickJump}
          themeMode={themeMode}
          onChangeTheme={setThemeMode}
          uiMode={uiMode}
          onChangeUiMode={handleUiModeSwitch}
          isDarkActive={isDarkActive}
          totalAnswered={totalAnswered}
          totalQuestions={totalQuestions}
        />
        <OfflineIndicator />
      </>
    );
  }

  if (uiMode === 'aura') {
    return (
      <>
        <AuraWorkspace
          activeScreen={auraScreen}
          onChangeScreen={openAuraScreen}
          folderBySubject={studioFolderBySubject}
          onChangeFolder={handleStudioFolderChange}
          activeViewer={studioActiveViewer}
          onOpenViewer={openStudioViewer}
          p2aSubjectId={p2aSubjectId}
          onSelectP2ASubject={openP2ASubject}
          selectedModelTestNumber={selectedModelTestNumber}
          onSelectModelTestNumber={openModelTestNumber}
          statsByQuiz={statsByQuiz}
          onSyncStats={syncStats}
          onJumpToQuiz={handleProgressJumpToQuiz}
          onQuickJump={handleStudioQuickJump}
          themeMode={themeMode}
          onChangeTheme={setThemeMode}
          uiMode={uiMode}
          onChangeUiMode={handleUiModeSwitch}
          isDarkActive={isDarkActive}
          totalAnswered={totalAnswered}
          totalQuestions={totalQuestions}
        />
        <OfflineIndicator />
      </>
    );
  }

  if (uiMode === 'ps5') {
    return (
      <>
        <PS5Workspace
          activeScreen={ps5Screen}
          onChangeScreen={openPs5Screen}
          selectedSubject={ps5Subject}
          onSelectSubject={openPs5Subject}
          activeViewer={studioActiveViewer}
          onOpenViewer={openStudioViewer}
          p2aSubjectId={p2aSubjectId}
          onSelectP2ASubject={openP2ASubject}
          selectedModelTestNumber={selectedModelTestNumber}
          onSelectModelTestNumber={openModelTestNumber}
          statsByQuiz={statsByQuiz}
          onSyncStats={syncStats}
          onJumpToQuiz={handleProgressJumpToQuiz}
          onQuickJump={handleStudioQuickJump}
          themeMode={themeMode}
          onChangeTheme={setThemeMode}
          uiMode={uiMode}
          onChangeUiMode={handleUiModeSwitch}
          isDarkActive={isDarkActive}
          totalAnswered={totalAnswered}
          totalQuestions={totalQuestions}
        />
        <OfflineIndicator />
      </>
    );
  }

  if (uiMode === 'studio') {
    const isSubjectTab =
      activeTab === 'english' ||
      activeTab === 'bangla' ||
      activeTab === 'math' ||
      activeTab === 'mental';

    return (
      <>
        <StudioShell
          activeTab={activeTab}
          onSelectTab={(tab) => {
            syncStats();
            setStudioActiveViewer(null);
            if (tab === 'exam' && activeTab === 'exam') {
              setSelectedModelTestNumber(null);
            } else if (tab === 'p2a' && activeTab === 'p2a') {
              setP2aSubjectId(null);
            } else if (
              tab === activeTab &&
              (tab === 'english' || tab === 'bangla' || tab === 'math' || tab === 'mental')
            ) {
              setStudioFolderBySubject((prev) => ({
                ...prev,
                [tab]: { part: null, topic: null },
              }));
            }
            openTab(tab);
          }}
          statsByQuiz={statsByQuiz}
          totalAnswered={totalAnswered}
          totalQuestions={totalQuestions}
          isDarkActive={isDarkActive}
          onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
          isInsideFullPage={isInsideFullPage}
          onQuickJump={handleStudioQuickJump}
        >
          {isSubjectTab ? (
            <StudioWorkspace
              subject={activeTab}
              folderPath={studioFolderBySubject[activeTab]}
              onChangeFolder={(next) => handleStudioFolderChange(activeTab, next)}
              activeViewer={studioActiveViewer}
              onOpenViewer={openStudioViewer}
              statsByQuiz={statsByQuiz}
              onSyncStats={syncStats}
              isDarkActive={isDarkActive}
              onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
            />
          ) : activeTab === 'exam' ? (
            <ModelTestSection
              selectedTestNumber={selectedModelTestNumber}
              onSelectTestNumber={openModelTestNumber}
              onSyncStats={syncStats}
              isDarkActive={isDarkActive}
              onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
            />
          ) : activeTab === 'p2a' ? (
            <P2ASuggestionSection
              selectedSubjectId={p2aSubjectId}
              onSelectSubject={openP2ASubject}
              isDarkActive={isDarkActive}
              onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
            />
          ) : activeTab === 'progress' ? (
            <ProgressView statsByQuiz={statsByQuiz} onJumpToQuiz={handleProgressJumpToQuiz} />
          ) : (
            <DeveloperView
              themeMode={themeMode}
              onChangeTheme={setThemeMode}
              uiMode={uiMode}
              onChangeUiMode={handleUiModeSwitch}
              totalAnswered={totalAnswered}
              totalQuestions={totalQuestions}
            />
          )}
        </StudioShell>
        <OfflineIndicator />
      </>
    );
  }

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      className="flex min-h-dvh w-full flex-col bg-[#f5f6fa] pt-safe px-safe text-slate-900 dark:bg-[#111318] dark:text-slate-100"
    >
      {/* QQ Top Navigation Bar (hidden inside full-page quiz/lecture) */}
      {!isInsideFullPage && (
        <header className="border-b border-slate-200/80 bg-white dark:border-[#262a34] dark:bg-[#1b1e24] md:sticky md:top-0 md:z-30">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
            {/* Zone 1: Brand wordmark */}
            <button
              type="button"
              onClick={() => {
                syncStats();
                setActiveTab('english');
                setEnglishPart(null);
                setEnglishTopic(null);
                setEnglishSubView('overview');
                setBanglaPart(null);
                setBanglaTopic(null);
                setBanglaSubView('overview');
                setMathPart(null);
                setMathTopic(null);
                setMathSubView('overview');
                setMentalChapter(null);
                setMentalSubView('overview');
                setSelectedModelTestNumber(null);
                setP2aSubjectId(null);
              }}
              className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
            >
              Study All in 1
            </button>

            {/* Zone 2: Clean single-line text links (3 Base Sections + Exam + Progress + Developer) */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
              {navTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    syncStats();
                    openTab(tab.id);
                  }}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? 'text-[#0099FF] underline decoration-[#0099FF] decoration-2 underline-offset-8 dark:text-[#38BDF8] dark:decoration-[#38BDF8]'
                      : 'hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            {/* Zone 3: Theme Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
                aria-label={isDarkActive ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#f5f6fa] px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-200/70 dark:bg-[#262a34] dark:text-slate-100 dark:hover:bg-[#313644] whitespace-nowrap shrink-0"
              >
                {isDarkActive ? (
                  <>
                    <Sun className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 shrink-0 text-[#0099FF]" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className={`flex flex-1 flex-col ${isInsideFullPage ? '' : 'pb-16 md:pb-0'}`}>
        {activeTab === 'english' ? (
          <EnglishSection
            part={englishPart}
            onChangePart={handleEnglishPart}
            topic={englishTopic}
            onChangeTopic={handleEnglishTopic}
            subView={englishSubView}
            onChangeSubView={openEnglishSubView}
            statsByQuiz={statsByQuiz}
            onSyncStats={syncStats}
            isDarkActive={isDarkActive}
            onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
          />
        ) : activeTab === 'bangla' ? (
          <BanglaSection
            part={banglaPart}
            onChangePart={handleBanglaPart}
            topic={banglaTopic}
            onChangeTopic={handleBanglaTopic}
            subView={banglaSubView}
            onChangeSubView={openBanglaSubView}
            statsByQuiz={statsByQuiz}
            onSyncStats={syncStats}
            isDarkActive={isDarkActive}
            onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
          />
        ) : activeTab === 'math' ? (
          <MathSection
            part={mathPart}
            onChangePart={handleMathPart}
            topic={mathTopic}
            onChangeTopic={handleMathTopic}
            subView={mathSubView}
            onChangeSubView={openMathSubView}
            statsByQuiz={statsByQuiz}
            onSyncStats={syncStats}
            isDarkActive={isDarkActive}
            onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
          />
        ) : activeTab === 'mental' ? (
          <MentalAbilitySection
            selectedChapter={mentalChapter}
            onSelectChapter={handleMentalChapter}
            subView={mentalSubView}
            onChangeSubView={openMentalSubView}
            statsByQuiz={statsByQuiz}
            onSyncStats={syncStats}
            isDarkActive={isDarkActive}
            onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
          />
        ) : activeTab === 'exam' ? (
          <ModelTestSection
            selectedTestNumber={selectedModelTestNumber}
            onSelectTestNumber={openModelTestNumber}
            onSyncStats={syncStats}
            isDarkActive={isDarkActive}
            onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
          />
        ) : activeTab === 'p2a' ? (
          <P2ASuggestionSection
            selectedSubjectId={p2aSubjectId}
            onSelectSubject={openP2ASubject}
            isDarkActive={isDarkActive}
            onToggleTheme={() => setThemeMode(isDarkActive ? 'light' : 'dark')}
          />
        ) : activeTab === 'progress' ? (
          <ProgressView
            statsByQuiz={statsByQuiz}
            onJumpToQuiz={handleProgressJumpToQuiz}
          />
        ) : (
          <DeveloperView
            themeMode={themeMode}
            onChangeTheme={setThemeMode}
            uiMode={uiMode}
            onChangeUiMode={handleUiModeSwitch}
            totalAnswered={totalAnswered}
            totalQuestions={totalQuestions}
          />
        )}
      </main>

      <OfflineIndicator />

      {/* Android Edge-Swipe Back Indicator for secondary tabs */}
      {swipeState && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed top-1/2 z-50 flex h-14 w-9 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition-colors ${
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

      {/* QQ Mobile Bottom Tab Bar (hidden inside full-page quiz/lecture) */}
      {!isInsideFullPage && (
        <nav
          aria-label="Mobile navigation"
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/80 bg-white/95 backdrop-blur-md pb-safe dark:border-[#262a34] dark:bg-[#1b1e24]/95 md:hidden"
        >
          <div className="grid h-16 grid-cols-8 items-center">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    syncStats();
                    openTab(tab.id);
                  }}
                  className={`flex min-h-[44px] flex-col items-center justify-center gap-1 px-0.5 text-[10px] font-medium tracking-tight transition-colors ${
                    active
                      ? 'text-[#0099FF] dark:text-[#38BDF8]'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-[19px] w-[19px] shrink-0" strokeWidth={active ? 2.25 : 1.75} />
                  <span className="truncate max-w-full">{tab.mobileLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
