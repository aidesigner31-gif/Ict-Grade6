import {
  ArrowRight,
  BookOpen,
  Brain,
  ClipboardList,
  Gamepad2,
  GraduationCap,
  Languages,
  MousePointerClick,
  Star,
} from 'lucide-react';
import { Language } from '../types/academy';
import { t } from '../data/translations';

const COPY = {
  title: { ar: 'دليل الاستخدام', en: 'How to use the site' },
  lead: {
    ar: 'خطوات قصيرة تساعدك على استخدام الموقع خطوة بخطوة.',
    en: 'Short steps that show you how to use the site, one step at a time.',
  },
  back: { ar: 'رجوع', en: 'Back' },
  steps: [
    {
      icon: BookOpen,
      color: '#7c52aa',
      title: { ar: '١. اختر الدرس', en: '1. Choose a lesson' },
      lines: {
        ar: ['اضغط «الدروس» من الشريط العلوي.', 'اختر الدرس من القائمة.', 'داخل الدرس تجد الشرح والخريطة والنشاط والأسئلة.'],
        en: ['Tap “Lessons” in the top bar.', 'Pick a lesson from the list.', 'Inside you will find the explanation, the mind map, the activity and questions.'],
      },
    },
    {
      icon: MousePointerClick,
      color: '#0096cc',
      title: { ar: '٢. اقرأ الشرح', en: '2. Read the explanation' },
      lines: {
        ar: ['اقرأ الشرح بهدوء.', 'اضغط على أي عنصر صغير لتعرف معلوماته.', 'عندما تنتهي اضغط «تأكيد إتمام القراءة».'],
        en: ['Read the explanation slowly.', 'Tap any small element to see what it is.', 'When you finish, tap “Confirm you finished reading”.'],
      },
    },
    {
      icon: Brain,
      color: '#c2207f',
      title: { ar: '٣. الخريطة الذهنية', en: '3. The mind map' },
      lines: {
        ar: ['اضغط «الخريطة والنشاط».', 'الخريطة تجمع أفكار الدرس في مكان واحد.', 'جرّب النشاط بعد الخريطة.'],
        en: ['Tap “Mind map and activity”.', 'The mind map gathers the lesson ideas in one place.', 'Try the activity after the map.'],
      },
    },
    {
      icon: Gamepad2,
      color: '#0f8a5f',
      title: { ar: '٤. العب وتعلّم', en: '4. Play and learn' },
      lines: {
        ar: ['اضغط «الألعاب».', 'اختر المستوى: سهل أو متوسط أو متقدم.', 'اضغط «ابدأ اللعب».'],
        en: ['Tap “Games”.', 'Choose the level: easy, medium or advanced.', 'Tap “Start playing”.'],
      },
    },
    {
      icon: GraduationCap,
      color: '#e3a018',
      title: { ar: '٥. امتحن نفسك', en: '5. Test yourself' },
      lines: {
        ar: ['اضغط «الاختبارات النهائية».', 'اختر الاختبار ثم «بدء الاختبار».', 'أجب، وفي النهاية شاهد الإجابة الصحيحة.'],
        en: ['Tap “Final exams”.', 'Choose an exam, then “Start the exam”.', 'Answer, then see the correct answer at the end.'],
      },
    },
    {
      icon: ClipboardList,
      color: '#0f8a5f',
      title: { ar: '٦. راجع قبل الامتحان', en: '6. Revise before the exam' },
      lines: {
        ar: ['اضغط «المراجعة النهائية».', 'اختر «صح / خطأ» أو «اختيار من متعدد».', 'يمكنك تنزيل الورق وطباعته والكتابة عليه.'],
        en: ['Tap “Final review”.', 'Choose “True / False” or “Multiple choice”.', 'You can download the paper, print it and write on it.'],
      },
    },
    {
      icon: Languages,
      color: '#2e1a28',
      title: { ar: '٧. غيّر اللغة', en: '7. Change the language' },
      lines: {
        ar: ['اضغط «English» في الأعلى لتقرأ الموقع بالإنجليزية.', 'اضغط «العربية» لتعود إلى العربية.'],
        en: ['Tap “English” at the top to read the site in English.', 'Tap “العربية” to go back to Arabic.'],
      },
    },
    {
      icon: Star,
      color: '#b87400',
      title: { ar: '٨. النجوم والتقدم', en: '8. Stars and progress' },
      lines: {
        ar: ['كل إجابة صحيحة تجمع نجومًا.', 'نجومك وتقدمك محفوظان على جهازك.', 'لبداية جديدة اضغط «إعادة التعيين».'],
        en: ['Every correct answer earns stars.', 'Your stars and progress are saved on your device.', 'To start again, tap “Reset”.'],
      },
    },
  ],
  backHint: {
    ar: 'اضغط «رجوع» للعودة إلى المكان الذي كنت فيه، أو «دليل الاستخدام» من الأعلى لفتح هذا الدليل في أي وقت.',
    en: 'Tap “Back” to return to where you were, or “How to use” at the top to open this guide at any time.',
  },
};

export function GuideView({ lang, onClose }: { lang: Language; onClose: () => void }) {
  return (
    <div className="max-w-[1000px] mx-auto">
      <div className="bg-white rounded-3xl border-2 border-[#2e1a28]/10 shadow-[0_4px_0_rgba(46,26,40,0.08)] p-5 sm:p-7">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#2e1a28]">{t(COPY.title, lang)}</h2>
            <p className="mt-1 text-sm font-bold text-[#6e527a]">{t(COPY.lead, lang)}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-4 rounded-xl bg-[#2e1a28] text-white font-extrabold text-xs flex items-center gap-1.5 whitespace-nowrap shadow-[0_3px_0_rgba(46,26,40,0.2)] hover:opacity-90 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            {t(COPY.back, lang)}
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {COPY.steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="rounded-2xl border-2 border-[#2e1a28]/10 bg-[#fdf9ff] p-4 flex gap-3"
              >
                <span
                  className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center text-white"
                  style={{ backgroundColor: step.color }}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-black text-[#2e1a28]">{t(step.title, lang)}</h3>
                  <ul className="mt-1.5 space-y-1">
                    {t({ ar: step.lines.ar.join('|'), en: step.lines.en.join('|') }, lang)
                      .split('|')
                      .map((line, i) => (
                        <li key={i} className="text-xs font-bold text-[#5e4656] leading-relaxed flex gap-1.5">
                          <span className="text-[#c2207f]">•</span>
                          <span>{line}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-4 text-xs font-bold text-[#6e527a] leading-relaxed">{t(COPY.backHint, lang)}</p>
      </div>
    </div>
  );
}
