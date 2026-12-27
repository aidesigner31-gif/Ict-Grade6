import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookMarked,
  CheckCircle2,
  Clock,
  FileCheck2,
  GraduationCap,
  RotateCcw,
  Search,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ExamCategory, ExamPaper, ExamScoreRecord, GlossaryItem, Language } from '../types/academy';
import { UI_COPY, t } from '../data/translations';
import { displayOrder, nextOptionOrders, nextOrder } from '../utils/shuffle';

interface FinalExamsViewProps {
  lang: Language;
  exams: ExamPaper[];
  glossary: GlossaryItem[];
  examScores: Record<string, ExamScoreRecord>;
  onCompleteExam: (examId: string, score: number, total: number) => void;
  onSfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
}

type ExamsTab = 'exams' | 'glossary';

export function FinalExamsView({
  lang,
  exams,
  glossary,
  examScores,
  onCompleteExam,
  onSfx,
}: FinalExamsViewProps) {
  const [tab, setTab] = useState<ExamsTab>('exams');
  const [category, setCategory] = useState<'all' | ExamCategory>('all');
  const [activeExamId, setActiveExamId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  // خلط الأسئلة والاختيارات: كل محاولة بترتيب مختلف، والتصحيح على الفهرس الأصلي
  const [questionOrder, setQuestionOrder] = useState<number[]>([]);
  const [optionOrders, setOptionOrders] = useState<Record<number, number[]>>({});

  // Glossary state
  const [searchQuery, setSearchQuery] = useState('');
  const [glossaryUnit, setGlossaryUnit] = useState<'all' | 1 | 2>('all');

  const activeExam = useMemo(
    () => exams.find((e) => e.id === activeExamId) ?? null,
    [exams, activeExamId]
  );

  useEffect(() => {
    if (!activeExam || submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeExam, submitted]);

  const startExam = (exam: ExamPaper) => {
    onSfx('click');
    setActiveExamId(exam.id);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(exam.durationMinutes * 60);
    setQuestionOrder((prev) => nextOrder(exam.questions.length, prev));
    setOptionOrders((prev) => nextOptionOrders(exam.questions.map((q) => q.opts.length), prev));
  };

  const handleSubmit = () => {
    if (!activeExam || submitted) return;
    const score = activeExam.questions.filter((q, idx) => answers[idx] === q.ans).length;
    setSubmitted(true);
    onCompleteExam(activeExam.id, score, activeExam.questions.length);
    onSfx(score / activeExam.questions.length >= 0.6 ? 'win' : 'ok');
  };

  const filteredExams = useMemo(() => {
    if (category === 'all') return exams;
    return exams.filter((e) => e.category === category);
  }, [exams, category]);

  const filteredGlossary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return glossary.filter((item) => {
      if (glossaryUnit !== 'all' && item.unit !== glossaryUnit) return false;
      if (!q) return true;
      return (
        item.term.ar.toLowerCase().includes(q) ||
        item.term.en.toLowerCase().includes(q) ||
        item.def.ar.toLowerCase().includes(q) ||
        item.def.en.toLowerCase().includes(q)
      );
    });
  }, [glossary, searchQuery, glossaryUnit]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const isRtl = lang === 'ar';

  if (activeExam) {
    const answeredCount = Object.keys(answers).length;
    const total = activeExam.questions.length;
    const score = submitted
      ? activeExam.questions.filter((q, idx) => answers[idx] === q.ans).length
      : 0;
    const pct = submitted ? Math.round((score / total) * 100) : 0;
    const gradeMsg =
      pct >= 90
        ? UI_COPY.exams.excellent
        : pct >= 75
          ? UI_COPY.exams.veryGood
          : pct >= 55
            ? UI_COPY.exams.good
            : UI_COPY.exams.needsReview;

    return (
      <div className="space-y-5">
        {/* Runner Header */}
        <div className="sticker-card-grape p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => {
                onSfx('click');
                setActiveExamId(null);
              }}
              className="text-xs font-extrabold text-[#7c52aa] hover:text-[#c2207f] flex items-center gap-1 cursor-pointer mb-1"
            >
              {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
              {t(UI_COPY.exams.backToList, lang)}
            </button>
            <h2 className="text-xl sm:text-2xl font-black text-[#2e1a28]">
              {t(activeExam.title, lang)}
            </h2>
            <p className="text-xs font-bold text-[#5e4656]">{t(activeExam.subtitle, lang)}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 rounded-xl bg-[#f8eef8] border-2 border-[#7c52aa]/25 text-xs font-extrabold text-[#2e1a28] flex items-center gap-1.5 tabular-nums">
              <FileCheck2 className="w-4 h-4 text-[#c2207f]" />
              {t(UI_COPY.exams.answeredLabel, lang)}: {answeredCount}/{total}
            </div>
            <div
              className={`px-3.5 py-2 rounded-xl border-2 text-xs font-extrabold flex items-center gap-1.5 tabular-nums ${
                secondsLeft < 60 && !submitted
                  ? 'bg-[#fdebf0] border-[#d92662] text-[#d92662]'
                  : 'bg-[#f0f9ff] border-[#0096cc]/30 text-[#0073a1]'
              }`}
            >
              <Clock className="w-4 h-4" />
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </div>
          </div>
        </div>

        {/* Result Banner */}
        {submitted && (
          <div className="sticker-card p-5 sm:p-6 bg-gradient-to-r from-[#fff5fb] via-[#f8f3ff] to-[#f0faff] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#c2207f] text-white flex items-center justify-center shrink-0">
                <Trophy className="w-7 h-7" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-[#2e1a28] tabular-nums">
                  {score} / {total} ({pct}%)
                </div>
                <div className="text-sm font-extrabold text-[#7c52aa]">{t(gradeMsg, lang)}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => startExam(activeExam)}
                className="px-4 py-2.5 rounded-xl bg-[#0096cc] text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                {t(UI_COPY.exams.retakeExam, lang)}
              </button>
              <button
                type="button"
                onClick={() => {
                  onSfx('click');
                  setActiveExamId(null);
                }}
                className="px-4 py-2.5 rounded-xl bg-[#f8eef8] border-2 border-[#2e1a28]/15 text-[#2e1a28] text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                {t(UI_COPY.exams.backToList, lang)}
              </button>
            </div>
          </div>
        )}

        {/* Questions List */}
        <div className="space-y-4">
          {submitted && (
            <h3 className="text-lg font-black text-[#2e1a28]">
              {t(UI_COPY.exams.reviewTitle, lang)}
            </h3>
          )}
          {displayOrder(questionOrder, activeExam.questions.length).map((idx, pos) => {
            const q = activeExam.questions[idx];
            const picked = answers[idx];
            const isCorrect = picked === q.ans;
            return (
              <div
                key={idx}
                className={`sticker-card p-4 sm:p-5 space-y-3 ${
                  submitted
                    ? isCorrect
                      ? 'border-[#0f8a5f]/50'
                      : 'border-[#d92662]/50'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                  <span className="text-[#7c52aa]">
                    #{pos + 1} · {q.type === 'tf' ? (lang === 'ar' ? 'صح أم خطأ' : 'True / False') : (lang === 'ar' ? 'اختيار من متعدد' : 'MCQ')}
                  </span>
                  {submitted && (
                    <span className={isCorrect ? 'text-[#0f8a5f]' : 'text-[#d92662]'}>
                      {isCorrect ? t(UI_COPY.lesson.correctMsg, lang) : t(UI_COPY.lesson.wrongMsg, lang)}
                    </span>
                  )}
                </div>

                <p className="font-extrabold text-sm sm:text-base text-[#2e1a28]">{t(q.q, lang)}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {displayOrder(optionOrders[idx], q.opts.length).map((oIdx) => {
                    const opt = q.opts[oIdx];
                    const isPicked = picked === oIdx;
                    const isRight = q.ans === oIdx;
                    let cls = 'bg-[#fef7ff] border-[#2e1a28]/15 text-[#2e1a28] hover:border-[#c2207f]';
                    if (!submitted && isPicked) {
                      cls = 'bg-[#c2207f] border-[#c2207f] text-white';
                    } else if (submitted) {
                      if (isRight) cls = 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]';
                      else if (isPicked) cls = 'bg-[#fdebf0] border-[#d92662] text-[#d92662]';
                      else cls = 'bg-[#f8f5f8] border-[#2e1a28]/10 text-[#6e527a] opacity-75';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => {
                          onSfx('click');
                          setAnswers((prev) => ({ ...prev, [idx]: oIdx }));
                        }}
                        className={`text-start px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-extrabold flex items-center justify-between gap-2 transition-all ${cls} ${submitted ? 'cursor-default' : 'cursor-pointer'}`}
                      >
                        <span>{t(opt, lang)}</span>
                        {submitted && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                        {submitted && isPicked && !isRight && <XCircle className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="rounded-xl bg-[#f8eef8] px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#2e1a28] space-y-1">
                    <div>
                      <span className="text-[#0f8a5f]">{t(UI_COPY.exams.modelAnswer, lang)}:</span>{' '}
                      {t(q.opts[q.ans], lang)} ·{' '}
                      <span className="text-[#7c52aa]">{t(UI_COPY.exams.yourAnswer, lang)}:</span>{' '}
                      {picked !== undefined ? t(q.opts[picked], lang) : t(UI_COPY.exams.notAnswered, lang)}
                    </div>
                    <div className="text-[#473241]">{t(q.exp, lang)}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!submitted && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={handleSubmit}
              className="px-8 py-3.5 rounded-2xl bg-[#c2207f] text-white font-black text-base shadow-[0_4px_0_rgba(46,26,40,0.2)] hover:opacity-95 cursor-pointer flex items-center gap-2"
            >
              <FileCheck2 className="w-5 h-5" />
              {t(UI_COPY.exams.submitExam, lang)}
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="sticker-card-grape p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-[#e3a018] text-[#2e1a28] flex items-center justify-center shrink-0 shadow-[0_4px_0_rgba(46,26,40,0.18)]">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#2e1a28]">
              {t(UI_COPY.exams.title, lang)}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[#5e4656] mt-1">
              {t(UI_COPY.exams.sub, lang)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 bg-[#f8eef8] p-1.5 rounded-2xl border-2 border-[#2e1a28]/10">
          <button
            type="button"
            onClick={() => {
              onSfx('click');
              setTab('exams');
            }}
            className={`px-4 py-2 rounded-xl font-extrabold text-xs sm:text-sm whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              tab === 'exams'
                ? 'bg-[#c2207f] text-white shadow-[0_3px_0_rgba(46,26,40,0.16)]'
                : 'text-[#2e1a28] hover:bg-white'
            }`}
          >
            <FileCheck2 className="w-4 h-4" />
            {t(UI_COPY.exams.tabExams, lang)}
          </button>
          <button
            type="button"
            onClick={() => {
              onSfx('click');
              setTab('glossary');
            }}
            className={`px-4 py-2 rounded-xl font-extrabold text-xs sm:text-sm whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              tab === 'glossary'
                ? 'bg-[#0096cc] text-white shadow-[0_3px_0_rgba(46,26,40,0.16)]'
                : 'text-[#2e1a28] hover:bg-white'
            }`}
          >
            <BookMarked className="w-4 h-4" />
            {t(UI_COPY.exams.tabGlossary, lang)}
          </button>
        </div>
      </div>

      {tab === 'exams' ? (
        <>
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {([
              { id: 'all' as const, label: UI_COPY.exams.filterAll },
              { id: 'monthly' as const, label: UI_COPY.exams.filterMonthly },
              { id: 'unit' as const, label: UI_COPY.exams.filterUnit },
              { id: 'final' as const, label: UI_COPY.exams.filterFinal },
            ]).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSfx('click');
                  setCategory(item.id);
                }}
                className={`px-4 py-2 rounded-xl font-extrabold text-xs sm:text-sm border-2 whitespace-nowrap cursor-pointer ${
                  category === item.id
                    ? 'bg-[#7c52aa] border-[#7c52aa] text-white shadow-[0_3px_0_rgba(46,26,40,0.16)]'
                    : 'bg-white border-[#2e1a28]/12 text-[#2e1a28] hover:border-[#7c52aa]'
                }`}
              >
                {t(item.label, lang)}
              </button>
            ))}
          </div>

          {/* Exam Papers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredExams.map((exam) => {
              const best = examScores[exam.id];
              const badgeColor =
                exam.category === 'final'
                  ? 'text-[#c2207f]'
                  : exam.category === 'unit'
                    ? 'text-[#0073a1]'
                    : 'text-[#7c52aa]';

              return (
                <div
                  key={exam.id}
                  className="sticker-card p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5 transition-transform"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                      <span className={badgeColor}>{t(exam.source, lang)}</span>
                      <span className="text-[#5e4656] tabular-nums">
                        {exam.questions.length} {t(UI_COPY.exams.questionsCount, lang)} · {exam.durationMinutes} {t(UI_COPY.exams.minutesCount, lang)}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-[#2e1a28] leading-snug">
                      {t(exam.title, lang)}
                    </h3>
                    <p className="text-xs font-semibold text-[#5e4656] leading-relaxed">
                      {t(exam.subtitle, lang)}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-[#2e1a28]/10">
                    {best && (
                      <div className="flex items-center justify-between text-xs font-extrabold text-[#0f8a5f]">
                        <span className="flex items-center gap-1">
                          <Award className="w-4 h-4" />
                          {t(UI_COPY.exams.bestScore, lang)}
                        </span>
                        <span className="tabular-nums">
                          {best.score}/{best.total} ({best.pct}%)
                        </span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => startExam(exam)}
                      className="w-full py-2.5 rounded-xl bg-[#c2207f] text-white font-extrabold text-sm shadow-[0_3px_0_rgba(46,26,40,0.18)] hover:opacity-95 cursor-pointer flex items-center justify-center gap-2"
                    >
                      <FileCheck2 className="w-4 h-4" />
                      {t(best ? UI_COPY.exams.retakeExam : UI_COPY.exams.startExam, lang)}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* Glossary Tab */
        <div className="sticker-card-sky p-5 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#0073a1] absolute top-1/2 -translate-y-1/2 start-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(UI_COPY.exams.searchGlossary, lang)}
                className="w-full h-11 ps-9 pe-3 rounded-xl bg-white border-2 border-[#0096cc]/30 font-semibold text-sm text-[#2e1a28] focus:outline-none focus:border-[#0096cc]"
              />
            </div>

            <div className="flex gap-2">
              {([
                { id: 'all' as const, label: { ar: 'كل الوحدات', en: 'All Units' } },
                { id: 1 as const, label: { ar: 'الوحدة 1', en: 'Unit 1' } },
                { id: 2 as const, label: { ar: 'الوحدة 2', en: 'Unit 2' } },
              ]).map((u) => (
                <button
                  key={String(u.id)}
                  type="button"
                  onClick={() => {
                    onSfx('click');
                    setGlossaryUnit(u.id);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                    glossaryUnit === u.id
                      ? 'bg-[#0096cc] border-[#0096cc] text-white'
                      : 'bg-white border-[#0096cc]/25 text-[#2e1a28]'
                  }`}
                >
                  {t(u.label, lang)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredGlossary.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#f4fbff] border-2 border-[#0096cc]/20 rounded-2xl p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-black text-sm text-[#c2207f]">{t(item.term, lang)}</h4>
                  <span className="text-[10px] font-extrabold text-[#0073a1] shrink-0">
                    {lang === 'ar' ? `و${item.unit}` : `U${item.unit}`}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#3f2c3a] leading-relaxed">
                  {t(item.def, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
