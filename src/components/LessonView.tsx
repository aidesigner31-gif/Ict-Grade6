import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Flame,
  Gamepad2,
  HelpCircle,
  Lightbulb,
  Network,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import {
  Language,
  Lesson,
  LessonProgress,
} from '../types/academy';
import { UI_COPY, t } from '../data/translations';
import { displayOrder, nextOptionOrders, nextOrder } from '../utils/shuffle';
import { LessonAudioPlayer } from './LessonAudioPlayer';
import { lessonAudioSrc } from '../data/lessonAudio';
import { getLessonCompletionPct } from '../utils/storage';
import { Lesson3DModel } from './Lesson3DModel';
import { MindMapView } from './MindMapView';

type LessonTab = 'learn' | 'map' | 'frequent' | 'quiz';

interface LessonViewProps {
  lang: Language;
  lessons: Lesson[];
  currentLessonId: number;
  lessonProgress: Record<number, LessonProgress>;
  onSelectLesson: (id: number) => void;
  onMarkPart: (lessonId: number, part: keyof LessonProgress) => void;
  onReward: (stars: number, xp: number) => void;
  onPlayLessonGame: (lessonId: number) => void;
  onSfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
}

interface LabChallengeItem {
  prompt: { ar: string; en: string };
  options: { label: { ar: string; en: string }; ok: boolean; note: { ar: string; en: string } }[];
}

const DEFAULT_HTML_SNIPPET = `<!doctype html>
<html>
  <body style="font-family: sans-serif; padding: 14px; background: #fef7ff; color: #2e1a28;">
    <h1 style="color: #c2207f; margin: 0 0 8px;">My Tech Page</h1>
    <p>HTML uses <strong>tags</strong> to organize <i>content</i> cleanly.</p>
  </body>
</html>`;

const LAB_SCENARIOS: Record<string, { title: { ar: string; en: string }; steps: LabChallengeItem[] }> = {
  networkBuilder: {
    title: { ar: 'مختبر بناء الشبكة المنزلية', en: 'Home Network Builder Lab' },
    steps: [
      {
        prompt: {
          ar: 'ما الجهاز الذي يحوّل إشارة مزوّد خدمة الإنترنت (ISP) إلى إشارة رقمية؟',
          en: 'Which device converts the ISP signal into a digital signal?',
        },
        options: [
          { label: { ar: 'المودم (Modem)', en: 'Modem' }, ok: true, note: { ar: 'ممتاز! المودم هو بوابة الإنترنت الأولى في المنزل.', en: 'Great! The modem is the home Internet gateway.' } },
          { label: { ar: 'الطابعة (Printer)', en: 'Printer' }, ok: false, note: { ar: 'الطابعة تخرج الأوراق ولا تحوّل إشارة الإنترنت.', en: 'Printers output paper, not network signals.' } },
        ],
      },
      {
        prompt: {
          ar: 'تريد إرسال ملف مباشرة لجهاز محدد داخل المعمل بسرعة، ماذا تستخدم؟',
          en: 'To route data directly to a specific lab PC quickly, use:',
        },
        options: [
          { label: { ar: 'المحوّل (Switch)', en: 'Switch' }, ok: true, note: { ar: 'صحيح! المحوّل يوجه البيانات للجهاز المستهدف.', en: 'Correct! Switches target a specific device.' } },
          { label: { ar: 'مكبر الصوت', en: 'Speaker' }, ok: false, note: { ar: 'مكبر الصوت لإخراج الصوت فقط.', en: 'Speakers only play audio.' } },
        ],
      },
      {
        prompt: {
          ar: 'ما الجهاز الذي يوزع الإنترنت لاسلكياً عبر Wi-Fi داخل المنزل؟',
          en: 'Which device distributes Internet via Wi-Fi across the home?',
        },
        options: [
          { label: { ar: 'الراوتر (Router)', en: 'Router' }, ok: true, note: { ar: 'أحسنت! الراوتر يوزع الشبكة سلكياً ولاسلكياً.', en: 'Awesome! The router distributes Wi-Fi and cables.' } },
          { label: { ar: 'الفأرة (Mouse)', en: 'Mouse' }, ok: false, note: { ar: 'الفأرة أداة إدخال وليست جهاز شبكة.', en: 'A mouse is an input device.' } },
        ],
      },
    ],
  },
  techClassifier: {
    title: { ar: 'مختبر تصنيف التقنيات الحديثة', en: 'Futuristic Tech Classifier' },
    steps: [
      {
        prompt: { ar: 'تطبيق يريك نموذجاً ثلاثي الأبعاد لقلب بشري فوق طاولتك عبر الكاميرا:', en: 'An app showing a 3D heart over your desk via camera:' },
        options: [
          { label: { ar: 'الواقع المعزّز (AR)', en: 'Augmented Reality (AR)' }, ok: true, note: { ar: 'صحيح! AR يدمج مجسمات 3D بالعالم الحقيقي.', en: 'Correct! AR overlays 3D models onto reality.' } },
          { label: { ar: 'البلوتوث', en: 'Bluetooth' }, ok: false, note: { ar: 'البلوتوث لتبادل الملفات لاسلكياً لمسافات قصيرة.', en: 'Bluetooth transfers files wirelessly short-range.' } },
        ],
      },
      {
        prompt: { ar: 'ارتداء نظارة تغلق رؤيتك وتنقلك بالكامل داخل متحف افتراضي:', en: 'Wearing a headset immersing you inside a virtual museum:' },
        options: [
          { label: { ar: 'الواقع الافتراضي (VR)', en: 'Virtual Reality (VR)' }, ok: true, note: { ar: 'ممتاز! VR يخلق بيئة افتراضية كاملة.', en: 'Great! VR creates a full virtual world.' } },
          { label: { ar: 'محرّك البحث', en: 'Search Engine' }, ok: false, note: { ar: 'محرك البحث للعثور على المعلومات على الويب.', en: 'Search engines look up web info.' } },
        ],
      },
    ],
  },
  assistiveMatcher: {
    title: { ar: 'مختبر التكنولوجيا المساعدة', en: 'Assistive Tech Matcher' },
    steps: [
      {
        prompt: { ar: 'أي أداة تساعد المستخدم الكفيف على قراءة الشاشة وكتابة النصوص؟', en: 'Which tool helps a blind user read and type on a laptop?' },
        options: [
          { label: { ar: 'لوحة برايل وقارئ الشاشة', en: 'Braille Keyboard & Screen Reader' }, ok: true, note: { ar: 'صحيح! تحوّل النصوص لصوت ورموز بارزة.', en: 'Correct! Converts text to audio and raised dots.' } },
          { label: { ar: 'نظارة السباحة', en: 'Swim Goggles' }, ok: false, note: { ar: 'ليست تقنية مساعدة رقمية.', en: 'Not an assistive digital tool.' } },
        ],
      },
      {
        prompt: { ar: 'عند تقييم تجربة مستخدم (UX) لأي جهاز متطور، يجب النظر إلى:', en: 'When evaluating a device UX, we must examine:' },
        options: [
          { label: { ar: 'الإيجابيات والسلبيات معاً', en: 'Both pros and cons' }, ok: true, note: { ar: 'ممتاز! التقييم العادل يشمل المميزات والتحديات.', en: 'Great! Fair UX review checks benefits and limits.' } },
          { label: { ar: 'الإيجابيات فقط', en: 'Only positives' }, ok: false, note: { ar: 'التركيز على الإيجابيات فقط يعطي تقييماً ناقصاً.', en: 'Checking only positives misses key issues.' } },
        ],
      },
    ],
  },
  searchLab: {
    title: { ar: 'مختبر مهارات البحث الرقمي', en: 'Digital Search Lab' },
    steps: [
      {
        prompt: { ar: 'للحصول على نتائج دقيقة داخل قاعدة بيانات، ما الأفضل؟', en: 'For accurate results inside a database, use:' },
        options: [
          { label: { ar: 'كلمات مفتاحية محددة', en: 'Specific keywords' }, ok: true, note: { ar: 'صحيح! الكلمات المفتاحية تسرّع وتدقّق النتائج.', en: 'Correct! Keywords give fast, precise hits.' } },
          { label: { ar: 'قصة طويلة كاملة', en: 'A full long story' }, ok: false, note: { ar: 'الجمل الطويلة تُشتّت نتائج قواعد البيانات.', en: 'Long sentences clutter database hits.' } },
        ],
      },
      {
        prompt: { ar: 'أي أداة تعد مثالاً موثوقاً لـ «فهرس المكتبة»؟', en: 'Which is a trusted example of a library catalog?' },
        options: [
          { label: { ar: 'فهرس مكتبة الإسكندرية', en: 'Bibliotheca Alexandrina Catalog' }, ok: true, note: { ar: 'ممتاز! هو المثال الرسمي في المنهج.', en: 'Great! That is the curriculum example.' } },
          { label: { ar: 'تعليقات مجهولة', en: 'Anonymous comments' }, ok: false, note: { ar: 'التعليقات المجهولة غير موثقة.', en: 'Anonymous comments are unverified.' } },
        ],
      },
    ],
  },
  osSelector: {
    title: { ar: 'مختبر اختيار أنظمة التشغيل', en: 'Operating System Selector' },
    steps: [
      {
        prompt: { ar: 'نظام تشغيل مفتوح المصدر للهواتف يمكن للمطورين تعديل شفرته:', en: 'Open-source mobile OS whose code developers can modify:' },
        options: [
          { label: { ar: 'Android', en: 'Android' }, ok: true, note: { ar: 'صحيح! Android نظام مفتوح المصدر.', en: 'Correct! Android is open-source.' } },
          { label: { ar: 'Apple iOS', en: 'Apple iOS' }, ok: false, note: { ar: 'تذكّر: Apple iOS نظام مغلق المصدر.', en: 'Remember: Apple iOS is closed-source.' } },
        ],
      },
      {
        prompt: { ar: 'لنسخ نص محدد على جهاز Windows، نضغط الاختصار:', en: 'To copy selected text on Windows, press:' },
        options: [
          { label: { ar: 'Ctrl + C', en: 'Ctrl + C' }, ok: true, note: { ar: 'أحسنت! Ctrl + C للنسخ وCtrl + V للصق.', en: 'Well done! Ctrl + C copies, Ctrl + V pastes.' } },
          { label: { ar: 'Ctrl + P', en: 'Ctrl + P' }, ok: false, note: { ar: 'Ctrl + P يُستخدم للطباعة.', en: 'Ctrl + P opens print.' } },
        ],
      },
    ],
  },
  safetyAudit: {
    title: { ar: 'مدقق أمان الألعاب الإلكترونية', en: 'Gaming Safety Auditor' },
    steps: [
      {
        prompt: { ar: 'الشعور بالقلق والتوتر بسبب اللعب المستمر يصنّف ضمن المخاطر:', en: 'Feeling anxiety and stress from gaming is a:' },
        options: [
          { label: { ar: 'النفسية', en: 'Psychological risk' }, ok: true, note: { ar: 'صحيح! القلق والاكتئاب والعنف مخاطر نفسية.', en: 'Correct! Anxiety and aggression are psychological.' } },
          { label: { ar: 'الجسدية', en: 'Physical risk' }, ok: false, note: { ar: 'المخاطر الجسدية مثل آلام الظهر وجفاف العين.', en: 'Physical risks include back pain and dry eyes.' } },
        ],
      },
      {
        prompt: { ar: 'طلب غريب داخل اللعبة اسمك الكامل وعنوان منزلك، التصرف الصحيح:', en: 'A stranger in a game asks for your home address. You:' },
        options: [
          { label: { ar: 'ترفض وتحظر الحساب وتخبر ولي الأمر', en: 'Refuse, block, and tell a parent' }, ok: true, note: { ar: 'بطل رقمي! حماية البيانات أولوية.', en: 'Digital hero! Never share private info.' } },
          { label: { ar: 'تشاركه العنوان لتلعب معاً', en: 'Share your address to play' }, ok: false, note: { ar: 'مخاطرة أمنية كبيرة جداً!', en: 'Very serious security risk!' } },
        ],
      },
    ],
  },
  phishingSpotter: {
    title: { ar: 'كاشف التصيّد والبرمجيات الخبيثة', en: 'Phishing & Malware Spotter' },
    steps: [
      {
        prompt: { ar: 'رسالة منبثقة تقول «جهازك مصاب! اضغط فوراً لتحميل برنامج مجاني»:', en: 'A popup screams “Device infected! Click now for free fix”:' },
        options: [
          { label: { ar: 'برمجية تخويف (Scareware) — أغلقها فوراً', en: 'Scareware — close immediately' }, ok: true, note: { ar: 'ممتاز! هذا أسلوب خداع للتحميل الخبيث.', en: 'Great! Classic scareware trick.' } },
          { label: { ar: 'أضغط للتحميل فوراً', en: 'Click to download now' }, ok: false, note: { ar: 'الضغط يثبت فيروسات على الجهاز.', en: 'Clicking installs malware.' } },
        ],
      },
      {
        prompt: { ar: 'أي شبكة واي فاي تعد أكثر عرضة للاختراق؟', en: 'Which Wi-Fi network is most vulnerable to hacking?' },
        options: [
          { label: { ar: 'شبكة عامة مفتوحة وغير آمنة', en: 'Open unsecured public Wi-Fi' }, ok: true, note: { ar: 'صحيح! تجنب المعاملات الحساسة عليها.', en: 'Correct! Avoid sensitive logins on open Wi-Fi.' } },
          { label: { ar: 'شبكة منزلية بكلمة مرور قوية', en: 'Password-protected home Wi-Fi' }, ok: false, note: { ar: 'الشبكة المنزلية المحمية أكثر أماناً.', en: 'Protected home Wi-Fi is safer.' } },
        ],
      },
    ],
  },
  stockSim: {
    title: { ar: 'محاكي التداول المسؤول والملكية الفكرية', en: 'Responsible E-Trading & IP Sim' },
    steps: [
      {
        prompt: { ar: 'الروبوت المستشار (Robo-advisor) في تطبيقات البورصة يقوم بـ:', en: 'A robo-advisor inside trading apps:' },
        options: [
          { label: { ar: 'قراءة الأخبار وتقديم النصائح فقط', en: 'Reads news & gives advice only' }, ok: true, note: { ar: 'صحيح! القرار النهائي يعود للإنسان البالغ.', en: 'Correct! Adults make the final decision.' } },
          { label: { ar: 'شراء الأسهم دون إذن', en: 'Buys shares without permission' }, ok: false, note: { ar: 'خطأ! هو مستشار ولا يتخذ القرار بدلاً منك.', en: 'False! It advises, never replaces human judgment.' } },
        ],
      },
      {
        prompt: { ar: 'متى يصبح العمل الإبداعي ملكاً عاماً (Public Domain) في مصر؟', en: 'When does a creative work enter public domain in Egypt?' },
        options: [
          { label: { ar: 'بعد مرور 50 عاماً على وفاة المؤلف', en: '50+ years after the author’s death' }, ok: true, note: { ar: 'ممتاز! معلومة متكررة جداً في الاختبارات.', en: 'Great! Very common exam question.' } },
          { label: { ar: 'بعد أسبوع من النشر', en: 'One week after publishing' }, ok: false, note: { ar: 'المدة القانونية في مصر 50 عاماً بعد الوفاة.', en: 'Legal term in Egypt is 50 years post-death.' } },
        ],
      },
    ],
  },
  cloudPlanner: {
    title: { ar: 'مخطط الحوسبة السحابية', en: 'Cloud Computing Planner' },
    steps: [
      {
        prompt: { ar: 'تحتاج فتح عرضك التقديمي من المدرسة والمنزل دون فلاشة:', en: 'You need your presentation at school and home with no USB:' },
        options: [
          { label: { ar: 'التخزين السحابي (Cloud Storage)', en: 'Cloud Storage' }, ok: true, note: { ar: 'صحيح! يتيح الوصول من أي جهاز عبر الإنترنت.', en: 'Correct! Accessible anywhere with Internet.' } },
          { label: { ar: 'الدفتر الورقي فقط', en: 'Paper notebook only' }, ok: false, note: { ar: 'لا يدعم مشاركة الملفات الرقمية.', en: 'Does not share digital slides.' } },
        ],
      },
      {
        prompt: { ar: 'الشرط الأساسي للوصول إلى ملفاتك السحابية هو:', en: 'The essential requirement to access cloud files is:' },
        options: [
          { label: { ar: 'الاتصال بالإنترنت', en: 'Internet connection' }, ok: true, note: { ar: 'ممتاز! غياب الإنترنت من أبرز عيوب السحابة.', en: 'Great! Requiring Internet is a main cloud limit.' } },
          { label: { ar: 'طابعة ملونة', en: 'Color printer' }, ok: false, note: { ar: 'الطابعة ليست مطلوبة لفتح الملفات السحابية.', en: 'Printers are not required.' } },
        ],
      },
    ],
  },
  driveShareLab: {
    title: { ar: 'مختبر رفع ومشاركة OneDrive', en: 'OneDrive Upload & Share Lab' },
    steps: [
      {
        prompt: { ar: 'ما الشركة المالكة لتطبيق OneDrive ضمن حزمة Microsoft 365؟', en: 'Which company provides OneDrive inside Microsoft 365?' },
        options: [
          { label: { ar: 'مايكروسوفت (Microsoft)', en: 'Microsoft' }, ok: true, note: { ar: 'صحيح! بينما Google Drive من Google.', en: 'Correct! Google Drive belongs to Google.' } },
          { label: { ar: 'دروب بوكس (Dropbox)', en: 'Dropbox' }, ok: false, note: { ar: 'Dropbox شركة مستقلة.', en: 'Dropbox is a separate company.' } },
        ],
      },
      {
        prompt: { ar: 'عند مشاركة ملف مع زميلك، الخيار الأكثر أماناً هو:', en: 'When sharing a file with a classmate, the safest step is:' },
        options: [
          { label: { ar: 'تحديد مستوى الصلاحية (عرض أو تعديل)', en: 'Set permission level (View or Edit)' }, ok: true, note: { ar: 'بطل! التحكم في الصلاحيات يحمي عملك.', en: 'Hero! Permissions protect your work.' } },
          { label: { ar: 'مشاركة كلمة مرور حسابك معه', en: 'Share your account password' }, ok: false, note: { ar: 'لا تشارك كلمة المرور أبداً!', en: 'Never share your password!' } },
        ],
      },
    ],
  },
};

function getPasswordStrength(pw: string, lang: Language) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[a-z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;

  const levels = [
    { label: lang === 'ar' ? 'ضعيفة جداً' : 'Very Weak', color: 'bg-[#d92662]', pct: 20 },
    { label: lang === 'ar' ? 'ضعيفة' : 'Weak', color: 'bg-[#d92662]', pct: 35 },
    { label: lang === 'ar' ? 'متوسطة' : 'Fair', color: 'bg-[#e3a018]', pct: 55 },
    { label: lang === 'ar' ? 'جيدة' : 'Good', color: 'bg-[#0096cc]', pct: 78 },
    { label: lang === 'ar' ? 'قوية جداً!' : 'Very Strong!', color: 'bg-[#0f8a5f]', pct: 100 },
  ];
  const idx = Math.max(0, Math.min(4, score - 1));
  return { score, ...levels[idx] };
}

export function LessonView({
  lang,
  lessons,
  currentLessonId,
  lessonProgress,
  onSelectLesson,
  onMarkPart,
  onReward,
  onPlayLessonGame,
  onSfx,
}: LessonViewProps) {
  const lesson = useMemo(
    () => lessons.find((item) => item.id === currentLessonId) ?? lessons[0],
    [lessons, currentLessonId]
  );

  const [tab, setTab] = useState<LessonTab>('learn');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [freqAnswers, setFreqAnswers] = useState<Record<number, number>>({});
  const [quizRewarded, setQuizRewarded] = useState(false);
  const [freqRewarded, setFreqRewarded] = useState(false);

  // Activity states
  const [htmlCode, setHtmlCode] = useState(DEFAULT_HTML_SNIPPET);
  const [passwordInput, setPasswordInput] = useState('Hero2026!');
  const [labAnswers, setLabAnswers] = useState<Record<number, number>>({});

  // خلط الأسئلة والاختيارات في اختبار الدرس وفي الأسئلة الأكثر تكراراً
  const [quizOrder, setQuizOrder] = useState<number[]>([]);
  const [quizOptionOrders, setQuizOptionOrders] = useState<Record<number, number[]>>({});
  const [freqOrder, setFreqOrder] = useState<number[]>([]);
  const [freqOptionOrders, setFreqOptionOrders] = useState<Record<number, number[]>>({});

  useEffect(() => {
    setQuizAnswers({});
    setFreqAnswers({});
    setQuizRewarded(false);
    setFreqRewarded(false);
    setLabAnswers({});
    setQuizOrder(nextOrder(lesson.quiz.length));
    setQuizOptionOrders(nextOptionOrders(lesson.quiz.map((q) => q.opts.length)));
    setFreqOrder(nextOrder(lesson.frequentQuestions.length));
    setFreqOptionOrders(nextOptionOrders(lesson.frequentQuestions.map((q) => q.opts.length)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id]);

  const progress = lessonProgress[lesson.id];
  const pct = getLessonCompletionPct(progress);
  const isRtl = lang === 'ar';

  const handleSelectQuiz = (qIdx: number, optIdx: number) => {
    if (quizAnswers[qIdx] !== undefined) return;
    const isCorrect = lesson.quiz[qIdx].ans === optIdx;
    onSfx(isCorrect ? 'ok' : 'bad');
    const next = { ...quizAnswers, [qIdx]: optIdx };
    setQuizAnswers(next);
    if (Object.keys(next).length === lesson.quiz.length) {
      onMarkPart(lesson.id, 'quiz');
      if (!quizRewarded) {
        const correctCount = lesson.quiz.filter((q, idx) => next[idx] === q.ans).length;
        setQuizRewarded(true);
        onReward(correctCount >= 2 ? 3 : 1, correctCount * 15);
        onSfx('win');
      }
    }
  };

  const handleSelectFreq = (qIdx: number, optIdx: number) => {
    if (freqAnswers[qIdx] !== undefined) return;
    const isCorrect = lesson.frequentQuestions[qIdx].ans === optIdx;
    onSfx(isCorrect ? 'ok' : 'bad');
    const next = { ...freqAnswers, [qIdx]: optIdx };
    setFreqAnswers(next);
    if (Object.keys(next).length === lesson.frequentQuestions.length) {
      onMarkPart(lesson.id, 'frequent');
      if (!freqRewarded) {
        const correctCount = lesson.frequentQuestions.filter((q, idx) => next[idx] === q.ans).length;
        setFreqRewarded(true);
        onReward(correctCount >= 2 ? 3 : 1, correctCount * 12);
        onSfx('win');
      }
    }
  };

  const handleLabChoice = (stepIdx: number, optIdx: number, ok: boolean, totalSteps: number) => {
    onSfx(ok ? 'ok' : 'bad');
    const next = { ...labAnswers, [stepIdx]: optIdx };
    setLabAnswers(next);
    if (Object.keys(next).length >= totalSteps) {
      onMarkPart(lesson.id, 'activity');
    }
  };

  const quizScore = lesson.quiz.filter((q, idx) => quizAnswers[idx] === q.ans).length;
  const freqScore = lesson.frequentQuestions.filter((q, idx) => freqAnswers[idx] === q.ans).length;
  const pwStrength = getPasswordStrength(passwordInput, lang);
  const currentLab = LAB_SCENARIOS[lesson.activityType] ?? LAB_SCENARIOS.networkBuilder;

  const prevId = lesson.id > 0 ? lesson.id - 1 : lessons.length - 1;
  const nextId = lesson.id < lessons.length - 1 ? lesson.id + 1 : 0;

  return (
    <div className="space-y-5">
      {/* Lesson selector & progress bar */}
      <div className="sticker-card p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="flex-1 min-w-0">
          <label
            htmlFor="lesson-picker"
            className="block text-xs font-extrabold uppercase tracking-wider text-[#7c52aa] mb-1.5"
          >
            {t(UI_COPY.lesson.selectLabel, lang)}
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onSfx('click');
                onSelectLesson(prevId);
              }}
              aria-label={t(UI_COPY.lesson.prevLesson, lang)}
              className="shrink-0 w-10 h-10 rounded-xl bg-[#f8eef8] border-2 border-[#7c52aa]/30 flex items-center justify-center text-[#2e1a28] hover:border-[#c2207f] cursor-pointer"
            >
              {isRtl ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <select
              id="lesson-picker"
              value={lesson.id}
              onChange={(e) => {
                onSfx('click');
                onSelectLesson(Number(e.target.value));
              }}
              className="flex-1 min-w-0 h-10 px-3 rounded-xl bg-[#fef7ff] border-2 border-[#c2207f]/30 font-extrabold text-sm text-[#2e1a28] focus:outline-none focus:border-[#c2207f] cursor-pointer"
            >
              {lessons.map((item) => (
                <option key={item.id} value={item.id}>
                  {t(UI_COPY.lesson.unitShort, lang)} {item.unit} · {t(UI_COPY.lesson.lessonShort, lang)} {item.num}: {t(item.title, lang)}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                onSfx('click');
                onSelectLesson(nextId);
              }}
              aria-label={t(UI_COPY.lesson.nextLesson, lang)}
              className="shrink-0 w-10 h-10 rounded-xl bg-[#f8eef8] border-2 border-[#7c52aa]/30 flex items-center justify-center text-[#2e1a28] hover:border-[#c2207f] cursor-pointer"
            >
              {isRtl ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="lg:w-64 shrink-0">
          <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
            <span className="text-[#5e4656]">{t(UI_COPY.lesson.progressLabel, lang)}</span>
            <span className="text-[#c2207f] tabular-nums">{pct}%</span>
          </div>
          <div className="h-3 rounded-full bg-[#f0dff0] overflow-hidden border border-[#2e1a28]/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#c2207f] via-[#7c52aa] to-[#0096cc] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1.5 text-[11px] font-bold text-[#5e4656]">
            <span className={progress?.read ? 'text-[#0f8a5f]' : ''}>{progress?.read ? '✓' : '○'} {lang === 'ar' ? 'الشرح' : 'Read'}</span>
            <span className={progress?.mindmap ? 'text-[#0f8a5f]' : ''}>{progress?.mindmap ? '✓' : '○'} {lang === 'ar' ? 'خريطة' : 'Map'}</span>
            <span className={progress?.activity ? 'text-[#0f8a5f]' : ''}>{progress?.activity ? '✓' : '○'} {lang === 'ar' ? 'نشاط' : 'Lab'}</span>
            <span className={progress?.frequent ? 'text-[#0f8a5f]' : ''}>{progress?.frequent ? '✓' : '○'} {lang === 'ar' ? 'متكرر' : 'Freq'}</span>
            <span className={progress?.quiz ? 'text-[#0f8a5f]' : ''}>{progress?.quiz ? '✓' : '○'} {lang === 'ar' ? 'اختبار' : 'Quiz'}</span>
          </div>
        </div>
      </div>

      {/* Hero card with 3D model */}
      <div className="sticker-card-sky p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#0073a1]">
            <span>{t(UI_COPY.lesson.unitShort, lang)} {lesson.unit}</span>
            <span>/</span>
            <span>{t(lesson.unitTitle, lang)}</span>
            <span>/</span>
            <span className="text-[#c2207f]">
              {t(UI_COPY.lesson.lessonShort, lang)} {lesson.num}
            </span>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#c2207f] text-white flex items-center justify-center shrink-0 shadow-[0_4px_0_rgba(46,26,40,0.16)] animate-float-bob">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#2e1a28] leading-tight">
                {t(lesson.title, lang)}
              </h2>
              <p className="text-xs font-extrabold text-[#7c52aa] mt-1">
                {t(lesson.heroHost, lang)}
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base font-semibold text-[#3f2c3a] leading-relaxed">
            {t(lesson.intro, lang)}
          </p>

          <div className="bg-[#f4fbff] border-2 border-[#0096cc]/25 rounded-2xl p-3.5">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#0073a1] mb-2">
              <Target className="w-4 h-4" />
              <span>{t(UI_COPY.lesson.objectivesTitle, lang)}</span>
            </div>
            <ul className="space-y-1.5 text-sm font-semibold text-[#2e1a28]">
              {lesson.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#0096cc] font-black shrink-0">{idx + 1}.</span>
                  <span>{t(obj, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border-2 border-[#0096cc]/30 bg-white">
            <div className="h-56 sm:h-64 w-full">
              <Lesson3DModel lang={lang} modelType={lesson.modelType} label={t(lesson.title, lang)} />
            </div>
            <div className="px-3 py-2 bg-[#f0f9ff] border-t border-[#0096cc]/20 text-center text-[11px] font-bold text-[#0073a1]">
              {t(UI_COPY.lesson.dragHint, lang)}
            </div>
          </div>
        </div>
      </div>

            {/* الشرح الصوتي — ملف عربي للواجهة العربية وملف إنجليزي للواجهة الإنجليزية */}
      {lessonAudioSrc(lang, lesson.id) && (
        <LessonAudioPlayer lang={lang} lessonId={lesson.id} src={lessonAudioSrc(lang, lesson.id) as string} />
      )}

      {/* Segmented tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 bg-[#f8eef8] p-2 rounded-2xl border-2 border-[#2e1a28]/10">
        {([
          { id: 'learn' as const, label: UI_COPY.lesson.tabLearn, icon: BookOpen, done: progress?.read },
          { id: 'map' as const, label: UI_COPY.lesson.tabMap, icon: Network, done: progress?.mindmap && progress?.activity },
          { id: 'frequent' as const, label: UI_COPY.lesson.tabFrequent, icon: Flame, done: progress?.frequent, count: lesson.frequentQuestions.length },
          { id: 'quiz' as const, label: UI_COPY.lesson.tabQuiz, icon: HelpCircle, done: progress?.quiz, count: lesson.quiz.length },
        ]).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSfx('click');
                setTab(item.id);
              }}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-extrabold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'bg-[#c2207f] text-white shadow-[0_3px_0_rgba(46,26,40,0.18)]'
                  : 'bg-white text-[#2e1a28] border border-[#2e1a28]/10 hover:border-[#c2207f]/40'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{t(item.label, lang)}</span>
              {typeof item.count === 'number' && (
                <span className={`tabular-nums text-[11px] font-black ${active ? 'text-white/90' : 'text-[#7c52aa]'}`}>
                  ({item.count})
                </span>
              )}
              {item.done && (
                <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-white' : 'text-[#0f8a5f]'}`} />
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Detailed Explanation & Key Elements */}
      {tab === 'learn' && (
        <div className="space-y-5">
          {/* Summary + mark read */}
          <div className="sticker-card p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-black text-[#2e1a28] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#c2207f]" />
                {t(UI_COPY.lesson.summaryTitle, lang)}
              </h3>
              <button
                type="button"
                onClick={() => {
                  onMarkPart(lesson.id, 'read');
                  if (!progress?.read) {
                    onReward(1, 20);
                  }
                  onSfx('ok');
                }}
                className={`px-4 py-2 rounded-xl font-extrabold text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-all ${
                  progress?.read
                    ? 'bg-[#e6f7f0] text-[#0f8a5f] border-2 border-[#0f8a5f]/40'
                    : 'bg-[#c2207f] text-white shadow-[0_3px_0_rgba(46,26,40,0.18)] hover:opacity-95'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {t(progress?.read ? UI_COPY.lesson.readDone : UI_COPY.lesson.markRead, lang)}
              </button>
            </div>
            <p className="text-sm sm:text-base leading-relaxed font-semibold text-[#3f2c3a]">
              {t(lesson.summary, lang)}
            </p>
          </div>

          {/* Detailed sections */}
          <div className="sticker-card-grape p-5 sm:p-6 space-y-6">
            <div>
              <h3 className="text-xl font-black text-[#2e1a28]">
                {t(UI_COPY.lesson.detailedTitle, lang)}
              </h3>
              <p className="text-xs font-bold text-[#6e527a] mt-1">
                {t(UI_COPY.lesson.detailedSub, lang)}
              </p>
            </div>

            {lesson.detailedSections.map((sec, sIdx) => {
              const layout = sec.layout ?? 'grid';
              const gridClass =
                layout === 'compare'
                  ? 'grid grid-cols-1 md:grid-cols-2 gap-3.5'
                  : layout === 'steps' || layout === 'list'
                    ? 'space-y-3'
                    : 'grid grid-cols-1 md:grid-cols-2 gap-3.5';

              return (
                <section key={sIdx} className="space-y-3">
                  <div>
                    <h4 className="text-base sm:text-lg font-black text-[#7c52aa]">
                      {t(sec.heading, lang)}
                    </h4>
                    {sec.lead && (
                      <p className="text-xs sm:text-sm font-semibold text-[#5e4656] mt-0.5">
                        {t(sec.lead, lang)}
                      </p>
                    )}
                  </div>

                  <div className={gridClass}>
                    {sec.items.map((item, iIdx) => (
                      <div
                        key={iIdx}
                        className="bg-[#fdf8ff] border-2 border-[#7c52aa]/20 rounded-2xl p-4 flex flex-col gap-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 font-black text-sm sm:text-base text-[#2e1a28]">
                            {layout === 'steps' && (
                              <span className="w-6 h-6 rounded-lg bg-[#7c52aa] text-white text-xs font-black flex items-center justify-center shrink-0 tabular-nums">
                                {iIdx + 1}
                              </span>
                            )}
                            <span>{t(item.title, lang)}</span>
                          </div>
                          {item.code && (
                            <code
                              dir="ltr"
                              className="px-2 py-0.5 rounded-lg bg-[#2e1a28] text-[#ffe8f6] text-xs font-bold font-mono"
                            >
                              {item.code}
                            </code>
                          )}
                          {item.tag && (
                            <span className="text-[11px] font-extrabold text-[#c2207f]">
                              {t(item.tag, lang)}
                            </span>
                          )}
                        </div>

                        <p className="text-xs sm:text-sm font-semibold text-[#473241] leading-relaxed">
                          {t(item.description, lang)}
                        </p>

                        {item.points && item.points.length > 0 && (
                          <ul className="space-y-1 pt-1 border-t border-[#7c52aa]/15 text-xs sm:text-sm font-semibold text-[#2e1a28]">
                            {item.points.map((pt, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2">
                                <span className="text-[#c2207f] font-black shrink-0">•</span>
                                <span>{t(pt, lang)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Terms & Examples */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="sticker-card p-5 space-y-3">
              <h3 className="text-base sm:text-lg font-black text-[#2e1a28] flex items-center gap-2">
                <Code2 className="w-5 h-5 text-[#c2207f]" />
                {t(UI_COPY.lesson.termsTitle, lang)}
              </h3>
              <dl className="divide-y divide-[#2e1a28]/10">
                {lesson.terms.map((item, idx) => (
                  <div key={idx} className="py-2.5 first:pt-0 last:pb-0">
                    <dt className="font-black text-sm text-[#c2207f]">{t(item.term, lang)}</dt>
                    <dd className="text-xs sm:text-sm font-semibold text-[#473241] mt-0.5 leading-relaxed">
                      {t(item.def, lang)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="sticker-card-sky p-5 space-y-3">
              <h3 className="text-base sm:text-lg font-black text-[#2e1a28] flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-[#0096cc]" />
                {t(UI_COPY.lesson.examplesTitle, lang)}
              </h3>
              <ul className="space-y-2.5">
                {lesson.examples.map((ex, idx) => (
                  <li
                    key={idx}
                    className="bg-[#f4fbff] border border-[#0096cc]/25 rounded-xl p-3 text-xs sm:text-sm font-semibold text-[#2e1a28] flex items-start justify-between gap-3"
                  >
                    <span className="leading-relaxed">{t(ex.text, lang)}</span>
                    <span
                      className={`shrink-0 text-[10px] font-extrabold ${
                        ex.enriched ? 'text-[#7c52aa]' : 'text-[#0073a1]'
                      }`}
                    >
                      {t(ex.enriched ? UI_COPY.lesson.enriched : UI_COPY.lesson.fromCurriculum, lang)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Mind Map & Interactive Lab */}
      {tab === 'map' && (
        <div className="space-y-5">
          <MindMapView
            lesson={lesson}
            lang={lang}
            onInteract={() => onMarkPart(lesson.id, 'mindmap')}
            onSfx={onSfx}
          />

          <div className="sticker-card-sky p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-black text-[#2e1a28] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#0096cc]" />
                {lesson.activityType === 'htmlSandbox'
                  ? (lang === 'ar' ? 'مختبر محرر HTML المباشر' : 'Live HTML Sandbox Lab')
                  : lesson.activityType === 'passwordLab'
                    ? (lang === 'ar' ? 'مختبر فحص قوة كلمة المرور' : 'Password Strength Lab')
                    : t(currentLab.title, lang)}
              </h3>
              {progress?.activity && (
                <span className="text-xs font-extrabold text-[#0f8a5f] flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  {lang === 'ar' ? 'تم النشاط (+20%)' : 'Completed (+20%)'}
                </span>
              )}
            </div>

            {lesson.activityType === 'htmlSandbox' ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <textarea
                    dir="ltr"
                    value={htmlCode}
                    onChange={(e) => {
                      setHtmlCode(e.target.value);
                      onMarkPart(lesson.id, 'activity');
                    }}
                    rows={8}
                    className="w-full p-3 rounded-xl bg-[#2e1a28] text-[#fef7ff] font-mono text-xs leading-relaxed border-2 border-[#0096cc]/40 focus:outline-none focus:border-[#c2207f]"
                  />
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setHtmlCode(DEFAULT_HTML_SNIPPET);
                        onSfx('click');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#f8eef8] border border-[#2e1a28]/15 text-xs font-extrabold text-[#2e1a28] cursor-pointer"
                    >
                      {lang === 'ar' ? 'إعادة المثال الأساسي' : 'Reset Sample'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setHtmlCode((prev) => `${prev}\n<p><strong>${lang === 'ar' ? 'سطر جديد من إبداعك!' : 'New line created by you!'}</strong></p>`);
                        onMarkPart(lesson.id, 'activity');
                        onSfx('ok');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#0096cc] text-white text-xs font-extrabold cursor-pointer"
                    >
                      {lang === 'ar' ? '+ إضافة فقرة' : '+ Add Paragraph'}
                    </button>
                  </div>
                </div>
                <div className="rounded-xl overflow-hidden border-2 border-[#0096cc]/30 bg-white min-h-[200px]">
                  <iframe
                    title="HTML Live Preview"
                    sandbox=""
                    srcDoc={htmlCode}
                    className="w-full h-56 border-0 bg-white"
                  />
                </div>
              </div>
            ) : lesson.activityType === 'passwordLab' ? (
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    dir="ltr"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      if (e.target.value.length >= 8) {
                        onMarkPart(lesson.id, 'activity');
                      }
                    }}
                    placeholder={lang === 'ar' ? 'اكتب كلمة مرور لاختبار قوتها...' : 'Type a password to test strength...'}
                    className="w-full max-w-md h-12 px-4 rounded-xl bg-white border-2 border-[#0096cc]/40 font-mono text-base font-bold text-[#2e1a28] focus:outline-none focus:border-[#c2207f]"
                  />
                </div>
                <div className="max-w-md space-y-2">
                  <div className="flex justify-between text-xs font-extrabold">
                    <span>{lang === 'ar' ? 'مستوى القوة' : 'Strength Level'}</span>
                    <span className="text-[#2e1a28] tabular-nums">{pwStrength.label} ({pwStrength.score}/5)</span>
                  </div>
                  <div className="h-3 rounded-full bg-[#e6edf2] overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${pwStrength.color}`}
                      style={{ width: `${pwStrength.pct}%` }}
                    />
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-bold text-[#473241] pt-1">
                    <li className={passwordInput.length >= 8 ? 'text-[#0f8a5f]' : ''}>
                      {passwordInput.length >= 8 ? '✓' : '○'} {lang === 'ar' ? '8 أحرف على الأقل' : '8+ characters'}
                    </li>
                    <li className={/[A-Z]/.test(passwordInput) ? 'text-[#0f8a5f]' : ''}>
                      {/[A-Z]/.test(passwordInput) ? '✓' : '○'} {lang === 'ar' ? 'حرف كبير (A-Z)' : 'Uppercase (A-Z)'}
                    </li>
                    <li className={/[a-z]/.test(passwordInput) ? 'text-[#0f8a5f]' : ''}>
                      {/[a-z]/.test(passwordInput) ? '✓' : '○'} {lang === 'ar' ? 'حرف صغير (a-z)' : 'Lowercase (a-z)'}
                    </li>
                    <li className={/[0-9]/.test(passwordInput) ? 'text-[#0f8a5f]' : ''}>
                      {/[0-9]/.test(passwordInput) ? '✓' : '○'} {lang === 'ar' ? 'أرقام (0-9)' : 'Numbers (0-9)'}
                    </li>
                    <li className={/[^A-Za-z0-9]/.test(passwordInput) ? 'text-[#0f8a5f]' : ''}>
                      {/[^A-Za-z0-9]/.test(passwordInput) ? '✓' : '○'} {lang === 'ar' ? 'رموز خاصة (!@#)' : 'Special symbols (!@#)'}
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {currentLab.steps.map((step, sIdx) => {
                  const chosen = labAnswers[sIdx];
                  return (
                    <div key={sIdx} className="bg-[#f4fbff] border border-[#0096cc]/25 rounded-2xl p-4 space-y-2.5">
                      <p className="font-extrabold text-sm text-[#2e1a28]">
                        {sIdx + 1}. {t(step.prompt, lang)}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {step.options.map((opt, oIdx) => {
                          const picked = chosen === oIdx;
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => handleLabChoice(sIdx, oIdx, opt.ok, currentLab.steps.length)}
                              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition-all cursor-pointer ${
                                picked
                                  ? opt.ok
                                    ? 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]'
                                    : 'bg-[#fdebf0] border-[#d92662] text-[#d92662]'
                                  : 'bg-white border-[#0096cc]/25 text-[#2e1a28] hover:border-[#0096cc]'
                              }`}
                            >
                              {t(opt.label, lang)}
                            </button>
                          );
                        })}
                      </div>
                      {chosen !== undefined && (
                        <p
                          className={`text-xs font-bold ${
                            step.options[chosen].ok ? 'text-[#0f8a5f]' : 'text-[#d92662]'
                          }`}
                        >
                          {t(step.options[chosen].note, lang)}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Most Frequent Exam Questions */}
      {tab === 'frequent' && (
        <div className="sticker-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-black text-[#2e1a28] flex items-center gap-2">
                <Flame className="w-5 h-5 text-[#c2207f]" />
                {t(UI_COPY.lesson.frequentTitle, lang)}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#5e4656] mt-1">
                {t(UI_COPY.lesson.frequentSub, lang)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setFreqAnswers({});
                setFreqRewarded(false);
                setFreqOrder((prev) => nextOrder(lesson.frequentQuestions.length, prev));
                setFreqOptionOrders((prev) =>
                  nextOptionOrders(lesson.frequentQuestions.map((q) => q.opts.length), prev)
                );
                onSfx('click');
              }}
              className="px-3.5 py-2 rounded-xl bg-[#f8eef8] border-2 border-[#7c52aa]/30 text-xs font-extrabold text-[#2e1a28] flex items-center gap-1.5 cursor-pointer hover:border-[#c2207f]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t(UI_COPY.lesson.retryFrequent, lang)}
            </button>
          </div>

          <div className="space-y-4">
            {displayOrder(freqOrder, lesson.frequentQuestions.length).map((idx, pos) => {
              const fq = lesson.frequentQuestions[idx];
              const picked = freqAnswers[idx];
              const isCorrect = picked === fq.ans;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border-2 border-[#c2207f]/20 bg-[#fff9fd] p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
                    <span className="text-[#c2207f] tabular-nums">
                      #{pos + 1} · {fq.type === 'tf' ? (lang === 'ar' ? 'صح أم خطأ' : 'True / False') : (lang === 'ar' ? 'اختيار من متعدد' : 'MCQ')}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-[#5e4656]">{t(fq.source, lang)}</span>
                      <span className="px-2 py-0.5 rounded-lg bg-[#fff0f7] border border-[#c2207f]/30 text-[#c2207f] tabular-nums">
                        {t(UI_COPY.lesson.askedTimes, lang)} {fq.frequency} {t(UI_COPY.lesson.timesUnit, lang)}
                      </span>
                    </div>
                  </div>

                  <p className="font-extrabold text-sm sm:text-base text-[#2e1a28]">
                    {t(fq.q, lang)}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {displayOrder(freqOptionOrders[idx], fq.opts.length).map((oIdx) => {
                      const opt = fq.opts[oIdx];
                      const answered = picked !== undefined;
                      const isRightOpt = oIdx === fq.ans;
                      const isPickedOpt = oIdx === picked;
                      let cls = 'bg-white border-[#2e1a28]/15 text-[#2e1a28] hover:border-[#c2207f]';
                      if (answered) {
                        if (isRightOpt) cls = 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]';
                        else if (isPickedOpt) cls = 'bg-[#fdebf0] border-[#d92662] text-[#d92662]';
                        else cls = 'bg-[#f8f5f8] border-[#2e1a28]/10 text-[#6e527a] opacity-75';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={answered}
                          onClick={() => handleSelectFreq(idx, oIdx)}
                          className={`text-start px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-extrabold transition-all flex items-center justify-between gap-2 ${cls} ${answered ? 'cursor-default' : 'cursor-pointer'}`}
                        >
                          <span>{t(opt, lang)}</span>
                          {answered && isRightOpt && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                          {answered && isPickedOpt && !isRightOpt && <XCircle className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {picked !== undefined && (
                    <div
                      className={`text-xs sm:text-sm font-bold rounded-xl px-3 py-2 ${
                        isCorrect
                          ? 'bg-[#e6f7f0] text-[#0f8a5f]'
                          : 'bg-[#fdebf0] text-[#b41b4e]'
                      }`}
                    >
                      {t(isCorrect ? UI_COPY.lesson.correctMsg : UI_COPY.lesson.wrongMsg, lang)}{' '}
                      {t(fq.exp, lang)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {Object.keys(freqAnswers).length === lesson.frequentQuestions.length && (
            <div className="rounded-2xl bg-[#f8eef8] border-2 border-[#c2207f]/30 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="font-black text-base text-[#2e1a28] tabular-nums">
                {lang === 'ar'
                  ? `نتيجة الأسئلة المتكررة: ${freqScore} / ${lesson.frequentQuestions.length}`
                  : `Repeated Questions Score: ${freqScore} / ${lesson.frequentQuestions.length}`}
              </div>
              <button
                type="button"
                onClick={() => {
                  onSfx('click');
                  setTab('quiz');
                }}
                className="px-4 py-2 rounded-xl bg-[#c2207f] text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                {t(UI_COPY.lesson.tabQuiz, lang)}
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: Lesson Quiz */}
      {tab === 'quiz' && (
        <div className="sticker-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-black text-[#2e1a28] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#7c52aa]" />
              {t(UI_COPY.lesson.quizTitle, lang)}
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onSfx('click');
                  onPlayLessonGame(lesson.id);
                }}
                className="px-3.5 py-2 rounded-xl bg-[#0096cc] text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-[0_3px_0_rgba(46,26,40,0.16)]"
              >
                <Gamepad2 className="w-4 h-4" />
                {t(UI_COPY.lesson.playLessonGame, lang)}
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuizAnswers({});
                  setQuizRewarded(false);
                  setQuizOrder((prev) => nextOrder(lesson.quiz.length, prev));
                  setQuizOptionOrders((prev) =>
                    nextOptionOrders(lesson.quiz.map((q) => q.opts.length), prev)
                  );
                  onSfx('click');
                }}
                className="px-3.5 py-2 rounded-xl bg-[#f8eef8] border-2 border-[#7c52aa]/30 text-xs font-extrabold text-[#2e1a28] flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {t(UI_COPY.lesson.retryQuiz, lang)}
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {displayOrder(quizOrder, lesson.quiz.length).map((idx, pos) => {
              const q = lesson.quiz[idx];
              const picked = quizAnswers[idx];
              const isCorrect = picked === q.ans;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border-2 border-[#7c52aa]/20 bg-[#fcf9ff] p-4 space-y-3"
                >
                  <div className="text-xs font-extrabold text-[#7c52aa]">
                    #{pos + 1} · {q.type === 'tf' ? (lang === 'ar' ? 'صح أم خطأ' : 'True / False') : (lang === 'ar' ? 'اختيار من متعدد' : 'MCQ')}
                  </div>
                  <p className="font-extrabold text-sm sm:text-base text-[#2e1a28]">{t(q.q, lang)}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {displayOrder(quizOptionOrders[idx], q.opts.length).map((oIdx) => {
                      const opt = q.opts[oIdx];
                      const answered = picked !== undefined;
                      const isRightOpt = oIdx === q.ans;
                      const isPickedOpt = oIdx === picked;
                      let cls = 'bg-white border-[#2e1a28]/15 text-[#2e1a28] hover:border-[#7c52aa]';
                      if (answered) {
                        if (isRightOpt) cls = 'bg-[#e6f7f0] border-[#0f8a5f] text-[#0f8a5f]';
                        else if (isPickedOpt) cls = 'bg-[#fdebf0] border-[#d92662] text-[#d92662]';
                        else cls = 'bg-[#f8f5f8] border-[#2e1a28]/10 text-[#6e527a] opacity-75';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={answered}
                          onClick={() => handleSelectQuiz(idx, oIdx)}
                          className={`text-start px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-extrabold transition-all flex items-center justify-between gap-2 ${cls} ${answered ? 'cursor-default' : 'cursor-pointer'}`}
                        >
                          <span>{t(opt, lang)}</span>
                          {answered && isRightOpt && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                          {answered && isPickedOpt && !isRightOpt && <XCircle className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {picked !== undefined && (
                    <div
                      className={`text-xs sm:text-sm font-bold rounded-xl px-3 py-2 ${
                        isCorrect
                          ? 'bg-[#e6f7f0] text-[#0f8a5f]'
                          : 'bg-[#fdebf0] text-[#b41b4e]'
                      }`}
                    >
                      {t(isCorrect ? UI_COPY.lesson.correctMsg : UI_COPY.lesson.wrongMsg, lang)}{' '}
                      {t(q.exp, lang)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {Object.keys(quizAnswers).length === lesson.quiz.length && (
            <div className="rounded-2xl bg-[#f4fbff] border-2 border-[#0096cc]/35 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="font-black text-base text-[#2e1a28] tabular-nums">
                {lang === 'ar'
                  ? `نتيجة الاختبار: ${quizScore} / ${lesson.quiz.length}`
                  : `Quiz Score: ${quizScore} / ${lesson.quiz.length}`}
              </div>
              <button
                type="button"
                onClick={() => {
                  onSfx('click');
                  onSelectLesson(nextId);
                  setTab('learn');
                }}
                className="px-4 py-2 rounded-xl bg-[#c2207f] text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                {t(UI_COPY.lesson.nextLesson, lang)}
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
