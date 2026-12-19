import { useState } from 'react';
import { ArrowLeft, ArrowRight, Languages, Sparkles } from 'lucide-react';
import { Language } from '../types/academy';
import { UI_COPY, t } from '../data/translations';

interface WelcomeViewProps {
  lang: Language;
  lessonsCount: number;
  examsCount: number;
  gamesCount: number;
  onToggleLang: () => void;
  onEnter: () => void;
}

export function WelcomeView({ lang, lessonsCount, examsCount, gamesCount, onToggleLang, onEnter }: WelcomeViewProps) {
  const [leaving, setLeaving] = useState(false);
  const copy = UI_COPY.welcome;
  const EnterArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleEnter = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(onEnter, 520);
  };

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className={`fixed inset-0 z-50 w-full flex flex-col overflow-y-auto transition-all duration-500 ${
        leaving ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{ background: 'linear-gradient(160deg, #1b1020 0%, #2e1a28 42%, #3d1f4c 100%)' }}
    >
      <style>{`
        @keyframes hrFloat { 0%,100% { transform: translateY(-8px) } 50% { transform: translateY(10px) } }
        @keyframes hrFloatSlow { 0%,100% { transform: translateY(6px) rotate(-2deg) } 50% { transform: translateY(-10px) rotate(2deg) } }
        @keyframes hrOrbitA { 0%,100% { transform: translate3d(0,0,0) rotateX(18deg) rotateY(-22deg) } 50% { transform: translate3d(-14px,-22px,40px) rotateX(6deg) rotateY(14deg) } }
        @keyframes hrOrbitB { 0%,100% { transform: translate3d(0,0,0) rotateX(-14deg) rotateY(26deg) } 50% { transform: translate3d(16px,18px,30px) rotateX(10deg) rotateY(-12deg) } }
        @keyframes hrGlow { 0%,100% { opacity: .55 } 50% { opacity: .9 } }
        .hr-scene { perspective: 1100px; perspective-origin: 50% 45%; }
        .hr-layer { transform-style: preserve-3d; }
      `}</style>

      {/* ambient glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(194,32,127,0.45) 0%, rgba(194,32,127,0) 70%)', animation: 'hrGlow 9s ease-in-out infinite' }} />
        <div className="absolute top-10 -right-40 w-[560px] h-[560px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(0,150,204,0.40) 0%, rgba(0,150,204,0) 70%)', animation: 'hrGlow 11s ease-in-out infinite' }} />
        <div className="absolute -bottom-52 left-1/3 w-[620px] h-[620px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(227,160,24,0.28) 0%, rgba(227,160,24,0) 70%)', animation: 'hrGlow 13s ease-in-out infinite' }} />
      </div>

      {/* 3D floor grid */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[42vh] opacity-40"
        style={{
          transform: 'perspective(600px) rotateX(64deg)',
          transformOrigin: 'bottom center',
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0))',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0))',
        }}
      />

      {/* top bar */}
      <div className="relative z-20 flex items-center justify-between gap-3 px-5 sm:px-10 pt-5 sm:pt-7">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.35)]">
            <img src={`${import.meta.env.BASE_URL}hr-logo.png`} alt="HR" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
          </div>
          <span className="hidden sm:inline text-white/85 font-extrabold text-sm tracking-wide">
            {t(copy.platformLine, lang)}
          </span>
        </div>
        <button
          type="button"
          onClick={onToggleLang}
          className="h-9 px-3.5 rounded-xl bg-white/10 backdrop-blur border border-white/25 text-white font-extrabold text-xs flex items-center gap-1.5 hover:bg-white/20 cursor-pointer"
        >
          <Languages className="w-4 h-4" />
          {t(UI_COPY.langToggle, lang)}
        </button>
      </div>

      {/* hero */}
      <div className="relative z-10 flex-1 w-full max-w-[1240px] mx-auto px-5 sm:px-10 py-8 sm:py-10 grid lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 lg:gap-6">

        {/* text side */}
        <div className="text-center lg:text-start order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1.5 text-[11px] sm:text-xs font-extrabold text-[#ffd9ec]">
            <Sparkles className="w-3.5 h-3.5 text-[#e3a018]" />
            {t(copy.kicker, lang)}
          </div>

          <h1 className="mt-4 text-3xl sm:text-5xl lg:text-[56px] leading-[1.15] font-black text-white drop-shadow-[0_6px_20px_rgba(0,0,0,0.45)]">
            {t(copy.title, lang)}
          </h1>

          <p className="mt-3 text-base sm:text-xl font-extrabold text-[#ffd9ec]">
            {t(copy.subject, lang)}
          </p>
          <p className="mt-1.5 text-sm sm:text-base font-bold text-white/75">
            {t(copy.termLine, lang)}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-[11px] sm:text-xs font-extrabold">
            <span className="rounded-lg bg-white/10 border border-white/15 px-2.5 py-1.5 text-white/85">
              {lessonsCount} {t(copy.statLessons, lang)}
            </span>
            <span className="rounded-lg bg-white/10 border border-white/15 px-2.5 py-1.5 text-white/85">
              {gamesCount} {t(copy.statGames, lang)}
            </span>
            <span className="rounded-lg bg-white/10 border border-white/15 px-2.5 py-1.5 text-white/85">
              {examsCount} {t(copy.statExams, lang)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleEnter}
            className="mt-7 inline-flex items-center gap-3 h-14 sm:h-16 px-7 sm:px-9 rounded-2xl text-white font-black text-base sm:text-lg cursor-pointer transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #d92662 0%, #c2207f 45%, #7c52aa 100%)',
              boxShadow: '0 8px 0 rgba(74,17,52,0.65), 0 14px 30px rgba(194,32,127,0.35)',
            }}
          >
            {t(copy.cta, lang)}
            <EnterArrow className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <p className="mt-4 text-[11px] sm:text-xs font-bold text-white/50">
            {t(copy.hint, lang)}
          </p>
        </div>

        {/* 3D hero side */}
        <div className="order-1 lg:order-2 flex items-center justify-center">
          <div className="hr-scene relative w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] lg:w-[440px] lg:h-[440px]">
            {/* back panels (depth layers, mostly edges visible) */}
            <div aria-hidden className="hr-layer absolute inset-[6%] rounded-[38px]"
              style={{
                background: 'linear-gradient(150deg, rgba(0,150,204,0.85), rgba(0,90,140,0.35))',
                transform: 'translate3d(-30px, 22px, -140px) rotateY(24deg) rotateX(9deg)',
                boxShadow: '0 24px 50px rgba(0,0,0,0.35)',
                opacity: 0.55,
              }}
            />
            <div aria-hidden className="hr-layer absolute inset-[6%] rounded-[38px]"
              style={{
                background: 'linear-gradient(150deg, rgba(227,160,24,0.85), rgba(217,38,98,0.35))',
                transform: 'translate3d(28px, -20px, -110px) rotateY(-22deg) rotateX(-7deg)',
                boxShadow: '0 24px 50px rgba(0,0,0,0.35)',
                opacity: 0.5,
              }}
            />

            {/* main card = a lit 3D stage */}
            <div className="hr-layer absolute inset-0 rounded-[34px] overflow-hidden flex flex-col items-center justify-center gap-3 sm:gap-4"
              style={{
                background: 'linear-gradient(165deg, #3a2350 0%, #2b1738 55%, #22112c 100%)',
                border: '1px solid rgba(255,255,255,0.28)',
                boxShadow: '0 34px 70px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.35)',
                transform: 'translateZ(30px)',
                animation: 'hrFloat 7s ease-in-out infinite',
              }}
            >
              {/* stage glow */}
              <div aria-hidden className="absolute -top-1/3 left-1/2 -translate-x-1/2 w-[80%] h-[70%] rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(194,32,127,0.55) 0%, rgba(194,32,127,0) 70%)' }} />
              {/* stage floor grid */}
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-[45%] opacity-35"
                style={{
                  transform: 'perspective(320px) rotateX(62deg)',
                  transformOrigin: 'bottom center',
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.22) 1px, transparent 1px)',
                  backgroundSize: '26px 26px',
                  maskImage: 'linear-gradient(to top, rgba(0,0,0,0.95), rgba(0,0,0,0))',
                  WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.95), rgba(0,0,0,0))',
                }}
              />
              {/* small shapes on the stage */}
              <div aria-hidden className="absolute top-[9%] start-[13%] w-5 h-5 rounded-lg"
                style={{ background: 'linear-gradient(140deg,#00c2a8,#0096cc)', boxShadow: '0 6px 14px rgba(0,0,0,0.35)', animation: 'hrOrbitA 8s ease-in-out infinite' }} />
              <div aria-hidden className="absolute top-[11%] end-[15%] w-4 h-4 rounded-md"
                style={{ background: 'linear-gradient(140deg,#e3a018,#d92662)', boxShadow: '0 6px 14px rgba(0,0,0,0.35)', animation: 'hrOrbitB 9s ease-in-out infinite' }} />

              <div className="relative w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-3xl bg-white flex items-center justify-center shadow-[0_18px_44px_rgba(0,0,0,0.5)]">
                <img src={`${import.meta.env.BASE_URL}hr-logo.png`} alt="HR" className="w-[70%] h-[70%] object-contain" />
              </div>
              <div className="relative text-center px-4">
                <p className="text-white font-black text-sm sm:text-base">{t(copy.heroTitle, lang)}</p>
                <p className="text-white/70 font-bold text-[10px] sm:text-xs mt-1">{t(copy.heroSub, lang)}</p>
              </div>
            </div>

            {/* floating cubes */}
            <div aria-hidden className="hr-layer absolute -top-4 start-2 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl"
              style={{
                background: 'linear-gradient(140deg,#c2207f,#7c52aa)',
                boxShadow: '0 12px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.5)',
                animation: 'hrOrbitA 9s ease-in-out infinite',
              }}
            />
            <div aria-hidden className="hr-layer absolute -bottom-2 end-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl"
              style={{
                background: 'linear-gradient(140deg,#0096cc,#00c2a8)',
                boxShadow: '0 12px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.5)',
                animation: 'hrOrbitB 8s ease-in-out infinite',
              }}
            />
            <div aria-hidden className="hr-layer absolute top-1/3 -end-5 w-8 h-8 rounded-lg"
              style={{
                background: 'linear-gradient(140deg,#e3a018,#d92662)',
                boxShadow: '0 10px 20px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.5)',
                animation: 'hrFloatSlow 6s ease-in-out infinite',
              }}
            />
          </div>
        </div>
      </div>

      {/* footer with copyright line */}
      <footer className="relative z-20 border-t border-white/15 py-3.5 px-4 sm:px-6">
        <div className="max-w-[1240px] mx-auto text-center">
          <p dir="ltr" className="text-[11px] font-bold text-white/60">
            {t(UI_COPY.footer.copyright, lang)}
          </p>
        </div>
      </footer>
    </div>
  );
}
