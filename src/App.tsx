import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ClipboardList,
  Gamepad2,
  Globe2,
  GraduationCap,
  HelpCircle,
  Languages,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AppState, LessonProgress, ViewMode } from './types/academy';
import { LESSONS } from './data/lessons';
import { GAMES_CATALOG } from './data/games';
import { EXAM_PAPERS, GLOSSARY_ITEMS } from './data/exams';
import { UI_COPY, t } from './data/translations';
import {
  DEFAULT_APP_STATE,
  createEmptyLessonProgress,
  getLessonCompletionPct,
  loadAppState,
  saveAppState,
} from './utils/storage';
import { playSfx } from './utils/audio';
import { World3DView } from './components/World3DView';
import { LessonView } from './components/LessonView';
import { GamesCenterView } from './components/GamesCenterView';
import { FinalExamsView } from './components/FinalExamsView';
import { FinalReviewView } from './components/FinalReviewView';
import { GuideView } from './components/GuideView';
import { SmartTutorWidget } from './components/SmartTutorWidget';
import { WelcomeView } from './components/WelcomeView';

const staticPages = import.meta.env.MODE === 'github-pages';

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [showWelcome, setShowWelcome] = useState(true);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [quickGameId, setQuickGameId] = useState<number | null>(null);
  const [guideReturn, setGuideReturn] = useState<ViewMode>('world');
  const [quickLessonFilterId, setQuickLessonFilterId] = useState<number | null>(null);

  // Sync HTML lang/dir whenever language changes
  useEffect(() => {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  }, [state.lang]);

  // Persist to localStorage
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Cancel two-step reset if idle
  useEffect(() => {
    if (!confirmingReset) return;
    const timer = window.setTimeout(() => setConfirmingReset(false), 4000);
    return () => window.clearTimeout(timer);
  }, [confirmingReset]);

  const handleSfx = useCallback(
    (type: 'ok' | 'bad' | 'win' | 'click') => {
      playSfx(type, state.soundEnabled);
    },
    [state.soundEnabled]
  );

  const handleReward = useCallback((stars: number, xp: number) => {
    setState((prev) => ({
      ...prev,
      stars: prev.stars + stars,
      xp: prev.xp + xp,
    }));
  }, []);

  const handleMarkPart = useCallback((lessonId: number, part: keyof LessonProgress) => {
    setState((prev) => {
      const existing = prev.lessonProgress[lessonId] ?? createEmptyLessonProgress();
      if (existing[part]) return prev;
      return {
        ...prev,
        lessonProgress: {
          ...prev.lessonProgress,
          [lessonId]: {
            ...existing,
            [part]: true,
          },
        },
      };
    });
  }, []);

  const handleCompleteExam = useCallback((examId: string, score: number, total: number) => {
    const pct = Math.round((score / total) * 100);
    setState((prev) => {
      const prevBest = prev.examScores[examId];
      const isBetter = !prevBest || pct > prevBest.pct;
      return {
        ...prev,
        stars: prev.stars + (pct >= 80 ? 4 : pct >= 55 ? 2 : 1),
        xp: prev.xp + score * 12,
        examScores: isBetter
          ? {
              ...prev.examScores,
              [examId]: {
                score,
                total,
                pct,
                completedAt: new Date().toISOString(),
              },
            }
          : prev.examScores,
      };
    });
  }, []);

  const completedLessonsCount = useMemo(() => {
    return LESSONS.filter((lesson) => getLessonCompletionPct(state.lessonProgress[lesson.id]) >= 80).length;
  }, [state.lessonProgress]);

  const rankText = useMemo(() => {
    if (state.xp >= 500) return t(UI_COPY.ranks.cyber, state.lang);
    if (state.xp >= 280) return t(UI_COPY.ranks.cloud, state.lang);
    if (state.xp >= 120) return t(UI_COPY.ranks.networks, state.lang);
    return t(UI_COPY.ranks.explorer, state.lang);
  }, [state.xp, state.lang]);

  const setView = (view: ViewMode) => {
    handleSfx('click');
    setState((prev) => ({ ...prev, currentView: view }));
  };

  const openGuide = () => {
    handleSfx('click');
    setGuideReturn(state.currentView);
    setState((prev) => ({ ...prev, currentView: 'guide' }));
  };


  const openLesson = (lessonId: number) => {
    handleSfx('click');
    setState((prev) => ({
      ...prev,
      currentLessonId: lessonId,
      currentView: 'lessons',
    }));
  };

  const handlePlayLessonGame = (lessonId: number) => {
    handleSfx('click');
    setQuickGameId(23); // Multiple Choice Blitz filtered to this lesson
    setQuickLessonFilterId(lessonId);
    setState((prev) => ({ ...prev, currentView: 'games' }));
  };

  const toggleLanguage = () => {
    const nextLang = state.lang === 'ar' ? 'en' : 'ar';
    playSfx('click', state.soundEnabled);
    setState((prev) => ({ ...prev, lang: nextLang }));
  };

  const handleReset = () => {
    if (!confirmingReset) {
      setConfirmingReset(true);
      handleSfx('click');
      return;
    }
    setConfirmingReset(false);
    setState({ ...DEFAULT_APP_STATE, lang: state.lang });
    handleSfx('ok');
  };

  const lang = state.lang;

  return (
    <div className="min-h-screen flex flex-col bg-[#fef7ff] text-[#2e1a28]">
      {showWelcome && (
        <WelcomeView
          lang={lang}
          lessonsCount={LESSONS.length}
          examsCount={EXAM_PAPERS.length}
          gamesCount={GAMES_CATALOG.length}
          onToggleLang={toggleLanguage}
          onEnter={() => setShowWelcome(false)}
        />
      )}
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#fef7ff]/95 border-b-2 border-[#2e1a28]/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-3 space-y-2.5">
          {/* Row 1: Brand + HUD & Language Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setView('world')}
              className="flex items-center gap-3 text-start cursor-pointer group"
            >
              <img
                src={`${import.meta.env.BASE_URL}hr-logo.png`}
                alt="HR"
                width={44}
                height={44}
                className="w-11 h-11 shrink-0 object-contain group-hover:-translate-y-0.5 transition-transform"
              />
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-black text-[#2e1a28] leading-tight truncate">
                  {t(UI_COPY.brandTitle, lang)}
                </h1>
                <p className="text-[11px] font-bold text-[#6e527a] truncate hidden sm:block">
                  {t(UI_COPY.brandSub, lang)}
                </p>
              </div>
            </button>

            {/* Right Controls */}
            <div className="flex items-center flex-wrap gap-2">
              <div className="hidden md:flex items-center gap-3 px-3.5 py-1.5 rounded-xl bg-[#f8eef8] border border-[#2e1a28]/10 text-xs font-extrabold tabular-nums">
                <span className="flex items-center gap-1 text-[#b87400]">
                  <Star className="w-3.5 h-3.5 fill-[#e3a018] text-[#e3a018]" />
                  {state.stars} {t(UI_COPY.starsLabel, lang)}
                </span>
                <span className="text-[#2e1a28]/25">|</span>
                <span className="text-[#7c52aa]">
                  {completedLessonsCount}/12 {t(UI_COPY.lessonsLabel, lang)}
                </span>
                <span className="text-[#2e1a28]/25">|</span>
                <span className="text-[#0073a1]">{rankText}</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  const next = !state.soundEnabled;
                  playSfx('click', next);
                  setState((prev) => ({ ...prev, soundEnabled: next }));
                }}
                aria-label={t(state.soundEnabled ? UI_COPY.soundOn : UI_COPY.soundOff, lang)}
                className="w-9 h-9 rounded-xl bg-white border-2 border-[#2e1a28]/15 flex items-center justify-center text-[#2e1a28] hover:border-[#7c52aa] cursor-pointer"
              >
                {state.soundEnabled ? <Volume2 className="w-4 h-4 text-[#0096cc]" /> : <VolumeX className="w-4 h-4 text-[#8c6b80]" />}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className={`h-9 px-2.5 rounded-xl border-2 text-xs font-extrabold flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                  confirmingReset
                    ? 'bg-[#d92662] border-[#d92662] text-white'
                    : 'bg-white border-[#2e1a28]/15 text-[#5e4656] hover:border-[#d92662] hover:text-[#d92662]'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {t(confirmingReset ? UI_COPY.confirmReset : UI_COPY.reset, lang)}
                </span>
              </button>

              <button
                type="button"
                onClick={openGuide}
                aria-label={t(UI_COPY.guideButton, lang)}
                title={t(UI_COPY.guideButton, lang)}
                className="h-9 px-2.5 rounded-xl bg-[#0f8a5f] text-white border-2 border-[#0f8a5f] text-xs font-extrabold flex items-center gap-1 whitespace-nowrap cursor-pointer shadow-[0_3px_0_rgba(46,26,40,0.15)] hover:opacity-90"
              >
                <HelpCircle className="w-4 h-4" />
                <span>{t(UI_COPY.guideButton, lang)}</span>
              </button>

              <button
                type="button"
                onClick={toggleLanguage}
                className="h-9 px-3.5 rounded-xl bg-[#2e1a28] text-white font-extrabold text-xs flex items-center gap-1.5 whitespace-nowrap shadow-[0_3px_0_rgba(46,26,40,0.2)] hover:opacity-90 cursor-pointer"
              >
                <Languages className="w-4 h-4" />
                {t(UI_COPY.langToggle, lang)}
              </button>
            </div>
          </div>

          {/* Row 2: Primary Navigation Tabs */}
          <nav className="flex flex-wrap items-center gap-2 pb-0.5">
            {([
              { id: 'world' as ViewMode, label: UI_COPY.navWorld, icon: Globe2, accent: 'bg-[#0096cc]' },
              { id: 'lessons' as ViewMode, label: UI_COPY.navLessons, icon: BookOpen, accent: 'bg-[#7c52aa]' },
              { id: 'games' as ViewMode, label: UI_COPY.navGames, icon: Gamepad2, accent: 'bg-[#c2207f]' },
              { id: 'exams' as ViewMode, label: UI_COPY.navExams, icon: GraduationCap, accent: 'bg-[#e3a018]' },
              { id: 'review' as ViewMode, label: UI_COPY.navReview, icon: ClipboardList, accent: 'bg-[#0f8a5f]' },
            ]).map((item) => {
              const Icon = item.icon;
              const active = state.currentView === item.id;
              const isExams = item.id === 'exams';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  className={`shrink-0 h-10 px-4 rounded-xl font-extrabold text-xs sm:text-sm whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer ${
                    active
                      ? isExams
                        ? 'bg-[#e3a018] text-[#2e1a28] shadow-[0_3px_0_rgba(46,26,40,0.2)]'
                        : `${item.accent} text-white shadow-[0_3px_0_rgba(46,26,40,0.2)]`
                      : isExams
                        ? 'bg-[#fff6d6] text-[#6b4700] border-2 border-[#e3a018]/60 hover:border-[#c2207f]'
                        : 'bg-white text-[#2e1a28] border-2 border-[#2e1a28]/10 hover:border-[#c2207f]/40'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{t(item.label, lang)}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 py-5">
        {state.currentView === 'world' && (
          <World3DView
            lang={lang}
            lessons={LESSONS}
            lessonProgress={state.lessonProgress}
            onOpenLesson={openLesson}
            onOpenGames={() => setView('games')}
            onOpenExams={() => setView('exams')}
            onReward={handleReward}
            onSfx={handleSfx}
          />
        )}

        {state.currentView === 'lessons' && (
          <LessonView
            lang={lang}
            lessons={LESSONS}
            currentLessonId={state.currentLessonId}
            lessonProgress={state.lessonProgress}
            onSelectLesson={(id) => setState((prev) => ({ ...prev, currentLessonId: id }))}
            onMarkPart={handleMarkPart}
            onReward={handleReward}
            onPlayLessonGame={handlePlayLessonGame}
            onSfx={handleSfx}
          />
        )}

        {state.currentView === 'games' && (
          <GamesCenterView
            lang={lang}
            lessons={LESSONS}
            initialGameId={quickGameId}
            lessonFilterId={quickLessonFilterId}
            onClearInitialGame={() => {
              setQuickGameId(null);
              setQuickLessonFilterId(null);
            }}
            onReward={handleReward}
            onSfx={handleSfx}
          />
        )}

        {state.currentView === 'review' && (
          <FinalReviewView lang={lang} onSfx={handleSfx} />
        )}

        {state.currentView === 'guide' && (
          <GuideView lang={lang} onClose={() => setView(guideReturn)} />
        )}

        {state.currentView === 'exams' && (
          <FinalExamsView
            lang={lang}
            exams={EXAM_PAPERS}
            glossary={GLOSSARY_ITEMS}
            examScores={state.examScores}
            onCompleteExam={handleCompleteExam}
            onSfx={handleSfx}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-[#2e1a28]/10 bg-[#f8eef8]/60 py-4 px-4 sm:px-6 mt-8">
        <div className="max-w-[1400px] mx-auto text-center text-xs font-bold text-[#6e527a]">
          {t(UI_COPY.footer.note, lang)}
          {staticPages && <p className="mt-2 text-[#5e4656]">
            {lang === 'ar'
              ? 'المساعد الذكي بيتو غير متاح على هذه النسخة لأنه يحتاج إلى خادم منفصل.'
              : 'Bito, the AI tutor, is unavailable on this version because it needs a separate server.'}
          </p>}
          <p className="mt-2 text-[#3f2a44]">© Hala Radwan. All rights reserved.</p>
        </div>
      </footer>

      {/* Smart AI Tutor Assistant */}
      {!staticPages && <SmartTutorWidget
        lang={lang}
        currentLesson={
          state.currentView === 'lessons'
            ? (LESSONS.find((item) => item.id === state.currentLessonId) ?? null)
            : null
        }
        onSfx={handleSfx}
      />}
    </div>
  );
}
