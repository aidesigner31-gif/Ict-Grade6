import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Gamepad2,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Unlock,
  X,
  XCircle,
} from 'lucide-react';
import { GameCategory, GameDefinition, Language, Lesson } from '../types/academy';
import { GAMES_CATALOG } from '../data/games';
import { UI_COPY, t } from '../data/translations';

interface GamesCenterViewProps {
  lang: Language;
  lessons: Lesson[];
  initialGameId?: number | null;
  lessonFilterId?: number | null;
  onClearInitialGame: () => void;
  onReward: (stars: number, xp: number) => void;
  onSfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
}

type Difficulty = 'easy' | 'medium' | 'hard';

interface FlatQuestion {
  lessonId: number;
  unit: 1 | 2;
  type: 'mcq' | 'tf';
  q: { ar: string; en: string };
  opts: { ar: string; en: string }[];
  ans: number;
  exp: { ar: string; en: string };
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const MATCH_PAIRS = [
  { term: { ar: 'المودم', en: 'Modem' }, def: { ar: 'يحوّل إشارة ISP إلى رقمية', en: 'Converts ISP signal to digital' }, icon: '📡' },
  { term: { ar: 'HTML', en: 'HTML' }, def: { ar: 'لغة بناء صفحات الويب', en: 'Webpage markup language' }, icon: '🌐' },
  { term: { ar: 'OneDrive', en: 'OneDrive' }, def: { ar: 'التخزين السحابي في Microsoft 365', en: 'Cloud storage in Microsoft 365' }, icon: '☁️' },
  { term: { ar: 'الأمن السيبراني', en: 'Cybersecurity' }, def: { ar: 'حماية الأجهزة من المخاطر', en: 'Protecting devices from threats' }, icon: '🛡️' },
  { term: { ar: 'MFA', en: 'MFA' }, def: { ar: 'طريقتان لتأكيد الهوية', en: '2+ methods to verify identity' }, icon: '🔐' },
  { term: { ar: 'VR', en: 'VR' }, def: { ar: 'عالم افتراضي بنظارة خاصة', en: '3D world via special headset' }, icon: '🥽' },
];

const ONEDRIVE_STEPS = [
  { id: 0, text: { ar: 'افتح تطبيق OneDrive وسجل الدخول لحسابك', en: 'Open OneDrive and sign in to your account' } },
  { id: 1, text: { ar: 'اضغط على زر «تحميل / Upload» في الشريط العلوي', en: 'Click the “Upload” button in the top bar' } },
  { id: 2, text: { ar: 'اختر الملف المطلوب من جهازك ثم اضغط Open', en: 'Select the file from your device and click Open' } },
  { id: 3, text: { ar: 'حدد صلاحيات المشاركة (عرض/تعديل) وأرسل الرابط', en: 'Set sharing permissions (View/Edit) and share link' } },
];

const UNIT_ITEMS = [
  { text: { ar: 'الراوتر والمودم', en: 'Router & Modem' }, unit: 1 as const },
  { text: { ar: 'الواقع المعزز AR', en: 'Augmented Reality AR' }, unit: 1 as const },
  { text: { ar: 'وسوم لغة HTML', en: 'HTML Tags' }, unit: 1 as const },
  { text: { ar: 'المصادقة متعددة العوامل', en: 'Multi-Factor Auth (MFA)' }, unit: 2 as const },
  { text: { ar: 'برمجيات التخويف', en: 'Scareware Malware' }, unit: 2 as const },
  { text: { ar: 'الحوسبة السحابية', en: 'Cloud Computing' }, unit: 2 as const },
];

const SPOT_DIFFS = [
  { id: 0, x: 45, y: 40, label: { ar: 'مصباح الشبكة', en: 'Network Lamp' } },
  { id: 1, x: 145, y: 78, label: { ar: 'رمز الدرع', en: 'Shield Emblem' } },
  { id: 2, x: 225, y: 45, label: { ar: 'نجمة السحابة', en: 'Cloud Star' } },
  { id: 3, x: 105, y: 120, label: { ar: 'زر الطاقة', en: 'Power Button' } },
];

const WORD_SEARCH_WORDS = ['HTML', 'MODEM', 'CLOUD', 'AI'];

export function GamesCenterView({
  lang,
  lessons,
  initialGameId,
  lessonFilterId,
  onClearInitialGame,
  onReward,
  onSfx,
}: GamesCenterViewProps) {
  const [cat, setCat] = useState<'all' | GameCategory>('all');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [activeGameId, setActiveGameId] = useState<number | null>(initialGameId ?? null);
  const [gameFilterLesson, setGameFilterLesson] = useState<number | null>(lessonFilterId ?? null);
  const [runSeed, setRunSeed] = useState(0);

  useEffect(() => {
    if (initialGameId !== undefined && initialGameId !== null) {
      setActiveGameId(initialGameId);
      setGameFilterLesson(lessonFilterId ?? null);
      setRunSeed((s) => s + 1);
    }
  }, [initialGameId, lessonFilterId]);

  const allQuestions = useMemo<FlatQuestion[]>(() => {
    const out: FlatQuestion[] = [];
    for (const lesson of lessons) {
      for (const q of lesson.quiz) {
        out.push({
          lessonId: lesson.id,
          unit: lesson.unit,
          type: q.type ?? 'mcq',
          q: q.q,
          opts: q.opts,
          ans: q.ans,
          exp: q.exp,
        });
      }
      for (const fq of lesson.frequentQuestions) {
        out.push({
          lessonId: lesson.id,
          unit: lesson.unit,
          type: fq.type,
          q: fq.q,
          opts: fq.opts,
          ans: fq.ans,
          exp: fq.exp,
        });
      }
    }
    return out;
  }, [lessons]);

  const pool = useMemo(() => {
    const base = gameFilterLesson !== null
      ? allQuestions.filter((q) => q.lessonId === gameFilterLesson)
      : allQuestions;
    return shuffle(base.length > 0 ? base : allQuestions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allQuestions, gameFilterLesson, runSeed]);

  const activeGame = useMemo<GameDefinition | null>(
    () => (activeGameId !== null ? GAMES_CATALOG.find((g) => g.id === activeGameId) ?? null : null),
    [activeGameId]
  );

  const visibleGames = useMemo(() => {
    if (cat === 'all') return GAMES_CATALOG;
    return GAMES_CATALOG.filter((g) => g.cat === cat);
  }, [cat]);

  const launchGame = (id: number) => {
    onSfx('click');
    setGameFilterLesson(null);
    setActiveGameId(id);
    setRunSeed((s) => s + 1);
  };

  const closeGame = () => {
    onSfx('click');
    setActiveGameId(null);
    onClearInitialGame();
  };

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="sticker-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#0096cc] text-white flex items-center justify-center shrink-0 shadow-[0_4px_0_rgba(46,26,40,0.16)]">
              <Gamepad2 className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-[#2e1a28]">{t(UI_COPY.games.title, lang)}</h2>
              <p className="text-xs sm:text-sm font-semibold text-[#5e4656] mt-0.5">
                {t(UI_COPY.games.sub, lang)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-[#7c52aa]">{t(UI_COPY.games.diffLabel, lang)}:</span>
            {(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  onSfx('click');
                  setDifficulty(d);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                  difficulty === d
                    ? 'bg-[#c2207f] border-[#c2207f] text-white'
                    : 'bg-white border-[#2e1a28]/15 text-[#2e1a28]'
                }`}
              >
                {t(UI_COPY.games[d], lang)}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {([
            { id: 'all' as const, label: UI_COPY.games.allGames },
            { id: 'contest' as const, label: UI_COPY.games.catContest },
            { id: 'memory' as const, label: UI_COPY.games.catMemory },
            { id: 'match' as const, label: UI_COPY.games.catMatch },
            { id: 'scenario' as const, label: UI_COPY.games.catScenario },
          ]).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSfx('click');
                setCat(item.id);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 whitespace-nowrap cursor-pointer ${
                cat === item.id
                  ? 'bg-[#7c52aa] border-[#7c52aa] text-white shadow-[0_3px_0_rgba(46,26,40,0.16)]'
                  : 'bg-white border-[#2e1a28]/12 text-[#2e1a28] hover:border-[#7c52aa]'
              }`}
            >
              {t(item.label, lang)}
            </button>
          ))}
        </div>
      </div>

      {/* Active Game Stage */}
      {activeGame && (
        <div className="sticker-card-sky p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#0096cc]/20">
            <div>
              <h3 className="text-lg sm:text-xl font-black text-[#2e1a28]">
                {t(activeGame.name, lang)}
              </h3>
              <p className="text-xs font-semibold text-[#5e4656]">{t(activeGame.desc, lang)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onSfx('click');
                  setRunSeed((s) => s + 1);
                }}
                className="px-3 py-1.5 rounded-xl bg-white border-2 border-[#0096cc]/30 text-xs font-extrabold text-[#2e1a28] flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {t(UI_COPY.games.newAttempt, lang)}
              </button>
              <button
                type="button"
                onClick={closeGame}
                className="px-3 py-1.5 rounded-xl bg-[#fdebf0] border-2 border-[#d92662]/30 text-xs font-extrabold text-[#d92662] flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                {t(UI_COPY.games.closeGame, lang)}
              </button>
            </div>
          </div>

          <GameStageRunner
            key={`${activeGame.id}-${runSeed}`}
            game={activeGame}
            lang={lang}
            difficulty={difficulty}
            pool={pool}
            onReward={onReward}
            onSfx={onSfx}
          />
        </div>
      )}

      {/* Catalog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {visibleGames.map((g) => {
          const isActive = g.id === activeGameId;
          const catColor =
            g.cat === 'contest'
              ? 'text-[#c2207f]'
              : g.cat === 'memory'
                ? 'text-[#7c52aa]'
                : g.cat === 'match'
                  ? 'text-[#0073a1]'
                  : 'text-[#0f8a5f]';
          return (
            <div
              key={g.id}
              className={`sticker-card p-4 flex flex-col justify-between gap-3 ${
                isActive ? 'ring-2 ring-[#c2207f]' : ''
              }`}
            >
              <div className="space-y-1">
                <div className={`text-[11px] font-extrabold uppercase ${catColor}`}>
                  {g.cat === 'contest'
                    ? t(UI_COPY.games.catContest, lang)
                    : g.cat === 'memory'
                      ? t(UI_COPY.games.catMemory, lang)
                      : g.cat === 'match'
                        ? t(UI_COPY.games.catMatch, lang)
                        : t(UI_COPY.games.catScenario, lang)}
                </div>
                <h4 className="font-black text-sm sm:text-base text-[#2e1a28]">
                  {t(g.name, lang)}
                </h4>
                <p className="text-xs font-semibold text-[#5e4656] leading-relaxed">
                  {t(g.desc, lang)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => launchGame(g.id)}
                className="w-full py-2 rounded-xl bg-[#f8eef8] border-2 border-[#c2207f]/25 text-[#c2207f] font-extrabold text-xs hover:bg-[#c2207f] hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                {t(UI_COPY.games.startPlaying, lang)}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface StageProps {
  game: GameDefinition;
  lang: Language;
  difficulty: Difficulty;
  pool: FlatQuestion[];
  onReward: (stars: number, xp: number) => void;
  onSfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
}

function GameStageRunner({ game, lang, difficulty, pool, onReward, onSfx }: StageProps) {
  const targetRounds = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 8;

  // Dispatch to specialized mini-games
  if (game.id === 7) return <MemoryMatchGame lang={lang} onReward={onReward} onSfx={onSfx} />;
  if (game.id === 8) return <SpotDiffGame lang={lang} onReward={onReward} onSfx={onSfx} />;
  if (game.id === 11) return <TreasureHuntGame lang={lang} pool={pool} onReward={onReward} onSfx={onSfx} />;
  if (game.id === 14) return <MiniCrosswordGame lang={lang} onReward={onReward} onSfx={onSfx} />;
  if (game.id === 15) return <WordSearchGame lang={lang} onReward={onReward} onSfx={onSfx} />;
  if (game.id === 16 || game.id === 17) {
    return <PairMatchGame lang={lang} iconMode={game.id === 17} onReward={onReward} onSfx={onSfx} />;
  }
  if (game.id === 18 || game.id === 20) {
    return <UnitSortGame lang={lang} onReward={onReward} onSfx={onSfx} />;
  }
  if (game.id === 19) return <OrderStepsGame lang={lang} onReward={onReward} onSfx={onSfx} />;
  if (game.id === 2) return <WheelGame lang={lang} pool={pool} rounds={targetRounds} onReward={onReward} onSfx={onSfx} />;
  if (game.id === 1) return <SnakesLaddersGame lang={lang} pool={pool} onReward={onReward} onSfx={onSfx} />;
  if (game.id === 28) return <PadlockGame lang={lang} pool={pool} onReward={onReward} onSfx={onSfx} />;
  if (game.id === 10) return <EscapeRoomGame lang={lang} pool={pool} onReward={onReward} onSfx={onSfx} />;

  // Question-engine variants: Millionaire, Speed, Blitz, Two-Team, T/F, Scenarios, Riddles, etc.
  return (
    <QuizEngineGame
      game={game}
      lang={lang}
      difficulty={difficulty}
      pool={pool}
      rounds={game.id === 5 ? 20 : targetRounds}
      onReward={onReward}
      onSfx={onSfx}
    />
  );
}

/* 1. Quiz Engine covering contests, speed, blitz, two-team, riddles, T/F, scenarios */
function QuizEngineGame({
  game,
  lang,
  difficulty,
  pool,
  rounds,
  onReward,
  onSfx,
}: {
  game: GameDefinition;
  lang: Language;
  difficulty: Difficulty;
  pool: FlatQuestion[];
  rounds: number;
  onReward: (stars: number, xp: number) => void;
  onSfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
}) {
  const isMillionaire = game.id === 0;
  const isTimed = game.id === 3;
  const isBlitz = game.id === 5;
  const isTeams = game.id === 6;
  const isTfOnly = game.id === 22;
  const isStarCollector = game.id === 29;

  const questions = useMemo(() => {
    const filtered = isTfOnly ? pool.filter((q) => q.type === 'tf') : pool;
    const source = filtered.length >= 3 ? filtered : pool;
    return source.slice(0, Math.min(rounds, source.length));
  }, [pool, rounds, isTfOnly]);

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [teamScores, setTeamScores] = useState<[number, number]>([0, 0]);
  const [streak, setStreak] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [hiddenOpts, setHiddenOpts] = useState<number[]>([]);
  const [used5050, setUsed5050] = useState(false);
  const [hintText, setHintText] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(
    isBlitz ? 60 : isTimed ? (difficulty === 'hard' ? 10 : difficulty === 'medium' ? 14 : 18) : 0
  );
  const [done, setDone] = useState(false);
  const timerRef = useRef<number | null>(null);

  const current = questions[idx];

  useEffect(() => {
    if ((!isTimed && !isBlitz) || done || (isTimed && picked !== null)) return;
    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (isBlitz) {
            setDone(true);
            onSfx('win');
            onReward(2, Math.max(20, score));
          } else {
            setPicked(-1);
            onSfx('bad');
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [isTimed, isBlitz, done, picked, score, onReward, onSfx]);

  const handleAnswer = (optIdx: number) => {
    if (picked !== null || !current) return;
    setPicked(optIdx);
    const ok = optIdx === current.ans;
    onSfx(ok ? 'ok' : 'bad');
    if (ok) {
      const pts = isTimed ? 15 + timeLeft : isMillionaire ? (idx + 1) * 100 : 10;
      setScore((s) => s + pts);
      setStreak((s) => s + 1);
      if (isTeams) {
        const team = idx % 2;
        setTeamScores((prev) => (team === 0 ? [prev[0] + 10, prev[1]] : [prev[0], prev[1] + 10]));
      }
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    onSfx('click');
    if (idx + 1 >= questions.length) {
      setDone(true);
      onSfx('win');
      onReward(score > 0 ? 3 : 1, Math.max(25, Math.min(120, score)));
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
    setHiddenOpts([]);
    setHintText(null);
    if (isTimed) {
      setTimeLeft(difficulty === 'hard' ? 10 : difficulty === 'medium' ? 14 : 18);
    }
  };

  const use5050 = () => {
    if (used5050 || !current || picked !== null || current.opts.length < 3) return;
    const wrongIndices = current.opts
      .map((_, i) => i)
      .filter((i) => i !== current.ans);
    setHiddenOpts(shuffle(wrongIndices).slice(0, Math.min(2, wrongIndices.length)));
    setUsed5050(true);
    onSfx('click');
  };

  const useRobotHint = () => {
    if (!current || picked !== null) return;
    setHintText(t(current.exp, lang));
    onSfx('click');
  };

  if (done || !current) {
    return (
      <div className="bg-white rounded-2xl border-2 border-[#0096cc]/25 p-6 text-center space-y-3">
        <Trophy className="w-12 h-12 text-[#e3a018] mx-auto" />
        <div className="text-2xl font-black text-[#2e1a28] tabular-nums">
          {t(UI_COPY.games.scoreLabel, lang)}: {score}
        </div>
        {isTeams && (
          <div className="flex justify-center gap-6 text-sm font-black">
            <span className="text-[#c2207f] tabular-nums">
              {lang === 'ar' ? 'الفريق الوردي' : 'Pink Team'}: {teamScores[0]}
            </span>
            <span className="text-[#0096cc] tabular-nums">
              {lang === 'ar' ? 'الفريق السماوي' : 'Sky Team'}: {teamScores[1]}
            </span>
          </div>
        )}
        <p className="text-xs font-bold text-[#0f8a5f]">
          {lang === 'ar' ? 'أحسنت! تمت إضافة النجوم ونقاط الخبرة لرصيدك.' : 'Awesome! Stars and XP added to your account.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
        <div className="flex items-center gap-3 tabular-nums">
          <span className="text-[#c2207f]">
            {lang === 'ar' ? `سؤال ${idx + 1}/${questions.length}` : `Q ${idx + 1}/${questions.length}`}
          </span>
          <span className="text-[#2e1a28]">
            {t(UI_COPY.games.scoreLabel, lang)}: {score}
          </span>
          <span className="text-[#0073a1]">
            {t(UI_COPY.games.streakLabel, lang)}: {streak}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {isTeams && (
            <span className={idx % 2 === 0 ? 'text-[#c2207f]' : 'text-[#0096cc]'}>
              {idx % 2 === 0
                ? (lang === 'ar' ? 'دور الفريق الوردي' : 'Pink Team Turn')
                : (lang === 'ar' ? 'دور الفريق السماوي' : 'Sky Team Turn')}
            </span>
          )}
          {(isTimed || isBlitz) && (
            <span className={`flex items-center gap-1 tabular-nums ${timeLeft <= 5 ? 'text-[#d92662]' : 'text-[#0073a1]'}`}>
              <Clock className="w-4 h-4" />
              {timeLeft}{t(UI_COPY.games.seconds, lang)}
            </span>
          )}
          {isStarCollector && (
            <span className="flex items-center gap-0.5 text-[#e3a018]">
              {Array.from({ length: Math.min(5, streak) }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </span>
          )}
        </div>
      </div>

      {/* Lifelines for Millionaire / Riddles */}
      {(isMillionaire || game.id === 12 || game.id === 13 || game.id === 27) && (
        <div className="flex flex-wrap gap-2">
          {current.opts.length >= 3 && (
            <button
              type="button"
              disabled={used5050 || picked !== null}
              onClick={use5050}
              className="px-3 py-1.5 rounded-xl bg-white border-2 border-[#7c52aa]/30 text-xs font-extrabold text-[#7c52aa] disabled:opacity-40 cursor-pointer"
            >
              50 : 50
            </button>
          )}
          <button
            type="button"
            disabled={picked !== null}
            onClick={useRobotHint}
            className="px-3 py-1.5 rounded-xl bg-white border-2 border-[#0096cc]/30 text-xs font-extrabold text-[#0073a1] cursor-pointer flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {lang === 'ar' ? 'تلميح الروبوت بيتو' : 'Robot Bito Hint'}
          </button>
        </div>
      )}

      {hintText && (
        <div className="rounded-xl bg-[#f8eef8] border border-[#7c52aa]/25 px-3 py-2 text-xs font-bold text-[#7c52aa]">
          {hintText}
        </div>
      )}

      {/* Question Card */}
      <div className="bg-white rounded-2xl border-2 border-[#0096cc]/25 p-4 sm:p-5 space-y-4">
        <p className="font-black text-base sm:text-lg text-[#2e1a28] leading-snug">
          {t(current.q, lang)}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {current.opts.map((opt, oIdx) => {
            if (hiddenOpts.includes(oIdx)) return null;
            const answered = picked !== null;
            const isRight = oIdx === current.ans;
            const isPicked = oIdx === picked;
            let cls = 'bg-[#fef7ff] border-[#2e1a28]/15 text-[#2e1a28] hover:border-[#c2207f]';
            if (answered) {
              if (isRight) cls = 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]';
              else if (isPicked) cls = 'bg-[#fdebf0] border-[#d92662] text-[#d92662]';
              else cls = 'bg-[#f8f5f8] border-[#2e1a28]/10 text-[#6e527a] opacity-70';
            }
            return (
              <button
                key={oIdx}
                type="button"
                disabled={answered}
                onClick={() => handleAnswer(oIdx)}
                className={`text-start px-4 py-3 rounded-xl border-2 text-xs sm:text-sm font-extrabold flex items-center justify-between gap-2 ${cls} ${answered ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <span>{t(opt, lang)}</span>
                {answered && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                {answered && isPicked && !isRight && <XCircle className="w-4 h-4 shrink-0" />}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#2e1a28]/10">
            <span
              className={`text-xs sm:text-sm font-bold ${
                picked === current.ans ? 'text-[#0f8a5f]' : 'text-[#b41b4e]'
              }`}
            >
              {t(current.exp, lang)}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 rounded-xl bg-[#c2207f] text-white text-xs sm:text-sm font-extrabold cursor-pointer"
            >
              {idx + 1 >= questions.length
                ? (lang === 'ar' ? 'عرض النتيجة' : 'Finish')
                : (lang === 'ar' ? 'السؤال التالي' : 'Next Question')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* 2. Memory Match */
function MemoryMatchGame({ lang, onReward, onSfx }: { lang: Language; onReward: (s: number, x: number) => void; onSfx: (t: 'ok' | 'bad' | 'win' | 'click') => void }) {
  const cards = useMemo(() => {
    const raw = MATCH_PAIRS.slice(0, 4).flatMap((p, idx) => [
      { uid: `t-${idx}`, pairId: idx, text: p.term },
      { uid: `d-${idx}`, pairId: idx, text: p.def },
    ]);
    return shuffle(raw);
  }, []);

  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<number[]>([]);

  const handleFlip = (uid: string, pairId: number) => {
    if (flipped.length >= 2 || flipped.includes(uid) || matched.includes(pairId)) return;
    onSfx('click');
    const next = [...flipped, uid];
    setFlipped(next);
    if (next.length === 2) {
      const first = cards.find((c) => c.uid === next[0])!;
      if (first.pairId === pairId) {
        onSfx('ok');
        const nextMatched = [...matched, pairId];
        setMatched(nextMatched);
        setFlipped([]);
        if (nextMatched.length === 4) {
          onSfx('win');
          onReward(3, 50);
        }
      } else {
        onSfx('bad');
        window.setTimeout(() => setFlipped([]), 700);
      }
    }
  };

  return (
    <div className="space-y-3">
      <div className="text-xs font-extrabold text-[#0073a1] tabular-nums">
        {lang === 'ar' ? `الأزواج المكتشفة: ${matched.length}/4` : `Matched Pairs: ${matched.length}/4`}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {cards.map((card) => {
          const isOpen = flipped.includes(card.uid) || matched.includes(card.pairId);
          const isDone = matched.includes(card.pairId);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card.uid, card.pairId)}
              className={`h-24 p-2 rounded-2xl border-2 text-xs font-extrabold transition-all cursor-pointer ${
                isDone
                  ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]'
                  : isOpen
                    ? 'bg-white border-[#c2207f] text-[#2e1a28]'
                    : 'bg-[#7c52aa] border-[#5f3a88] text-white'
              }`}
            >
              {isOpen ? t(card.text, lang) : '?'}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* 3. Spot the Differences */
function SpotDiffGame({ lang, onReward, onSfx }: { lang: Language; onReward: (s: number, x: number) => void; onSfx: (t: 'ok' | 'bad' | 'win' | 'click') => void }) {
  const [found, setFound] = useState<number[]>([]);
  const pick = (id: number) => {
    if (found.includes(id)) return;
    const next = [...found, id];
    setFound(next);
    onSfx('ok');
    if (next.length === SPOT_DIFFS.length) {
      onSfx('win');
      onReward(3, 45);
    }
  };
  return (
    <div className="space-y-3">
      <p className="text-xs font-extrabold text-[#0073a1] tabular-nums">
        {lang === 'ar'
          ? `اضغط على الاختلافات الأربعة في الصورة الثانية (${found.length}/4)`
          : `Click the 4 differences in the second scene (${found.length}/4)`}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <svg viewBox="0 0 280 160" className="w-full rounded-2xl border-2 border-[#0096cc]/25 bg-[#e8f6ff]">
          <rect x="20" y="25" width="240" height="110" rx="16" fill="#ffffff" stroke="#0096cc" strokeWidth="3" />
          <circle cx="45" cy="40" r="10" fill="#e3a018" />
          <polygon points="145,60 162,90 128,90" fill="#7c52aa" />
          <circle cx="225" cy="45" r="11" fill="#c2207f" />
          <rect x="85" y="110" width="40" height="18" rx="6" fill="#0f8a5f" />
        </svg>
        <svg viewBox="0 0 280 160" className="w-full rounded-2xl border-2 border-[#c2207f]/35 bg-[#fff2fa]">
          <rect x="20" y="25" width="240" height="110" rx="16" fill="#ffffff" stroke="#c2207f" strokeWidth="3" />
          <circle cx="45" cy="40" r="12" fill="#0096cc" className="cursor-pointer" onClick={() => pick(0)} />
          <polygon points="145,60 162,90 128,90" fill="#d92662" className="cursor-pointer" onClick={() => pick(1)} />
          <rect x="213" y="33" width="24" height="24" rx="5" fill="#e3a018" className="cursor-pointer" onClick={() => pick(2)} />
          <rect x="85" y="110" width="40" height="18" rx="6" fill="#7c52aa" className="cursor-pointer" onClick={() => pick(3)} />
          {SPOT_DIFFS.filter((d) => found.includes(d.id)).map((d) => (
            <circle key={d.id} cx={d.x} cy={d.y} r="18" fill="none" stroke="#0f8a5f" strokeWidth="3" strokeDasharray="4 2" />
          ))}
        </svg>
      </div>
    </div>
  );
}

/* 4. Treasure Hunt */
function TreasureHuntGame({ lang, pool, onReward, onSfx }: { lang: Language; pool: FlatQuestion[]; onReward: (s: number, x: number) => void; onSfx: (t: 'ok' | 'bad' | 'win' | 'click') => void }) {
  const gemTiles = useMemo(() => shuffle(Array.from({ length: 12 }, (_, i) => i)).slice(0, 4), []);
  const [opened, setOpened] = useState<number[]>([]);
  const foundGems = opened.filter((id) => gemTiles.includes(id)).length;

  const openTile = (id: number) => {
    if (opened.includes(id)) return;
    const next = [...opened, id];
    setOpened(next);
    if (gemTiles.includes(id)) {
      onSfx('ok');
      const totalGems = next.filter((x) => gemTiles.includes(x)).length;
      if (totalGems === 4) {
        onSfx('win');
        onReward(3, 55);
      }
    } else {
      onSfx('click');
    }
  };

  return (
    <div className="space-y-3">
      <div className="text-xs font-extrabold text-[#c2207f] tabular-nums">
        {lang === 'ar' ? `الجواهر المكتشفة: ${foundGems}/4` : `Gems Found: ${foundGems}/4`}
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
        {Array.from({ length: 12 }).map((_, i) => {
          const isOpen = opened.includes(i);
          const isGem = gemTiles.includes(i);
          return (
            <button
              key={i}
              type="button"
              onClick={() => openTile(i)}
              className={`h-16 rounded-2xl border-2 text-lg font-black cursor-pointer ${
                isOpen
                  ? isGem
                    ? 'bg-[#fff8d6] border-[#e3a018] text-[#2e1a28]'
                    : 'bg-[#f4f1f4] border-[#2e1a28]/10 text-[#6e527a]'
                  : 'bg-[#0096cc] border-[#0073a1] text-white'
              }`}
            >
              {isOpen ? (isGem ? '💎' : '·') : '?'}
            </button>
          );
        })}
      </div>
      {pool[0] && foundGems === 4 && (
        <div className="rounded-xl bg-[#e6f7f0] p-3 text-xs font-extrabold text-[#0f8a5f]">
          {lang === 'ar' ? 'أحسنت! وجدت كل الجواهر!' : 'You found all 4 hidden gems!'}
        </div>
      )}
    </div>
  );
}

/* 5. Mini Crossword */
function MiniCrosswordGame({ lang, onReward, onSfx }: { lang: Language; onReward: (s: number, x: number) => void; onSfx: (t: 'ok' | 'bad' | 'win' | 'click') => void }) {
  const [w1, setW1] = useState('');
  const [w2, setW2] = useState('');
  const solved = w1.trim().toUpperCase() === 'HTML' && w2.trim().toUpperCase() === 'MODEM';
  useEffect(() => {
    if (solved) {
      onSfx('win');
      onReward(2, 40);
    }
  }, [solved, onSfx, onReward]);

  return (
    <div className="bg-white rounded-2xl border-2 border-[#0096cc]/25 p-4 space-y-3">
      <div className="space-y-1">
        <label className="text-xs font-extrabold text-[#2e1a28] block">
          1. {lang === 'ar' ? 'لغة ترميز صفحات الويب (4 أحرف إنجليزية)' : 'Webpage markup language (4 letters)'}
        </label>
        <input
          dir="ltr"
          value={w1}
          onChange={(e) => setW1(e.target.value)}
          placeholder="H _ _ _"
          className="h-10 px-3 rounded-xl border-2 border-[#7c52aa]/30 font-mono font-bold uppercase text-sm"
        />
      </div>
      <div className="space-y-1">
        <label className="text-xs font-extrabold text-[#2e1a28] block">
          2. {lang === 'ar' ? 'جهاز يحوّل إشارة ISP إلى رقمية (5 أحرف إنجليزية)' : 'Device converting ISP signal to digital (5 letters)'}
        </label>
        <input
          dir="ltr"
          value={w2}
          onChange={(e) => setW2(e.target.value)}
          placeholder="M _ _ _ _"
          className="h-10 px-3 rounded-xl border-2 border-[#0096cc]/30 font-mono font-bold uppercase text-sm"
        />
      </div>
      {solved && (
        <div className="text-sm font-black text-[#0f8a5f]">
          {lang === 'ar' ? 'إجابة ممتازة! HTML + MODEM ✓' : 'Solved! HTML + MODEM ✓'}
        </div>
      )}
    </div>
  );
}

/* 6. Word Search */
function WordSearchGame({ lang, onReward, onSfx }: { lang: Language; onReward: (s: number, x: number) => void; onSfx: (t: 'ok' | 'bad' | 'win' | 'click') => void }) {
  const [found, setFound] = useState<string[]>([]);
  const pickWord = (w: string) => {
    if (found.includes(w)) return;
    const next = [...found, w];
    setFound(next);
    onSfx('ok');
    if (next.length === WORD_SEARCH_WORDS.length) {
      onSfx('win');
      onReward(2, 40);
    }
  };
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 text-xs font-black">
        {WORD_SEARCH_WORDS.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => pickWord(w)}
            className={`px-3 py-1.5 rounded-xl border-2 font-mono cursor-pointer ${
              found.includes(w)
                ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f] line-through'
                : 'bg-white border-[#7c52aa]/30 text-[#2e1a28]'
            }`}
          >
            {w}
          </button>
        ))}
      </div>
      <div dir="ltr" className="grid grid-cols-6 gap-1.5 max-w-xs font-mono font-black text-sm">
        {'H,T,M,L,Q,A,M,O,D,E,M,I,C,L,O,U,D,X,B,Z,K,P,R,V'.split(',').map((ch, idx) => (
          <div key={idx} className="h-9 rounded-lg bg-white border border-[#2e1a28]/15 flex items-center justify-center text-[#2e1a28]">
            {ch}
          </div>
        ))}
      </div>
      <p className="text-xs font-bold text-[#5e4656]">
        {lang === 'ar'
          ? 'اضغط على كل مصطلح بعد العثور عليه داخل الشبكة!'
          : 'Tap each tech word once you spot it inside the grid!'}
      </p>
    </div>
  );
}

/* 7. Pair Match (Term/Icon ↔ Definition) */
function PairMatchGame({ lang, iconMode, onReward, onSfx }: { lang: Language; iconMode: boolean; onReward: (s: number, x: number) => void; onSfx: (t: 'ok' | 'bad' | 'win' | 'click') => void }) {
  const items = MATCH_PAIRS.slice(0, 4);
  const rightShuffled = useMemo(() => shuffle(items.map((p, i) => ({ i, def: p.def }))), [items]);
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [doneIds, setDoneIds] = useState<number[]>([]);

  const handleRight = (targetId: number) => {
    if (selectedLeft === null || doneIds.includes(targetId)) return;
    if (selectedLeft === targetId) {
      onSfx('ok');
      const next = [...doneIds, targetId];
      setDoneIds(next);
      setSelectedLeft(null);
      if (next.length === items.length) {
        onSfx('win');
        onReward(2, 45);
      }
    } else {
      onSfx('bad');
      setSelectedLeft(null);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="space-y-2">
        {items.map((item, idx) => (
          <button
            key={idx}
            type="button"
            disabled={doneIds.includes(idx)}
            onClick={() => {
              onSfx('click');
              setSelectedLeft(idx);
            }}
            className={`w-full p-3 rounded-xl border-2 text-start text-xs sm:text-sm font-extrabold cursor-pointer ${
              doneIds.includes(idx)
                ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]'
                : selectedLeft === idx
                  ? 'bg-[#c2207f] border-[#c2207f] text-white'
                  : 'bg-white border-[#2e1a28]/15 text-[#2e1a28]'
            }`}
          >
            {iconMode ? `${item.icon} ` : ''}{t(item.term, lang)}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {rightShuffled.map((entry) => (
          <button
            key={entry.i}
            type="button"
            disabled={doneIds.includes(entry.i)}
            onClick={() => handleRight(entry.i)}
            className={`w-full p-3 rounded-xl border-2 text-start text-xs sm:text-sm font-extrabold cursor-pointer ${
              doneIds.includes(entry.i)
                ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]'
                : 'bg-white border-[#0096cc]/25 text-[#2e1a28] hover:border-[#0096cc]'
            }`}
          >
            {t(entry.def, lang)}
          </button>
        ))}
      </div>
    </div>
  );
}

/* 8. Unit Sort (Drag & Drop + Click) */
function UnitSortGame({ lang, onReward, onSfx }: { lang: Language; onReward: (s: number, x: number) => void; onSfx: (t: 'ok' | 'bad' | 'win' | 'click') => void }) {
  const [placed, setPlaced] = useState<Record<number, 1 | 2>>({});
  const [activeItem, setActiveItem] = useState<number | null>(null);

  const assign = (idx: number, targetUnit: 1 | 2) => {
    const ok = UNIT_ITEMS[idx].unit === targetUnit;
    onSfx(ok ? 'ok' : 'bad');
    if (ok) {
      const next = { ...placed, [idx]: targetUnit };
      setPlaced(next);
      setActiveItem(null);
      if (Object.keys(next).length === UNIT_ITEMS.length) {
        onSfx('win');
        onReward(3, 50);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {UNIT_ITEMS.map((item, idx) =>
          placed[idx] ? null : (
            <button
              key={idx}
              type="button"
              draggable
              onDragStart={() => setActiveItem(idx)}
              onClick={() => {
                onSfx('click');
                setActiveItem(idx);
              }}
              className={`px-3.5 py-2 rounded-xl border-2 text-xs font-extrabold cursor-pointer ${
                activeItem === idx
                  ? 'bg-[#c2207f] border-[#c2207f] text-white'
                  : 'bg-white border-[#7c52aa]/30 text-[#2e1a28]'
              }`}
            >
              {t(item.text, lang)}
            </button>
          )
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {([1, 2] as const).map((u) => (
          <div
            key={u}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (activeItem !== null) assign(activeItem, u);
            }}
            onClick={() => {
              if (activeItem !== null) assign(activeItem, u);
            }}
            className="min-h-[120px] rounded-2xl border-2 border-dashed border-[#0096cc]/50 bg-white p-4 space-y-2 cursor-pointer"
          >
            <div className="text-xs font-black text-[#0073a1]">
              {u === 1
                ? (lang === 'ar' ? 'الوحدة الأولى: دور التكنولوجيا' : 'Unit 1: Role of ICT')
                : (lang === 'ar' ? 'الوحدة الثانية: الأمن الرقمي' : 'Unit 2: Digital Safety')}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {UNIT_ITEMS.map((it, idx) =>
                placed[idx] === u ? (
                  <span key={idx} className="px-2.5 py-1 rounded-lg bg-[#e6f7f0] text-[#0f8a5f] text-xs font-extrabold">
                    ✓ {t(it.text, lang)}
                  </span>
                ) : null
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 9. Order OneDrive Steps */
function OrderStepsGame({ lang, onReward, onSfx }: { lang: Language; onReward: (s: number, x: number) => void; onSfx: (t: 'ok' | 'bad' | 'win' | 'click') => void }) {
  const shuffled = useMemo(() => shuffle(ONEDRIVE_STEPS), []);
  const [pickedOrder, setPickedOrder] = useState<number[]>([]);

  const handlePick = (stepId: number) => {
    if (pickedOrder.includes(stepId)) return;
    if (stepId === pickedOrder.length) {
      onSfx('ok');
      const next = [...pickedOrder, stepId];
      setPickedOrder(next);
      if (next.length === ONEDRIVE_STEPS.length) {
        onSfx('win');
        onReward(2, 45);
      }
    } else {
      onSfx('bad');
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-xs font-extrabold text-[#0073a1]">
        {lang === 'ar'
          ? 'اضغط على الخطوات بالترتيب الصحيح لرفع ومشاركة ملف على OneDrive:'
          : 'Click the steps in the right order to upload and share a file on OneDrive:'}
      </p>
      <div className="space-y-2">
        {shuffled.map((st) => {
          const orderPos = pickedOrder.indexOf(st.id);
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => handlePick(st.id)}
              className={`w-full p-3 rounded-xl border-2 text-start text-xs sm:text-sm font-extrabold flex items-center gap-3 cursor-pointer ${
                orderPos >= 0
                  ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]'
                  : 'bg-white border-[#0096cc]/25 text-[#2e1a28]'
              }`}
            >
              <span className="w-6 h-6 rounded-lg bg-[#f0f9ff] text-[#0073a1] flex items-center justify-center text-xs font-black shrink-0 tabular-nums">
                {orderPos >= 0 ? orderPos + 1 : '?'}
              </span>
              <span>{t(st.text, lang)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* 10. Wheel of Fortune */
function WheelGame({ lang, pool, rounds, onReward, onSfx }: { lang: Language; pool: FlatQuestion[]; rounds: number; onReward: (s: number, x: number) => void; onSfx: (t: 'ok' | 'bad' | 'win' | 'click') => void }) {
  const [angle, setAngle] = useState(0);
  const [mult, setMult] = useState<number | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const q = pool[qIdx % pool.length];

  const spin = () => {
    const mults = [1, 2, 3, 2];
    const pick = Math.floor(Math.random() * mults.length);
    setAngle((a) => a + 720 + pick * 90);
    setMult(mults[pick]);
    setPicked(null);
    onSfx('click');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
      <div className="md:col-span-4 flex flex-col items-center gap-3">
        <svg viewBox="0 0 120 120" className="w-36 h-36">
          <g
            style={{
              transform: `rotate(${angle}deg)`,
              transformOrigin: '60px 60px',
              transition: 'transform 0.9s cubic-bezier(0.2, 0.9, 0.2, 1)',
            }}
          >
            <path d="M60 60 L60 5 A55 55 0 0 1 115 60 Z" fill="#c2207f" />
            <path d="M60 60 L115 60 A55 55 0 0 1 60 115 Z" fill="#0096cc" />
            <path d="M60 60 L60 115 A55 55 0 0 1 5 60 Z" fill="#7c52aa" />
            <path d="M60 60 L5 60 A55 55 0 0 1 60 5 Z" fill="#e3a018" />
            <text x="82" y="38" fill="#fff" fontSize="14" fontWeight="bold" textAnchor="middle">×1</text>
            <text x="82" y="88" fill="#fff" fontSize="14" fontWeight="bold" textAnchor="middle">×2</text>
            <text x="38" y="88" fill="#fff" fontSize="14" fontWeight="bold" textAnchor="middle">×3</text>
            <text x="38" y="38" fill="#2e1a28" fontSize="14" fontWeight="bold" textAnchor="middle">×2</text>
          </g>
          <circle cx="60" cy="60" r="10" fill="#2e1a28" />
        </svg>
        <button
          type="button"
          onClick={spin}
          className="px-4 py-2 rounded-xl bg-[#c2207f] text-white text-xs font-extrabold cursor-pointer"
        >
          {lang === 'ar' ? 'أدر العجلة' : 'Spin Wheel'}
        </button>
        <div className="text-xs font-black text-[#2e1a28] tabular-nums">
          {t(UI_COPY.games.scoreLabel, lang)}: {score} {mult ? `(×${mult})` : ''}
        </div>
      </div>

      <div className="md:col-span-8 bg-white rounded-2xl border-2 border-[#0096cc]/25 p-4 space-y-3">
        <p className="font-extrabold text-sm sm:text-base text-[#2e1a28]">{t(q.q, lang)}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {q.opts.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              disabled={picked !== null}
              onClick={() => {
                setPicked(idx);
                const ok = idx === q.ans;
                onSfx(ok ? 'ok' : 'bad');
                if (ok) {
                  setScore((s) => s + 10 * (mult ?? 1));
                  if (qIdx + 1 >= rounds) {
                    onSfx('win');
                    onReward(3, 55);
                  }
                }
              }}
              className={`px-3 py-2 rounded-xl border-2 text-start text-xs font-extrabold cursor-pointer ${
                picked === null
                  ? 'bg-[#fef7ff] border-[#2e1a28]/15'
                  : idx === q.ans
                    ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]'
                    : idx === picked
                      ? 'bg-[#fdebf0] border-[#d92662] text-[#d92662]'
                      : 'opacity-60'
              }`}
            >
              {t(opt, lang)}
            </button>
          ))}
        </div>
        {picked !== null && (
          <button
            type="button"
            onClick={() => {
              setQIdx((i) => i + 1);
              setPicked(null);
            }}
            className="px-4 py-1.5 rounded-xl bg-[#0096cc] text-white text-xs font-extrabold cursor-pointer"
          >
            {lang === 'ar' ? 'السؤال التالي' : 'Next'}
          </button>
        )}
      </div>
    </div>
  );
}

/* 11. Snakes & Ladders */
function SnakesLaddersGame({ lang, pool, onReward, onSfx }: { lang: Language; pool: FlatQuestion[]; onReward: (s: number, x: number) => void; onSfx: (t: 'ok' | 'bad' | 'win' | 'click') => void }) {
  const [pos, setPos] = useState(1);
  const [qIdx, setQIdx] = useState(0);
  const [dice, setDice] = useState<number | null>(null);
  const q = pool[qIdx % pool.length];

  const handleAnswer = (optIdx: number) => {
    const ok = optIdx === q.ans;
    onSfx(ok ? 'ok' : 'bad');
    if (ok) {
      const roll = Math.floor(Math.random() * 4) + 2;
      setDice(roll);
      let next = Math.min(20, pos + roll);
      if (next === 6) next = 12; // ladder
      if (next === 15) next = 10; // snake
      setPos(next);
      if (next >= 20) {
        onSfx('win');
        onReward(3, 60);
      }
    }
    setQIdx((i) => i + 1);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
        {Array.from({ length: 20 }, (_, i) => i + 1).map((cell) => (
          <div
            key={cell}
            className={`h-10 rounded-xl border text-xs font-black flex items-center justify-center tabular-nums ${
              pos === cell
                ? 'bg-[#c2207f] text-white border-[#2e1a28]'
                : cell === 6
                  ? 'bg-[#e6f7f0] text-[#0f8a5f] border-[#0f8a5f]/40'
                  : cell === 15
                    ? 'bg-[#fdebf0] text-[#d92662] border-[#d92662]/40'
                    : 'bg-white text-[#2e1a28] border-[#2e1a28]/15'
            }`}
          >
            {pos === cell ? '★' : cell}
          </div>
        ))}
      </div>
      {dice && (
        <div className="text-xs font-extrabold text-[#0073a1] tabular-nums">
          {lang === 'ar' ? `رمية النرد: ${dice} · موقعك الآن: ${pos}/20` : `Dice Roll: ${dice} · Position: ${pos}/20`}
        </div>
      )}
      <div className="bg-white rounded-2xl border-2 border-[#0096cc]/25 p-4 space-y-3">
        <p className="font-extrabold text-sm text-[#2e1a28]">{t(q.q, lang)}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {q.opts.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleAnswer(idx)}
              className="px-3 py-2 rounded-xl bg-[#fef7ff] border-2 border-[#2e1a28]/15 hover:border-[#c2207f] text-start text-xs font-extrabold cursor-pointer"
            >
              {t(opt, lang)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 12. 4-Ring Padlock */
function PadlockGame({ lang, pool, onReward, onSfx }: { lang: Language; pool: FlatQuestion[]; onReward: (s: number, x: number) => void; onSfx: (t: 'ok' | 'bad' | 'win' | 'click') => void }) {
  const [rings, setRings] = useState([false, false, false, false]);
  const currentIdx = rings.findIndex((r) => !r);
  const q = currentIdx >= 0 ? pool[currentIdx % pool.length] : null;

  const tryRing = (optIdx: number) => {
    if (!q || currentIdx < 0) return;
    if (optIdx === q.ans) {
      onSfx('ok');
      const next = [...rings];
      next[currentIdx] = true;
      setRings(next);
      if (next.every(Boolean)) {
        onSfx('win');
        onReward(3, 55);
      }
    } else {
      onSfx('bad');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-center gap-3">
        {rings.map((unlocked, i) => (
          <div
            key={i}
            className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center ${
              unlocked
                ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]'
                : 'bg-white border-[#7c52aa]/30 text-[#7c52aa]'
            }`}
          >
            {unlocked ? <Unlock className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
          </div>
        ))}
      </div>
      {q ? (
        <div className="bg-white rounded-2xl border-2 border-[#0096cc]/25 p-4 space-y-3">
          <p className="font-extrabold text-sm text-[#2e1a28]">{t(q.q, lang)}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {q.opts.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => tryRing(idx)}
                className="px-3 py-2 rounded-xl bg-[#fef7ff] border-2 border-[#2e1a28]/15 hover:border-[#0096cc] text-start text-xs font-extrabold cursor-pointer"
              >
                {t(opt, lang)}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center font-black text-base text-[#0f8a5f]">
          {lang === 'ar' ? 'تم فتح القفل الإلكتروني بالكامل!' : 'Electronic padlock fully unlocked!'}
        </div>
      )}
    </div>
  );
}

/* 13. Digital Escape Room (3 doors) */
function EscapeRoomGame({ lang, pool, onReward, onSfx }: { lang: Language; pool: FlatQuestion[]; onReward: (s: number, x: number) => void; onSfx: (t: 'ok' | 'bad' | 'win' | 'click') => void }) {
  const [doors, setDoors] = useState([false, false, false]);
  const doorIdx = doors.findIndex((d) => !d);
  const q = doorIdx >= 0 ? pool[(doorIdx + 2) % pool.length] : null;

  const tryDoor = (optIdx: number) => {
    if (!q || doorIdx < 0) return;
    if (optIdx === q.ans) {
      onSfx('ok');
      const next = [...doors];
      next[doorIdx] = true;
      setDoors(next);
      if (next.every(Boolean)) {
        onSfx('win');
        onReward(3, 60);
      }
    } else {
      onSfx('bad');
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {doors.map((open, i) => (
          <div
            key={i}
            className={`p-4 rounded-2xl border-2 text-center font-black text-xs ${
              open
                ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]'
                : 'bg-[#f8eef8] border-[#7c52aa]/30 text-[#7c52aa]'
            }`}
          >
            {open ? '🔓' : '🚪'} {lang === 'ar' ? `باب ${i + 1}` : `Door ${i + 1}`}
          </div>
        ))}
      </div>
      {q ? (
        <div className="bg-white rounded-2xl border-2 border-[#0096cc]/25 p-4 space-y-3">
          <p className="font-extrabold text-sm text-[#2e1a28]">{t(q.q, lang)}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {q.opts.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => tryDoor(idx)}
                className="px-3 py-2 rounded-xl bg-[#fef7ff] border-2 border-[#2e1a28]/15 hover:border-[#c2207f] text-start text-xs font-extrabold cursor-pointer"
              >
                {t(opt, lang)}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center font-black text-base text-[#0f8a5f]">
          {lang === 'ar' ? 'هربت من المختبر الرقمي بنجاح!' : 'You escaped the digital lab!'}
        </div>
      )}
    </div>
  );
}
