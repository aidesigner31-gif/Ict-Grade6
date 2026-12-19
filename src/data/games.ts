import { GameDefinition } from '../types/academy';

export const GAMES_CATALOG: GameDefinition[] = [
  { id: 0, cat: 'contest', name: { ar: '1. من سيربح المليون', en: '1. Who Wants to Be a Millionaire' }, desc: { ar: 'سلم جوائز متصاعد مع وسائل مساعدة ذكية.', en: 'Climbing prize ladder with smart lifelines.' } },
  { id: 1, cat: 'contest', name: { ar: '2. السلم والثعبان', en: '2. Snakes & Ladders' }, desc: { ar: 'ارمِ النرد وتقدم عبر اللوحة بالإجابات الصحيحة.', en: 'Advance across the board with right answers.' } },
  { id: 2, cat: 'contest', name: { ar: '3. عجلة الحظ', en: '3. Wheel of Fortune' }, desc: { ar: 'أدر العجلة واكسب مضاعفات النقاط على الأسئلة.', en: 'Spin the wheel for bonus point multipliers.' } },
  { id: 3, cat: 'contest', name: { ar: '4. تحدي السرعة', en: '4. Speed Challenge' }, desc: { ar: 'أجب بسرعة قبل انتهاء العداد لمضاعفة النقاط.', en: 'Answer fast before the timer runs out.' } },
  { id: 4, cat: 'contest', name: { ar: '5. من صاحب الإجابة الصحيحة؟', en: '5. Who Has the Right Answer?' }, desc: { ar: 'ثلاث شخصيات تتناقش — اكتشف الإجابة السليمة.', en: 'Three heroes debate — pick the correct one.' } },
  { id: 5, cat: 'contest', name: { ar: '6. تحدي الدقيقة الواحدة', en: '6. One-Minute Blitz' }, desc: { ar: 'حقق أعلى رصيد خلال 60 ثانية متواصلة.', en: 'Score as high as you can in 60 seconds.' } },
  { id: 6, cat: 'contest', name: { ar: '7. المسابقة النهائية بين فريقين', en: '7. Two-Team Final Contest' }, desc: { ar: 'تحدي ثنائي بين الفريق الوردي والسماوي.', en: 'Head-to-head match between Pink & Sky teams.' } },

  { id: 7, cat: 'memory', name: { ar: '8. لعبة الذاكرة', en: '8. Memory Match' }, desc: { ar: 'اقلب البطاقات وطابق كل مصطلح بمعناه.', en: 'Flip cards to match terms with meanings.' } },
  { id: 8, cat: 'memory', name: { ar: '9. اكتشف الاختلافات', en: '9. Spot the Differences' }, desc: { ar: 'قارن المشهدين واضغط على الاختلافات الأربعة.', en: 'Compare two scenes and click 4 differences.' } },
  { id: 9, cat: 'memory', name: { ar: '10. اكتشف الخطأ العلمي', en: '10. Spot the Mistake' }, desc: { ar: 'اقرأ الفقرة وحدد العبارة غير الصحيحة.', en: 'Read carefully and click the incorrect statement.' } },
  { id: 10, cat: 'memory', name: { ar: '11. غرفة الهروب', en: '11. Digital Escape Room' }, desc: { ar: 'فك رموز الأبواب الثلاثة للخروج من المختبر.', en: 'Unlock 3 digital doors to escape the lab.' } },
  { id: 11, cat: 'memory', name: { ar: '12. البحث عن الكنز', en: '12. Treasure Hunt' }, desc: { ar: 'ابحث في الخريطة عن الجواهر الأربع المخفية.', en: 'Explore the grid to find 4 hidden gems.' } },
  { id: 12, cat: 'memory', name: { ar: '13. حل الألغاز', en: '13. Tech Riddles' }, desc: { ar: 'ألغاز منطقية مشوقة حول مفاهيم المنهج.', en: 'Logic riddles about curriculum concepts.' } },
  { id: 13, cat: 'memory', name: { ar: '14. من أنا؟', en: '14. Who Am I?' }, desc: { ar: 'تلميحات متدرجة — خمن المصطلح بسرعة!', en: 'Progressive clues — guess the term!' } },
  { id: 14, cat: 'memory', name: { ar: '15. الكلمات المتقاطعة', en: '15. Mini Crossword' }, desc: { ar: 'أكمل المصطلحين التقنيين المتقاطعين.', en: 'Solve two intersecting tech terms.' } },
  { id: 15, cat: 'memory', name: { ar: '16. البحث عن الكلمات', en: '16. Word Search' }, desc: { ar: 'ابحث عن مصطلحات التكنولوجيا داخل الشبكة.', en: 'Find tech words hidden inside the letter grid.' } },

  { id: 16, cat: 'match', name: { ar: '17. صِل المصطلح بالتعريف', en: '17. Match Term to Definition' }, desc: { ar: 'طابق كل مصطلح بتعريفه الصحيح.', en: 'Pair each tech term with its definition.' } },
  { id: 17, cat: 'match', name: { ar: '18. صِل الرمز بالمفهوم', en: '18. Match Icon to Concept' }, desc: { ar: 'اربط الرموز التوضيحية بالمفاهيم الصحيحة.', en: 'Connect visual icons to their concepts.' } },
  { id: 18, cat: 'match', name: { ar: '19. اسحب وأسقط', en: '19. Drag & Drop Sort' }, desc: { ar: 'اسحب البطاقة أو اضغط لنقلها للمجموعة المناسبة.', en: 'Drag or tap each chip into the right zone.' } },
  { id: 19, cat: 'match', name: { ar: '20. رتّب الخطوات الصحيحة', en: '20. Order the Steps' }, desc: { ar: 'رتّب خطوات رفع الملفات على OneDrive بالترتيب السليم.', en: 'Put OneDrive upload steps in logical order.' } },
  { id: 20, cat: 'match', name: { ar: '21. صنّف العناصر في المجموعات', en: '21. Classify by Unit' }, desc: { ar: 'صنّف المفاهيم بين الوحدة الأولى والثانية.', en: 'Sort concepts into Unit 1 or Unit 2.' } },
  { id: 21, cat: 'match', name: { ar: '22. أكمل الجملة الناقصة', en: '22. Fill in the Blank' }, desc: { ar: 'اختر الكلمة المناسبة لإكمال الجملة.', en: 'Pick the right word to complete the sentence.' } },

  { id: 22, cat: 'scenario', name: { ar: '23. صح أم خطأ', en: '23. True or False' }, desc: { ar: 'تحديات سريعة للحكم على العبارات الرقمية.', en: 'Fast rounds judging digital statements.' } },
  { id: 23, cat: 'scenario', name: { ar: '24. اختر الإجابة الصحيحة', en: '24. Multiple Choice Blitz' }, desc: { ar: 'بنك أسئلة متجدد مع تفسير فوري.', en: 'Shuffled question bank with instant feedback.' } },
  { id: 24, cat: 'scenario', name: { ar: '25. ماذا ستفعل لو كنت مكانه؟', en: '25. What Would You Do?' }, desc: { ar: 'مواقف حياتية تتطلب تصرفاً رقمياً مسؤولاً.', en: 'Real-life cases needing smart digital actions.' } },
  { id: 25, cat: 'scenario', name: { ar: '26. محاكاة المواقف الواقعية', en: '26. Real-World Simulation' }, desc: { ar: 'قرارات متسلسلة للتعامل مع تحديات الإنترنت.', en: 'Handle everyday Internet challenges safely.' } },
  { id: 26, cat: 'scenario', name: { ar: '27. تحدي اتخاذ القرار', en: '27. Decision Challenge' }, desc: { ar: 'آمن أم خطر؟ فكر جيداً قبل الضغط.', en: 'Safe or risky? Think before clicking.' } },
  { id: 27, cat: 'scenario', name: { ar: '28. اكتشف الشخصية الغامضة', en: '28. Mystery Tech Role' }, desc: { ar: 'تعرّف على الأداة المختبئة خلف الوصف.', en: 'Identify the tool described by the clue.' } },
  { id: 28, cat: 'scenario', name: { ar: '29. افتح القفل الإلكتروني', en: '29. Unlock the Padlock' }, desc: { ar: 'فك الأرقام الأربعة للقفل عبر حل الأسئلة.', en: 'Unlock 4 rings by answering correctly.' } },
  { id: 29, cat: 'scenario', name: { ar: '30. تحدي جمع النجوم', en: '30. Star Collector Challenge' }, desc: { ar: 'اجمع النجوم وأجب سؤال المكافأة المضاعفة!', en: 'Collect 5 stars then win the bonus question!' } },
];
