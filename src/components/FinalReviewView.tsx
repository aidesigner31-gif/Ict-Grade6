import { useMemo, useState } from 'react';
import { CheckCircle2, FileDown, XCircle } from 'lucide-react';
import { Language } from '../types/academy';
import { REVIEW_MCQ, REVIEW_TF } from '../data/finalReview';
import { displayOrder, nextOptionOrders, nextOrder, randomOrder } from '../utils/shuffle';

interface FinalReviewViewProps {
  lang: Language;
  onSfx?: (type: 'ok' | 'bad' | 'click') => void;
}

const LETTERS = ['أ', 'ب', 'ج', 'د'];

const COPY = {
  title: { ar: 'المراجعة النهائية', en: 'Final Review' },
  sub: {
    ar: 'مراجعة الترم الأول — الصف السادس — تكنولوجيا المعلومات والاتصالات',
    en: 'First-term review — Grade 6 — Information & Communication Technology',
  },
  tabTf: { ar: 'صح / خطأ', en: 'True / False' },
  tabMcq: { ar: 'اختيار من متعدد', en: 'Multiple choice' },
  tfIntro: { ar: 'ضع علامة صح أو خطأ', en: 'Mark ✔ for true or ✘ for false' },
  mcqIntro: { ar: 'اختر الإجابة الصحيحة مما يلي:', en: 'Choose the correct answer:' },
  true: { ar: 'صح', en: 'True' },
  false: { ar: 'خطأ', en: 'False' },
  correctAnswer: { ar: 'الإجابة الصحيحة', en: 'Correct answer' },
  correct: { ar: 'إجابة صحيحة', en: 'Correct' },
  wrong: { ar: 'إجابة غير صحيحة', en: 'Not correct' },
  answered: { ar: 'تمت الإجابة', en: 'Answered' },
  right: { ar: 'صحيحة', en: 'correct' },
  reset: { ar: 'إعادة المحاولة', en: 'Try again' },
  showAll: { ar: 'إظهار كل الإجابات', en: 'Show all answers' },
  downloadQ: { ar: 'تحميل ملف الأسئلة', en: 'Download questions PDF' },
  downloadA: { ar: 'تحميل ملف الإجابة', en: 'Download answers PDF' },
  printHint: { ar: 'ملفان جاهزان للطباعة على ورق A4', en: 'Two ready A4 PDF files' },
};

function t(x: { ar: string; en: string }, lang: Language) {
  return x[lang];
}

function buildPrintable(withAnswers: boolean, lang: Language = 'ar') {
  const ar = lang === 'ar';
  const letters = ar ? LETTERS : ['A', 'B', 'C', 'D'];
  const rows: string[] = [];
  rows.push(`<h1>${ar ? 'المراجعة النهائية' : 'Final Review'}</h1>`);
  rows.push(`<p class="sub">${ar ? 'مراجعة الترم الأول — الصف السادس — تكنولوجيا المعلومات والاتصالات' : 'First-term review — Grade 6 — Information & Communication Technology'}</p>`);
  rows.push(`<h2 class="tfhead">${ar ? 'ضع علامة صح أو خطأ' : 'Mark ✔ for true or ✘ for false'}</h2>`);
  rows.push('<ul class="tf">');
  for (const item of REVIEW_TF) {
    const mark = withAnswers ? `<span class="ans">${item.answer ? '✔' : '✘'}</span>` : '<span class="ans blank">(&nbsp;&nbsp;&nbsp;)</span>';
    const body = ar ? item.text : item.en;
    rows.push(`<li><span class="num">${item.n}-</span><span class="body">${body} ${mark}</span></li>`);
  }
  rows.push('</ul>');
  rows.push(`<h2>${t(COPY.mcqIntro, lang)}</h2>`);
  rows.push('<ul class="mcq">');
  for (const item of REVIEW_MCQ) {
    const opts = (ar ? item.opts : item.optsEn)
      .map((o, i) => `<div class="opt${withAnswers && i === item.answer ? ' right' : ''}">${letters[i]} - ${o}</div>`)
      .join('');
    rows.push(`<li><span class="num">${item.n}-</span><span class="body"><div class="q">${ar ? item.q : item.en}</div>${opts}</span></li>`);
  }
  rows.push('</ul>');
  return `<!doctype html><html lang="${lang}" dir="${ar ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><title>${ar ? 'المراجعة النهائية' : 'Final Review'}</title>
<style>
  @page { size: A4; margin: 16mm 14mm 26mm; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body { font-family: ${ar ? '"Cairo", "Segoe UI", Tahoma, sans-serif' : '"Segoe UI", Arial, Helvetica, sans-serif'}; color: #111; background: #fff; margin: 0; font-size: 12pt; line-height: 1.7; }
  h1 { font-size: 20pt; text-align: center; margin: 0 0 4px; }
  .sub { text-align: center; font-size: 10.5pt; color: #333; margin: 0 0 14px; }
  h2 { font-size: 14pt; margin: 16px 0 6px; padding-bottom: 3px; }
  h2::after { content: ''; display: block; width: 45%; margin: 5px auto 0; border-bottom: 1.4pt solid #0f8a5f; }
  h2.tfhead { font-weight: 700; margin: 16px 0 12px; padding-bottom: 5px; border-bottom: 1.6pt solid #0f8a5f; }
  h2.tfhead::after { display: none; }
  ul { list-style: none; padding: 0; margin: 0 0 8px; }
  li { margin-bottom: 7px; page-break-inside: avoid; }
  .tf li { font-size: 11.5pt; }
  .tf li, .mcq li { display: flex; gap: 9px; align-items: flex-start; }
  .num { flex: 0 0 auto; direction: ltr; font-weight: 700; }
  .body { flex: 1 1 auto; min-width: 0; }
  .ans { font-weight: 700; }
  .ans.blank { letter-spacing: 2px; }
  .q { font-weight: 700; margin-bottom: 3px; }
  .opt { padding-inline-start: 1.2em; }
  .opt.right { font-weight: 700; text-decoration: underline; }
  @media print { body { -webkit-print-color-adjust: exact; } }
</style></head><body>${rows.join('')}</body></html>`;
}

(window as unknown as { __buildReviewPrintable?: (w: boolean, lang: Language) => string }).__buildReviewPrintable = buildPrintable;

export function FinalReviewView({ lang, onSfx }: FinalReviewViewProps) {
  const [tab, setTab] = useState<'tf' | 'mcq'>('tf');
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [revealAll, setRevealAll] = useState(false);
  // خلط لكل محاولة: ترتيب الأسئلة + ترتيب الاختيارات، والتصحيح على فهرس الداتا
  const [tfOrder, setTfOrder] = useState<number[]>(() => randomOrder(REVIEW_TF.length));
  const [mcqOrder, setMcqOrder] = useState<number[]>(() => randomOrder(REVIEW_MCQ.length));
  const [mcqOptionOrders, setMcqOptionOrders] = useState<Record<number, number[]>>(() =>
    nextOptionOrders(REVIEW_MCQ.map((item) => (item.opts?.length ?? 0)))
  );

  const stats = useMemo(() => {
    let answered = 0;
    let right = 0;
    for (const item of REVIEW_TF) {
      const v = picked[`tf-${item.n}`];
      if (v === undefined) continue;
      answered += 1;
      if ((v === 0) === item.answer) right += 1;
    }
    for (const item of REVIEW_MCQ) {
      const v = picked[`mcq-${item.n}`];
      if (v === undefined) continue;
      answered += 1;
      if (v === item.answer) right += 1;
    }
    return { answered, right };
  }, [picked]);

  const choose = (key: string, value: number) => {
    setPicked((prev) => (prev[key] === value ? prev : { ...prev, [key]: value }));
    onSfx?.('click');
  };

  const btn = 'h-10 px-3 rounded-xl border-2 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer transition-all';

  return (
    <div className="space-y-4">
      <section className="rounded-3xl border-2 border-[#2e1a28]/10 bg-white p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg sm:text-2xl font-black text-[#2e1a28]">{t(COPY.title, lang)}</h2>
            <p className="text-xs sm:text-sm font-bold text-[#6e527a] mt-1">{t(COPY.sub, lang)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href={`review-answers-${lang}.pdf`} download className={`${btn} bg-[#7c52aa] text-white border-[#7c52aa]`}>
              <FileDown className="w-4 h-4" /> {t(COPY.downloadA, lang)}
            </a>
            <a href={`review-questions-${lang}.pdf`} download className={`${btn} bg-white text-[#2e1a28] border-[#2e1a28]/15`}>
              <FileDown className="w-4 h-4" /> {t(COPY.downloadQ, lang)}
            </a>
          </div>
        </div>
        <p className="text-[11px] font-bold text-[#8c6b80] mt-2">{t(COPY.printHint, lang)}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-extrabold">
          <span className="px-3 py-1.5 rounded-xl bg-[#f8eef8] border border-[#2e1a28]/10 text-[#5e4656]">
            {t(COPY.answered, lang)}: {stats.answered} / {REVIEW_TF.length + REVIEW_MCQ.length}
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-[#e6f7f0] border border-[#0f8a5f]/30 text-[#0f8a5f]">
            {t(COPY.right, lang)}: {stats.right}
          </span>
          <button
            type="button"
            onClick={() => {
              setPicked({});
              setRevealAll(false);
              setTfOrder((prev) => nextOrder(REVIEW_TF.length, prev));
              setMcqOrder((prev) => nextOrder(REVIEW_MCQ.length, prev));
              setMcqOptionOrders((prev) =>
                nextOptionOrders(REVIEW_MCQ.map((item) => (item.opts?.length ?? 0)), prev)
              );
            }}
            className={`${btn} bg-white text-[#5e4656] border-[#2e1a28]/15`}
          >
            {t(COPY.reset, lang)}
          </button>
          <button type="button" onClick={() => setRevealAll((v) => !v)} className={`${btn} bg-[#fff6d6] text-[#6b4700] border-[#e3a018]/60`}>
            {t(COPY.showAll, lang)}
          </button>
        </div>
      </section>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('tf')}
          className={`h-10 px-4 rounded-xl text-xs sm:text-sm font-extrabold border-2 cursor-pointer ${tab === 'tf' ? 'bg-[#0096cc] text-white border-[#0096cc]' : 'bg-white text-[#2e1a28] border-[#2e1a28]/10'}`}
        >
          {t(COPY.tabTf, lang)} ({REVIEW_TF.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('mcq')}
          className={`h-10 px-4 rounded-xl text-xs sm:text-sm font-extrabold border-2 cursor-pointer ${tab === 'mcq' ? 'bg-[#c2207f] text-white border-[#c2207f]' : 'bg-white text-[#2e1a28] border-[#2e1a28]/10'}`}
        >
          {t(COPY.tabMcq, lang)} ({REVIEW_MCQ.length})
        </button>
      </div>

      {tab === 'tf' && (
        <section className="rounded-3xl border-2 border-[#2e1a28]/10 bg-white p-4 sm:p-5 space-y-3">
          <p className="text-sm font-black text-[#2e1a28] pb-2 border-b-2 border-[#0f8a5f]">{t(COPY.tfIntro, lang)}</p>
          <ol className="space-y-2.5">
            {displayOrder(tfOrder, REVIEW_TF.length).map((itemIdx, pos) => {
              const item = REVIEW_TF[itemIdx];
              const key = `tf-${item.n}`;
              const pickedValue = picked[key];
              const answered = pickedValue !== undefined;
              const correctValue = item.answer ? 0 : 1;
              const isRight = answered && pickedValue === correctValue;
              const show = revealAll || answered;
              return (
                <li key={item.n} className="rounded-2xl border border-[#2e1a28]/10 p-3">
                  <div className="flex gap-2 items-start">
                    <span className="shrink-0 w-7 h-7 rounded-lg bg-[#f8eef8] text-[#7c52aa] text-xs font-black flex items-center justify-center">{pos + 1}</span>
                    <p className="text-sm font-bold text-[#2e1a28] leading-relaxed flex-1">{lang === 'ar' ? item.text : item.en}</p>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {[0, 1].map((v) => {
                      const label = v === 0 ? t(COPY.true, lang) : t(COPY.false, lang);
                      const selected = pickedValue === v;
                      const correct = show && v === correctValue;
                      const wrong = selected && show && v !== correctValue;
                      return (
                        <button
                          key={v}
                          type="button"
                          onClick={() => choose(key, v)}
                          className={`h-8 px-3 rounded-lg text-xs font-extrabold border-2 cursor-pointer ${
                            correct
                              ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]'
                              : wrong
                                ? 'bg-[#fde8ee] border-[#d92662] text-[#d92662]'
                                : selected
                                  ? 'bg-[#f8eef8] border-[#7c52aa] text-[#7c52aa]'
                                  : 'bg-white border-[#2e1a28]/15 text-[#5e4656]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                    {answered && (
                      <span className={`text-[11px] font-extrabold flex items-center gap-1 ${isRight ? 'text-[#0f8a5f]' : 'text-[#d92662]'}`}>
                        {isRight ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                        {isRight ? t(COPY.correct, lang) : `${t(COPY.correctAnswer, lang)}: ${item.answer ? t(COPY.true, lang) : t(COPY.false, lang)}`}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {tab === 'mcq' && (
        <section className="rounded-3xl border-2 border-[#2e1a28]/10 bg-white p-4 sm:p-5 space-y-3">
          <p className="text-sm font-black text-[#2e1a28]">{t(COPY.mcqIntro, lang)}</p>
          <ol className="space-y-2.5">
            {displayOrder(mcqOrder, REVIEW_MCQ.length).map((itemIdx, pos) => {
              const item = REVIEW_MCQ[itemIdx];
              const key = `mcq-${item.n}`;
              const pickedValue = picked[key];
              const answered = pickedValue !== undefined;
              const isRight = answered && pickedValue === item.answer;
              const show = revealAll || answered;
              const itemOpts = lang === 'ar' ? item.opts : item.optsEn;
              const optOrder = displayOrder(mcqOptionOrders[item.n], itemOpts.length);
              return (
                <li key={item.n} className="rounded-2xl border border-[#2e1a28]/10 p-3">
                  <div className="flex gap-2 items-start">
                    <span className="shrink-0 w-7 h-7 rounded-lg bg-[#fdeaf3] text-[#c2207f] text-xs font-black flex items-center justify-center">{pos + 1}</span>
                    <p className="text-sm font-bold text-[#2e1a28] leading-relaxed flex-1">{lang === 'ar' ? item.q : item.en}</p>
                  </div>
                  <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {optOrder.map((i, letterPos) => {
                      const opt = itemOpts[i];
                      const selected = pickedValue === i;
                      const correct = show && i === item.answer;
                      const wrong = selected && show && i !== item.answer;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => choose(key, i)}
                          className={`text-start rounded-xl border-2 px-3 py-2 text-xs font-bold cursor-pointer ${
                            correct
                              ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f5f45]'
                              : wrong
                                ? 'bg-[#fde8ee] border-[#d92662] text-[#a51b4c]'
                                : selected
                                  ? 'bg-[#f8eef8] border-[#7c52aa] text-[#4c2f6b]'
                                  : 'bg-white border-[#2e1a28]/12 text-[#3f2a44]'
                          }`}
                        >
                          <span className="font-black">{LETTERS[letterPos]} - </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className={`mt-2 text-[11px] font-extrabold flex items-center gap-1 ${isRight ? 'text-[#0f8a5f]' : 'text-[#d92662]'}`}>
                      {isRight ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {isRight
                        ? t(COPY.correct, lang)
                        : `${t(COPY.correctAnswer, lang)}: ${LETTERS[Math.max(0, optOrder.indexOf(item.answer))]} - ${itemOpts[item.answer]}`}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </div>
  );
}
