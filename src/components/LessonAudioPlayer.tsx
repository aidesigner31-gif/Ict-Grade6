import { useEffect, useRef, useState } from 'react';
import { Headphones, Pause, Play, RotateCcw } from 'lucide-react';
import { Language } from '../types/academy';

interface LessonAudioPlayerProps {
  lang: Language;
  lessonId: number;
  src: string;
}

const COPY = {
  title: { ar: 'اسمع الشرح', en: 'Listen to the lesson' },
  sub: { ar: 'شرح صوتي كامل للدرس بصوت المدرّس', en: 'Full audio walkthrough of the lesson' },
  play: { ar: 'اسمع الشرح', en: 'Play the lesson' },
  pause: { ar: 'إيقاف مؤقت', en: 'Pause' },
  resume: { ar: 'كمّل من حيث وقفت', en: 'Resume' },
  restart: { ar: 'من الأول', en: 'From the start' },
  loading: { ar: 'بيحمّل الصوت…', en: 'Loading audio…' },
  error: { ar: 'الصوت مش متاح دلوقتي.', en: 'Audio is not available right now.' },
};

const t = (x: { ar: string; en: string }, lang: Language) => x[lang];

const STORAGE_KEY = 'ict_lesson_audio_positions_v1';

const loadPositions = (): Record<string, number> => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
};

const positionKey = (lessonId: number, lang: Language) => `${lessonId}|${lang}`;

const savePosition = (lessonId: number, lang: Language, seconds: number) => {
  try {
    const all = loadPositions();
    all[positionKey(lessonId, lang)] = seconds;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // التخزين المحلي ممكن يكون مقفول — الصوت بيفضل شغال عادي
  }
};

const clock = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
};

export function LessonAudioPlayer({ lang, lessonId, src }: LessonAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const resumeFrom = useRef(0);

  // درس جديد: نوقف اللي شغال ونرجع لمكان آخر وقفة محفوظ للدرس ده
  useEffect(() => {
    const audio = audioRef.current;
    setPlaying(false);
    setCurrent(0);
    setDuration(0);
    setReady(false);
    setFailed(false);
    resumeFrom.current = loadPositions()[positionKey(lessonId, lang)] ?? 0;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }, [lessonId, lang, src]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        savePosition(lessonId, lang, audio.currentTime);
        audio.pause();
      }
    };
  }, [lessonId, lang]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || failed) return;
    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setFailed(true);
      }
    } else {
      audio.pause();
      setPlaying(false);
      savePosition(lessonId, lang, audio.currentTime);
    }
  };

  const restart = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setCurrent(0);
    savePosition(lessonId, lang, 0);
  };

  const seek = (value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setCurrent(value);
    savePosition(lessonId, lang, value);
  };

  const pct = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
  const started = current > 1;
  const pausedMidway = !playing && started;

  return (
    <div className="sticker-card p-4 sm:p-5 border-2 border-[#c2207f]/25 bg-gradient-to-l from-[#fff5fb] via-[#fdf7ff] to-[#f4fbff]">
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}${src}`}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const audio = e.currentTarget;
          setDuration(audio.duration || 0);
          setReady(true);
          const saved = resumeFrom.current;
          if (saved > 1 && Number.isFinite(audio.duration) && saved < audio.duration - 3) {
            audio.currentTime = saved;
            setCurrent(saved);
          }
        }}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={(e) => {
          setPlaying(false);
          savePosition(lessonId, lang, e.currentTarget.currentTime);
        }}
        onEnded={(e) => {
          setPlaying(false);
          savePosition(lessonId, lang, 0);
          e.currentTarget.currentTime = 0;
          setCurrent(0);
        }}
        onError={() => setFailed(true)}
      />

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-11 h-11 shrink-0 rounded-2xl bg-[#c2207f] text-white flex items-center justify-center shadow-[0_3px_0_rgba(46,26,40,0.16)]">
            <Headphones className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="text-sm sm:text-base font-black text-[#2e1a28]">{t(COPY.title, lang)}</div>
            <div className="text-[11px] sm:text-xs font-bold text-[#6e527a]">
              {failed ? t(COPY.error, lang) : t(COPY.sub, lang)}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggle}
            disabled={failed}
            aria-label={t(playing ? COPY.pause : pausedMidway ? COPY.resume : COPY.play, lang)}
            className={`h-11 px-4 rounded-xl font-black text-sm flex items-center gap-2 cursor-pointer transition-all ${
              failed
                ? 'bg-[#f0e8ee] text-[#8c6b80] cursor-default'
                : 'bg-[#c2207f] text-white hover:opacity-95 shadow-[0_3px_0_rgba(46,26,40,0.18)]'
            }`}
          >
            {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            <span>{t(playing ? COPY.pause : pausedMidway ? COPY.resume : COPY.play, lang)}</span>
          </button>
          <button
            type="button"
            onClick={restart}
            disabled={!started || failed}
            aria-label={t(COPY.restart, lang)}
            className={`h-11 w-11 rounded-xl border-2 flex items-center justify-center ${
              !started || failed
                ? 'bg-[#f8f5f8] border-[#2e1a28]/10 text-[#b9a7b5] cursor-default'
                : 'bg-white border-[#c2207f]/35 text-[#c2207f] hover:border-[#c2207f] cursor-pointer'
            }`}
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* شريط التقدم من الشمال لليمين زي مشغلات الصوت المعتادة */}
      <div className="mt-3 flex items-center gap-3" dir="ltr">
        <span className="text-[11px] font-extrabold text-[#5e4656] tabular-nums w-10 text-center">{clock(current)}</span>
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.5}
          value={Math.min(current, duration || 0)}
          onChange={(e) => seek(Number(e.target.value))}
          disabled={!ready || failed}
          aria-label={t(COPY.title, lang)}
          className="flex-1 h-2 accent-[#c2207f] cursor-pointer disabled:cursor-default"
          style={{ accentColor: '#c2207f' }}
        />
        <span className="text-[11px] font-extrabold text-[#5e4656] tabular-nums w-10 text-center">
          {ready ? clock(duration) : '—'}
        </span>
      </div>
      <div className="mt-1 h-1.5 rounded-full bg-[#f0dff0] overflow-hidden">
        <div className="h-full rounded-full bg-gradient-to-r from-[#c2207f] to-[#7c52aa]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
