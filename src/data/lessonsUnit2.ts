import { Lesson } from '../types/academy';

export const UNIT2_LESSONS: Lesson[] = [
  {
    id: 6,
    unit: 2,
    unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Safety & Security Precautions' },
    num: 1,
    title: { ar: 'عالم الألعاب الإلكترونية: متعة وأمان', en: 'Electronic Games: Fun & Safety' },
    heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
    intro: {
      ar: 'الألعاب الإلكترونية ممتعة جداً! لكن كيف تحمي جسمك وبياناتك ومشاعرك وتلعب بذكاء وأمان؟',
      en: 'Video games are fun! But how do you protect your body, data, and feelings while playing safely?',
    },
    objectives: [
      { ar: 'يعرّف الألعاب الإلكترونية ويميّز بين مخاطرها الجسدية والأمنية والنفسية.', en: 'Define video games and distinguish physical, security, and psychological risks.' },
      { ar: 'يشرح طرق تجنّب كل نوع من المخاطر أثناء اللعب.', en: 'Explain how to avoid each risk category while gaming.' },
      { ar: 'يقدّر دور الأسرة في وضع قواعد للّعب والموازنة مع الرياضة والهوايات.', en: 'Recognize the family role in setting rules and balancing hobbies.' },
    ],
    summary: {
      ar: 'الألعاب الإلكترونية هي ألعاب توجد على الأجهزة الإلكترونية وتعتمد على عالم افتراضي يتفاعل فيه اللاعب مع الجهاز أو لاعبين آخرين. لكن الإفراط فيها يسبب 3 أنواع من المخاطر: (1) الجسدية مثل آلام الظهر والرقبة وجفاف العين وتشوش الرؤية وزيادة الوزن. (2) الأمنية مثل مشاركة البيانات الشخصية مع الغرباء، روابط الفيروسات وسرقة المعلومات. (3) النفسية مثل العدوانية والتنمر والتأثير على الدراسة والنوم والعائلة. لتجنّبها: خذ فترات راحة، مارس الرياضة، لا تشارك بياناتك، العب مع الأصدقاء والعائلة فقط، وفعّل إعدادات الخصوصية بالتعاون مع والديك.',
      en: 'Electronic games run on digital devices in a virtual world. Excess or careless gaming causes 3 risk types: (1) Physical — back/neck pain, dry eyes, blurred vision, weight gain. (2) Security — sharing personal info with strangers, clicking malicious links/viruses, account theft. (3) Psychological — aggression, bullying, harming study, sleep, and family time. Stay safe by taking breaks, exercising, protecting personal info, playing only with trusted friends/family, enabling privacy settings, and following family rules.',
    },
    detailedSections: [
      {
        heading: { ar: 'المخاطر الثلاثة للألعاب الإلكترونية وكيفية تجنّبها', en: 'The 3 Gaming Risks & How to Avoid Them' },
        layout: 'grid',
        items: [
          {
            title: { ar: '1. المخاطر الجسدية', en: '1. Physical Risks' },
            description: { ar: 'أضرار تصيب الجسم نتيجة الجلوس الطويل بوضع خطأ:', en: 'Harm caused by long sessions and poor posture:' },
            points: [
              { ar: 'آلام في الظهر والرقبة، جفاف العين وتشوش الرؤية', en: 'Back/neck pain, dry eyes & blurred vision' },
              { ar: 'قلة الرياضة وزيادة الوزن', en: 'Lack of exercise & weight gain' },
              { ar: 'الوقاية: أخذ فترات راحة + ممارسة الرياضة', en: 'Fix: Regular breaks + physical exercise' },
            ],
            tag: { ar: 'صحة الجسم', en: 'Body Health' },
          },
          {
            title: { ar: '2. المخاطر الأمنية', en: '2. Security Risks' },
            description: { ar: 'تهديدات في الدردشة مع الغرباء والروابط الضارة:', en: 'Threats from strangers in chat & malicious links:' },
            points: [
              { ar: 'مشاركة الاسم الكامل، العنوان، رقم الهاتف مع مجهولين', en: 'Sharing full name, address, or phone with strangers' },
              { ar: 'الروابط الغريبة التي تسرق المعلومات أو تنشر الفيروسات', en: 'Strange links causing data theft or viruses' },
              { ar: 'الوقاية: اللعب مع العائلة/الأصدقاء + إعدادات الخصوصية', en: 'Fix: Play with family/friends + privacy settings' },
            ],
            tag: { ar: 'حماية البيانات', en: 'Data Safety' },
          },
          {
            title: { ar: '3. المخاطر النفسية', en: '3. Psychological Risks' },
            description: { ar: 'تأثيرات سلبية على المشاعر والسلوك والعلاقات:', en: 'Negative impact on mood, behavior, and relationships:' },
            points: [
              { ar: 'المشاعر العدوانية، القلق، الاكتئاب، والتعرض للتنمر', en: 'Aggression, anxiety, depression & bullying' },
              { ar: 'التأثير السلبي على الدراسة والنوم والأسرة', en: 'Hurting study, sleep & family time' },
              { ar: 'الوقاية: عدم الرد على المتنمرين + إبلاغ الوالدين', en: 'Fix: Do not reply to bullies + tell parents' },
            ],
            tag: { ar: 'الصحة النفسية', en: 'Mental Health' },
          },
        ],
      },
      {
        heading: { ar: 'دور الأسرة في الحد من مخاطر الألعاب', en: 'Role of the Family' },
        layout: 'compare',
        items: [
          { title: { ar: 'وضع قواعد واضحة', en: 'Clear Rules' }, description: { ar: 'يضع الأهل قواعد لوقت اللعب ونوع الألعاب ويلتزم بها الطالب.', en: 'Parents set rules for play time and suitable games; students cooperate.' } },
          { title: { ar: 'المشاركة والحوار والموازنة', en: 'Dialogue & Balance' }, description: { ar: 'حوار مفتوح حول أي مشكلة، والموازنة بين اللعب والهوايات كالقراءة والرسم والرياضة.', en: 'Open talk about problems and balancing games with reading, art, and sports.' } },
        ],
      },
    ],
    terms: [
      { term: { ar: 'المخاطر الجسدية', en: 'Physical Risks' }, def: { ar: 'مثل آلام الظهر والرقبة وجفاف العين والصداع وزيادة الوزن.', en: 'Back/neck pain, dry eyes, headaches, and weight gain.' } },
      { term: { ar: 'المخاطر الأمنية', en: 'Security Risks' }, def: { ar: 'مثل سرقة البيانات الشخصية والقرصنة والفيروسات والروابط الضارة.', en: 'Data theft, hacking, viruses, and suspicious links.' } },
      { term: { ar: 'المخاطر النفسية', en: 'Psychological Risks' }, def: { ar: 'مثل القلق والاكتئاب والعزلة والتنمر والمشاعر العدوانية.', en: 'Anxiety, depression, isolation, bullying, and aggression.' } },
    ],
    examples: [
      { text: { ar: 'استخدام اسم مستعار وإعدادات الخصوصية داخل اللعبة.', en: 'Using a nickname and enabling privacy settings inside the game.' }, enriched: false },
      { text: { ar: 'أخذ استراحة للنظر بعيداً عن الشاشة وممارسة الرياضة.', en: 'Taking breaks to look away from the screen and exercising.' }, enriched: false },
      { text: { ar: 'عدم الضغط على رابط يعد بربح عملات مجانية داخل اللعبة وإبلاغ الوالدين.', en: 'Refusing a link promising free game coins and telling parents.' }, enriched: true },
    ],
    mindMap: {
      center: { ar: 'الألعاب الإلكترونية', en: 'Electronic Games' },
      branches: [
        { title: { ar: 'جسدية', en: 'Physical' }, color: '#d96a00', children: [
          { label: { ar: 'الأعراض', en: 'Symptoms' }, info: { ar: 'آلام الظهر والرقبة وجفاف العين وزيادة الوزن.', en: 'Back/neck pain, dry eyes, weight gain.' } },
          { label: { ar: 'الوقاية', en: 'Prevention' }, info: { ar: 'فترات راحة وممارسة الرياضة.', en: 'Breaks and physical activity.' } },
        ]},
        { title: { ar: 'أمنية', en: 'Security' }, color: '#c53030', children: [
          { label: { ar: 'المخاطر', en: 'Risks' }, info: { ar: 'سرقة البيانات، الفيروسات، الغرباء.', en: 'Data theft, viruses, strangers.' } },
          { label: { ar: 'الوقاية', en: 'Prevention' }, info: { ar: 'إعدادات الخصوصية وعدم مشاركة البيانات.', en: 'Privacy settings and no personal info.' } },
        ]},
        { title: { ar: 'نفسية', en: 'Psychological' }, color: '#7c52aa', children: [
          { label: { ar: 'المخاطر', en: 'Risks' }, info: { ar: 'القلق، الاكتئاب، العدوانية، التنمر.', en: 'Anxiety, depression, aggression, bullying.' } },
          { label: { ar: 'دور الأسرة', en: 'Family Role' }, info: { ar: 'تحديد الوقت والموازنة والحوار المفتوح.', en: 'Time limits, balance, and open talk.' } },
        ]},
      ],
    },
    modelType: 'gaming',
    activityType: 'safetyAudit',
    quiz: [
      {
        type: 'mcq',
        q: { ar: 'من المخاطر الجسدية للألعاب الإلكترونية:', en: 'Which is a physical risk of electronic games?' },
        opts: [{ ar: 'سرقة المعلومات', en: 'Data theft' }, { ar: 'التنمر', en: 'Bullying' }, { ar: 'آلام الظهر والرقبة', en: 'Back and neck pain' }, { ar: 'القرصنة', en: 'Hacking' }],
        ans: 2,
        exp: { ar: 'آلام الظهر والرقبة وجفاف العين من المخاطر الجسدية.', en: 'Back/neck pain and dry eyes are physical risks.' },
      },
      {
        type: 'tf',
        q: { ar: 'القلق والاكتئاب من المخاطر الأمنية للإفراط في لعب الألعاب الإلكترونية.', en: 'Anxiety and depression are security risks of excessive gaming.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: القلق والاكتئاب والعدوانية من المخاطر النفسية.', en: 'False: Anxiety, depression, and aggression are psychological risks.' },
      },
      {
        type: 'mcq',
        q: { ar: 'عند تعرضك للتنمر داخل لعبة إلكترونية يجب عليك:', en: 'If bullied inside an online game, you should:' },
        opts: [{ ar: 'الرد بإساءة', en: 'Reply rudely' }, { ar: 'عدم الرد وإبلاغ والديك', en: 'Do not reply and tell parents' }, { ar: 'مشاركة عنوانك', en: 'Share your address' }, { ar: 'إرسال صورتك', en: 'Send your photo' }],
        ans: 1,
        exp: { ar: 'تجاهل المتنمر وإبلاغ الأهل أو مسؤولي اللعبة هو التصرف الآمن.', en: 'Ignore bullies and report them to parents or moderators.' },
      },
    ],
    frequentQuestions: [
      {
        type: 'mcq',
        frequency: 11,
        source: { ar: 'القليوبية + الإسماعيلية + دمياط + أسيوط + الأقصر', en: 'Qalyubia + Ismailia + Damietta + Assiut + Luxor' },
        q: { ar: 'آلام الظهر والرقبة وجفاف العين تُعد من المخاطر ........ للألعاب الإلكترونية.', en: 'Back/neck pain and dry eyes are ........ risks of electronic games.' },
        opts: [{ ar: 'الجسدية', en: 'Physical' }, { ar: 'النفسية', en: 'Psychological' }, { ar: 'الأمنية', en: 'Security' }, { ar: 'التعليمية', en: 'Educational' }],
        ans: 0,
        exp: { ar: 'كل ما يصيب الجسم (ظهر، رقبة، عين، وزن) مخاطر جسدية.', en: 'Effects on the body (back, neck, eyes, weight) are physical risks.' },
      },
      {
        type: 'mcq',
        frequency: 10,
        source: { ar: 'القليوبية + الشرقية + الإسماعيلية + قنا', en: 'Qalyubia + Sharqia + Ismailia + Qena' },
        q: { ar: 'يمكن أن تسبب الألعاب الإلكترونية بعض المخاطر النفسية مثل:', en: 'Electronic games can cause psychological risks such as:' },
        opts: [{ ar: 'آلام الرقبة', en: 'Neck pain' }, { ar: 'التوتر والعزلة والعدوانية', en: 'Stress, isolation & aggression' }, { ar: 'زيادة الوزن', en: 'Weight gain' }, { ar: 'جفاف العين', en: 'Dry eyes' }],
        ans: 1,
        exp: { ar: 'التوتر والعزلة والقلق والعدوانية مخاطر نفسية.', en: 'Stress, isolation, anxiety, and aggression are psychological risks.' },
      },
      {
        type: 'mcq',
        frequency: 8,
        source: { ar: 'القليوبية + الغربية + سلاح التلميذ', en: 'Qalyubia + Gharbia + Textbook' },
        q: { ar: 'السماح للغرباء بالوصول إلى اسمك أو بريدك الإلكتروني يُعد من المخاطر:', en: 'Allowing strangers access to your name or email is a ........ risk.' },
        opts: [{ ar: 'الجسدية', en: 'Physical' }, { ar: 'الأمنية', en: 'Security' }, { ar: 'النفسية', en: 'Psychological' }, { ar: 'الحركية', en: 'Mobility' }],
        ans: 1,
        exp: { ar: 'تسريب البيانات الشخصية واختراق الحسابات مخاطر أمنية.', en: 'Personal info leaks and hacking are security risks.' },
      },
    ],
  },
  {
    id: 7,
    unit: 2,
    unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Safety & Security Precautions' },
    num: 2,
    title: { ar: 'حماية بياناتي الرقمية', en: 'Protecting My Digital Data' },
    heroHost: { ar: 'البطلة نورة', en: 'Hero Noura' },
    intro: {
      ar: 'كيف تميّز الموقع الآمن من المزيّف؟ وما هي الطرق الأربع القوية لحماية بياناتك الشخصية؟',
      en: 'How do you spot a safe website? And what are the 4 strong ways to protect your digital data?',
    },
    objectives: [
      { ar: 'يميّز بين علامات المواقع الآمنة (https والقفل) وغير الآمنة.', en: 'Distinguish signs of safe (https & padlock) vs unsafe websites.' },
      { ar: 'يشرح الطرق الأربع لحماية البيانات: كلمة المرور القوية، البصمة/الوجه، MFA، والتشفير.', en: 'Explain 4 data protection methods: Strong Password, Biometrics, MFA, Full Encryption.' },
      { ar: 'يحدّد مسؤوليته الشخصية عند تعرض بياناته للخطر.', en: 'Identify personal responsibility if data is compromised.' },
    ],
    summary: {
      ar: 'المواقع الآمنة تتميز بوجود رمز القفل بجانب العنوان وبدء الرابط بـ https:// (بدلاً من http://) وتصميم منظم وسياسات خصوصية واضحة. ولحماية بياناتنا نستخدم 4 طرق: (1) كلمة مرور قوية (8 أحرف على الأقل: كبيرة وصغيرة وأرقام ورموز، مختلفة لكل حساب). (2) البصمة والتعرّف على الوجه (أكثر أماناً من كلمة المرور العادية). (3) المصادقة متعددة العوامل (MFA) وتتطلب طريقتين على الأقل لتحديد الهوية. (4) برامج التشفير الكامل لحماية البيانات. وإذا تعرضت للخطر أبلغ أحد والديك أو السلطات المسؤولة.',
      en: 'Safe websites show a padlock icon and start with https:// (not http://), with clear ownership and privacy policies. Four ways to protect data: (1) Strong password (8+ chars, upper/lowercase, numbers, symbols, unique per account). (2) Fingerprint & Face Recognition (more secure than ordinary passwords). (3) Multi-Factor Authentication (MFA — at least 2 ways to verify identity). (4) Full Encryption software. If data is threatened, tell a parent/trusted adult and report theft to authorities.',
    },
    detailedSections: [
      {
        heading: { ar: 'التمييز بين المواقع الآمنة وغير الآمنة', en: 'Safe vs Unsafe Websites' },
        layout: 'compare',
        items: [
          {
            title: { ar: 'علامات المواقع الآمنة', en: 'Signs of Safe Websites' },
            description: { ar: 'تحقق من هذه العلامات قبل إدخال أي بيانات:', en: 'Verify these signs before entering any info:' },
            points: [
              { ar: 'وجود رمز القفل بجانب عنوان الموقع', en: 'Padlock icon beside the website URL' },
              { ar: 'بدء الرابط بـ https بدلاً من http (اتصال مشفر)', en: 'URL begins with https instead of http (encrypted)' },
              { ar: 'تصميم منظم وجهة مالكة وسياسة خصوصية واضحة', en: 'Clean layout, clear owner & privacy policy' },
              { ar: 'لا تطلب بيانات شخصية غير ضرورية', en: 'Does not ask for unnecessary personal info' },
            ],
          },
          {
            title: { ar: 'علامات المواقع غير الآمنة', en: 'Signs of Unsafe Websites' },
            description: { ar: 'ابتعد فوراً إذا لاحظت أياً من الآتي:', en: 'Leave immediately if you notice:' },
            points: [
              { ar: 'روابط مجهولة وإعلانات مزعجة كثيرة', en: 'Unknown links and annoying pop-up ads' },
              { ar: 'أخطاء لغوية وإملائية كثيرة', en: 'Many spelling and grammar mistakes' },
              { ar: 'طلب كلمات المرور والبيانات البنكية بطرق مشبوهة', en: 'Suspiciously requesting passwords or bank info' },
            ],
          },
        ],
      },
      {
        heading: { ar: 'الطرق الأربع لحماية بياناتي وخصوصيتي', en: '4 Ways to Protect My Data & Privacy' },
        layout: 'grid',
        items: [
          { title: { ar: '1. كلمة المرور القوية', en: '1. Strong Password' }, description: { ar: '8 أحرف على الأقل تشمل حروفاً كبيرة وصغيرة وأرقاماً ورموزاً عشوائية، ومختلفة لكل حساب، ولا تشاركها أبداً.', en: 'At least 8 characters mixing upper/lower letters, numbers, and symbols. Unique per account; never share.' }, tag: { ar: '8+ أحرف', en: '8+ chars' } },
          { title: { ar: '2. البصمة والتعرّف على الوجه', en: '2. Fingerprint & Face ID' }, description: { ar: 'تستخدمها الأجهزة الحديثة وهي أكثر أماناً من كلمة المرور العادية.', en: 'Modern biometrics that are more secure than ordinary passwords.' }, tag: { ar: 'أكثر أماناً', en: 'High Security' } },
          { title: { ar: '3. المصادقة متعددة العوامل (MFA)', en: '3. Multi-Factor Auth (MFA)' }, description: { ar: 'تتطلب طريقتين على الأقل لتحديد وتأكيد هويتك (مثل كلمة مرور + رمز تحقق).', en: 'Requires at least two methods to confirm your identity (e.g. password + OTP).' }, tag: { ar: 'طريقتان على الأقل', en: '2+ Methods' } },
          { title: { ar: '4. برامج التشفير الكامل', en: '4. Full Encryption Software' }, description: { ar: 'تحمي بياناتك بحيث لا يستطيع أحد غيرك الوصول إليها أو قراءتها.', en: 'Scrambles data so only you (authorized users) can read it.' }, tag: { ar: 'حماية البيانات', en: 'Data Protection' } },
        ],
      },
    ],
    terms: [
      { term: { ar: 'المصادقة متعددة العوامل (MFA)', en: 'MFA' }, def: { ar: 'تتطلب طريقتين على الأقل لتحديد هويتك.', en: 'Requires at least 2 ways to verify your identity.' } },
      { term: { ar: 'التشفير الكامل', en: 'Full Encryption' }, def: { ar: 'برامج تحمي بياناتك بحيث تستطيع أنت فقط الوصول إليها.', en: 'Software protecting your data so only you can access it.' } },
      { term: { ar: 'https://', en: 'https://' }, def: { ar: 'يدل على أن الاتصال بالموقع مشفر وآمن.', en: 'Indicates an encrypted, secure website connection.' } },
    ],
    examples: [
      { text: { ar: 'كلمة مرور قوية مثل iCA#7kL9 أو Qw!8Zx^g بدلاً من 123456.', en: 'Strong password like iCA#7kL9 or Qw!8Zx^g instead of 123456.' }, enriched: false },
      { text: { ar: 'استخدام كلمة مرور + بصمة الإصبع معاً لزيادة الأمان.', en: 'Combining a password + fingerprint together for stronger security.' }, enriched: false },
      { text: { ar: 'إبلاغ والديك والسلطات المسؤولة عند الاشتباه في سرقة بيانات.', en: 'Telling parents and authorities if data theft occurs.' }, enriched: false },
    ],
    mindMap: {
      center: { ar: 'حماية بياناتي الرقمية', en: 'Protecting My Data' },
      branches: [
        { title: { ar: 'المواقع الآمنة', en: 'Safe Sites' }, color: '#15803d', children: [
          { label: { ar: 'https ورمز القفل', en: 'https & Padlock' }, info: { ar: 'علامة الاتصال المشفر والآمن.', en: 'Signals an encrypted connection.' } },
          { label: { ar: 'الخصوصية واضحة', en: 'Clear Policy' }, info: { ar: 'تصميم منظم دون إعلانات مزعجة.', en: 'Clean layout without spam ads.' } },
        ]},
        { title: { ar: 'طرق الحماية الأربع', en: '4 Protections' }, color: '#c2207f', children: [
          { label: { ar: 'كلمة مرور 8+', en: 'Strong Password' }, info: { ar: 'حروف كبيرة وصغيرة وأرقام ورموز.', en: 'Upper, lower, numbers, and symbols.' } },
          { label: { ar: 'MFA وبصمة/وجه', en: 'MFA & Biometrics' }, info: { ar: 'طريقتان على الأقل وبصمة الإصبع أو الوجه.', en: 'At least 2 methods + biometrics.' } },
          { label: { ar: 'التشفير الكامل', en: 'Full Encryption' }, info: { ar: 'يحمي الملفات من القراءة غير المصرح بها.', en: 'Blocks unauthorized reading of files.' } },
        ]},
        { title: { ar: 'المسؤولية', en: 'Responsibility' }, color: '#0096cc', children: [
          { label: { ar: 'إبلاغ راشد', en: 'Tell an Adult' }, info: { ar: 'أخبر والديك أو السلطات عند سرقة البيانات.', en: 'Tell parents or report to authorities.' } },
        ]},
      ],
    },
    modelType: 'security',
    activityType: 'passwordLab',
    quiz: [
      {
        type: 'mcq',
        q: { ar: 'تتطلب ........ طريقتين على الأقل لتحديد هويتك.', en: '........ requires at least two ways to confirm your identity.' },
        opts: [{ ar: 'المصادقة متعددة العوامل MFA', en: 'Multi-Factor Authentication (MFA)' }, { ar: 'البصمة فقط', en: 'Fingerprint only' }, { ar: 'كلمة المرور فقط', en: 'Password only' }, { ar: 'التشفير', en: 'Encryption' }],
        ans: 0,
        exp: { ar: 'MFA تتطلب عاملين/طريقتين على الأقل لتأكيد الهوية.', en: 'MFA requires at least two verification factors.' },
      },
      {
        type: 'tf',
        q: { ar: 'كلمة المرور القوية تتكون من أرقام فقط لتكون أسهل في الحفظ.', en: 'A strong password should contain numbers only.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: يجب أن تتكون من 8 أحرف على الأقل تشمل حروفاً كبيرة وصغيرة وأرقاماً ورموزاً.', en: 'False: It needs 8+ mixed letters, numbers, and symbols.' },
      },
      {
        type: 'mcq',
        q: { ar: 'يمكن التعرف على الموقع الآمن من خلال بدء الرابط بـ:', en: 'A safe website URL starts with:' },
        opts: [{ ar: 'http', en: 'http' }, { ar: 'https', en: 'https' }, { ar: 'html', en: 'html' }, { ar: 'hp', en: 'hp' }],
        ans: 1,
        exp: { ar: 'https يدل على اتصال مشفر وآمن مع رمز القفل.', en: 'https indicates an encrypted, secure connection.' },
      },
    ],
    frequentQuestions: [
      {
        type: 'mcq',
        frequency: 12,
        source: { ar: 'الإسكندرية + كفر الشيخ + أسيوط + قنا + التقييمات', en: 'Alexandria + Kafr El Sheikh + Assiut + Qena' },
        q: { ar: 'تتطلب المصادقة متعددة العوامل ........ على الأقل لتحديد هويتك.', en: 'MFA requires at least ........ to verify your identity.' },
        opts: [{ ar: 'طريقة واحدة', en: 'One way' }, { ar: 'طريقتين', en: 'Two ways' }, { ar: 'ثلاث طرق', en: 'Three ways' }, { ar: 'خمس طرق', en: 'Five ways' }],
        ans: 1,
        exp: { ar: 'طريقتين على الأقل (مثل كلمة المرور + رمز SMS أو بصمة).', en: 'At least two ways (e.g. password + OTP or biometric).' },
      },
      {
        type: 'tf',
        frequency: 10,
        source: { ar: 'الشرقية + المنيا + الدقهلية + سلاح التلميذ', en: 'Sharqia + Minya + Dakahlia' },
        q: { ar: 'كلمات المرور التي تتكون من 8 حروف على الأقل وأرقام ورموز عشوائية هي الأكثر أماناً.', en: 'Passwords with at least 8 mixed letters, numbers, and symbols are the safest.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 0,
        exp: { ar: 'صح: التنوع والطول (8+) يجعلان التخمين صعباً جداً.', en: 'True: Length (8+) and variety prevent guessing.' },
      },
      {
        type: 'mcq',
        frequency: 9,
        source: { ar: 'بني سويف + دمياط + سلاح التلميذ', en: 'Beni Suef + Damietta + Textbook' },
        q: { ar: 'يعمل ........ على حماية معلوماتك حتى لا يستطيع أحد الوصول إليها.', en: '........ protects your info so no unauthorized person can access it.' },
        opts: [{ ar: 'التشفير الكامل', en: 'Full Encryption' }, { ar: 'القرصنة', en: 'Hacking' }, { ar: 'البرمجيات الخبيثة', en: 'Malware' }, { ar: 'إزالة البرامج', en: 'Uninstalling' }],
        ans: 0,
        exp: { ar: 'التشفير الكامل يحمي سرية البيانات المخزنة والمرسلة.', en: 'Full encryption keeps stored and transmitted data private.' },
      },
    ],
  },
  {
    id: 8,
    unit: 2,
    unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Safety & Security Precautions' },
    num: 3,
    title: { ar: 'كن بطل الأمن السيبراني', en: 'Be a Cybersecurity Hero' },
    heroHost: { ar: 'البطل زين', en: 'Hero Zain' },
    intro: {
      ar: 'كلمة مرورك تشبه مفتاح منزلك! هيا نتعلم خطة الأمان الخماسية ونواجه البرمجيات الخبيثة وانتحال الصفة.',
      en: 'Your password is like your house key! Let us learn the 5-step safety plan and defeat malware and spoofing.',
    },
    objectives: [
      { ar: 'يعرّف مفهوم الأمن السيبراني لحماية الأجهزة والمعلومات.', en: 'Define cybersecurity as protecting devices and personal info.' },
      { ar: 'يطبق خطة احتياطات الأمان الخمس على الإنترنت.', en: 'Apply the 5-step Internet safety plan.' },
      { ar: 'يشرح قضايا الأمن السيبراني: برمجيات التخويف (Scareware) وانتحال الصفة (Spoofing).', en: 'Explain Malware/Scareware and Spoofing/Impersonation and how to handle them.' },
    ],
    summary: {
      ar: 'الأمن السيبراني هو حماية أجهزتنا (الموبايل والكمبيوتر) ومعلوماتنا الشخصية (الصور وأرقام الهواتف) من أي خطر على الإنترنت مثل المتسللين (الهاكرز) أو الفيروسات. تشمل خطة الأمان الخمس خطوات: كلمة مرور قوية تتغير كل 3 شهور، المشاركة الآمنة (عدم نشر العنوان/الهاتف/المدرسة/الصور الشخصية)، عدم التواصل مع الغرباء، استخدام برامج الحماية من الفيروسات، واستخدام متصفحات الإنترنت الآمنة. ومن أخطر القضايا: البرمجيات الخبيثة (مثل برمجية التخويف Scareware) وانتحال الصفة (التظاهر بشخصية مشهورة أو شركة لسرقة بياناتك).',
      en: 'Cybersecurity protects devices (phones, computers) and personal info (photos, phone numbers) from online threats like hackers and viruses. The 5-step safety plan: (1) Strong password changed every 3 months, (2) Safe sharing (never post phone, address, school, or private photos), (3) Avoid strangers, (4) Antivirus software, (5) Safe browsers. Key threats: Malware (most dangerous; e.g. Scareware warning you to click a link that IS the virus) and Spoofing (impersonating a company or celebrity to steal info/money).',
    },
    detailedSections: [
      {
        heading: { ar: 'خطة احتياطات الأمان على الإنترنت (5 خطوات)', en: '5-Step Internet Safety Plan' },
        layout: 'steps',
        items: [
          { title: { ar: '1. كلمة المرور القوية', en: '1. Strong Password' }, description: { ar: 'فكّر في كلمة صعبة التخمين واحرص على تغييرها كل 3 شهور.', en: 'Create a hard-to-guess password and change it every 3 months.' } },
          { title: { ar: '2. المشاركة الآمنة', en: '2. Safe Sharing' }, description: { ar: 'لا تشارك الصور الشخصية أو أرقام الهواتف أو العنوان أو اسم المدرسة. يمكنك مشاركة الهوايات والرسومات والأفكار الإيجابية.', en: 'Never share phone, address, school, or personal photos. Share hobbies, drawings, and positive ideas.' } },
          { title: { ar: '3. التعامل مع الغرباء', en: '3. Handling Strangers' }, description: { ar: 'لا تتواصل مع أشخاص لا تعرفهم أو لا تشعر بالارتياح معهم.', en: 'Do not communicate with strangers or anyone who makes you uncomfortable.' } },
          { title: { ar: '4. برامج الحماية من الفيروسات', en: '4. Antivirus Software' }, description: { ar: 'استخدم برامج مكافحة الفيروسات لحماية الجهاز وفحصه.', en: 'Use antivirus programs to detect and remove threats.' } },
          { title: { ar: '5. متصفحات الإنترنت الآمنة', en: '5. Safe Web Browsers' }, description: { ar: 'تصفح فقط عبر متصفحات ومواقع آمنة وتجنب Wi-Fi غير الآمنة.', en: 'Use safe browsers and avoid unsecured public Wi-Fi.' } },
        ],
      },
      {
        heading: { ar: 'قضايا الأمن السيبراني الخطيرة', en: 'Major Cybersecurity Issues' },
        layout: 'compare',
        items: [
          {
            title: { ar: 'البرمجيات الخبيثة وبرمجية التخويف (Scareware)', en: 'Malware & Scareware' },
            description: { ar: 'أخطر التهديدات السيبرانية وقد تنتشر عبر شبكات Wi-Fi غير الآمنة. برمجية التخويف تخبرك بالضغط على رابط للتخلص من فيروس بينما الرابط هو الفيروس نفسه!', en: 'Most dangerous threat; often via unsafe Wi-Fi. Scareware tells you to click a link to remove a virus — the link IS the virus!' },
            points: [
              { ar: 'الحل: تجاهل الرسالة ولا تضغط على الرابط', en: 'Fix: Ignore the message & never click the link' },
              { ar: 'تأكد من مصدر الرسالة دائماً', en: 'Always verify the sender' },
            ],
          },
          {
            title: { ar: 'انتحال الصفة (Spoofing)', en: 'Spoofing / Impersonation' },
            description: { ar: 'يتظاهر المجرمون بأنهم شركة أو شخصية مشهورة لإجبارك على كشف معلوماتك الشخصية أو أموالك.', en: 'Cybercriminals pretend to be a company or celebrity to trick you into revealing personal info or money.' },
            points: [
              { ar: 'الحل: عدم مشاركة معلوماتك أبداً', en: 'Fix: Never share personal info' },
              { ar: 'إبلاغ شخص بالغ موثوق فوراً', en: 'Report to a trusted adult immediately' },
            ],
          },
        ],
      },
    ],
    terms: [
      { term: { ar: 'الأمن السيبراني', en: 'Cybersecurity' }, def: { ar: 'حماية أجهزتنا ومعلوماتنا الشخصية من أي خطر على الإنترنت كالهاكرز والفيروسات.', en: 'Protecting devices and personal info from online threats like hackers and viruses.' } },
      { term: { ar: 'برمجية التخويف (Scareware)', en: 'Scareware' }, def: { ar: 'برمجية تخبرك بالضغط على رابط للتخلص من فيروس بينما هي نفسها الفيروس.', en: 'Fake warning urging you to click a link to remove a virus that IS malware.' } },
      { term: { ar: 'انتحال الصفة (Spoofing)', en: 'Spoofing' }, def: { ar: 'تظاهر شخص بأنه شركة أو شخصية مشهورة لسرقة بياناتك وأموالك.', en: 'Pretending to be a trusted person or company to steal data or money.' } },
    ],
    examples: [
      { text: { ar: 'تشبيه كلمة المرور بمفتاح المنزل: إذا أعطيتها لغريب قد يسرق ممتلكاتك.', en: 'Password = house key: giving it to a stranger risks your belongings.' }, enriched: false },
      { text: { ar: 'مشاركة هواياتك ورسوماتك الإيجابية دون نشر رقم هاتفك أو عنوانك.', en: 'Sharing hobbies and drawings safely without posting your phone or address.' }, enriched: false },
      { text: { ar: 'عدم النقر على رابط يزعم فوزك بجائزة أو إصابة جهازك بفيروس.', en: 'Never clicking a link claiming you won a prize or have a virus.' }, enriched: false },
    ],
    mindMap: {
      center: { ar: 'الأمن السيبراني', en: 'Cybersecurity' },
      branches: [
        { title: { ar: 'خطة الأمان', en: 'Safety Plan' }, color: '#15803d', children: [
          { label: { ar: 'تغيير كل 3 شهور', en: 'Change / 3 Months' }, info: { ar: 'تحديث كلمة المرور القوية بانتظام.', en: 'Refresh strong passwords regularly.' } },
          { label: { ar: 'مضاد فيروسات ومتصفح آمن', en: 'Antivirus & Browser' }, info: { ar: 'حماية مستمرة وتجنب الغرباء.', en: 'Ongoing protection and avoiding strangers.' } },
        ]},
        { title: { ar: 'البرمجيات الخبيثة', en: 'Malware' }, color: '#c53030', children: [
          { label: { ar: 'التخويف Scareware', en: 'Scareware' }, info: { ar: 'إنذار كاذب يدفعك للضغط على رابط ضار.', en: 'Fake alert tricking you into clicking malware.' } },
          { label: { ar: 'Wi-Fi غير آمن', en: 'Unsafe Wi-Fi' }, info: { ar: 'يعرض جهازك لخطر البرمجيات الخبيثة.', en: 'Exposes your device to malware attacks.' } },
        ]},
        { title: { ar: 'انتحال الصفة', en: 'Spoofing' }, color: '#7c52aa', children: [
          { label: { ar: 'التظاهر بهوية أخرى', en: 'Fake Identity' }, info: { ar: 'ادعاء تمثيل شركة أو شخصية مشهورة.', en: 'Posing as a company or famous person.' } },
          { label: { ar: 'لا تشارك بياناتك', en: 'Never Share' }, info: { ar: 'تحميك من سرقة البيانات والأموال.', en: 'Prevents theft of info and money.' } },
        ]},
      ],
    },
    modelType: 'shield',
    activityType: 'phishingSpotter',
    quiz: [
      {
        type: 'mcq',
        q: { ar: 'تظاهر أشخاص بأنهم شركة أو شخصية مشهورة لسرقة معلوماتك يُسمى:', en: 'Pretending to be a company or famous person to steal info is called:' },
        opts: [{ ar: 'انتحال الصفة (Spoofing)', en: 'Spoofing' }, { ar: 'التشفير', en: 'Encryption' }, { ar: 'البصمة الرقمية', en: 'Digital Footprint' }, { ar: 'الأمن السيبراني', en: 'Cybersecurity' }],
        ans: 0,
        exp: { ar: 'انتحال الصفة يعني التظاهر بشخصية أخرى لخداعك وسرقة بياناتك.', en: 'Spoofing impersonates someone else to trick victims.' },
      },
      {
        type: 'tf',
        q: { ar: 'يُفضل تغيير كلمات المرور كل 3 شهور لزيادة الأمان.', en: 'It is recommended to change passwords every 3 months.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 0,
        exp: { ar: 'صح: التغيير الدوري كل 3 شهور من خطوات الأمان الخمس.', en: 'True: Changing every 3 months is part of the 5-step safety plan.' },
      },
      {
        type: 'mcq',
        q: { ar: 'ماذا تفعل إذا وصلتك رسالة تطلب منك الضغط على رابط غريب؟', en: 'What should you do if a message asks you to click a strange link?' },
        opts: [{ ar: 'أضغط فوراً', en: 'Click immediately' }, { ar: 'أتجاهل الرسالة ولا أضغط', en: 'Ignore it and do not click' }, { ar: 'أرسلها لأصدقائي', en: 'Forward to friends' }, { ar: 'أكتب كلمة مروري', en: 'Enter my password' }],
        ans: 1,
        exp: { ar: 'تجاهل الرسالة وعدم الضغط يحميك من الفيروسات والاختراق.', en: 'Ignoring suspicious links prevents malware and theft.' },
      },
    ],
    frequentQuestions: [
      {
        type: 'mcq',
        frequency: 11,
        source: { ar: 'الغربية + الإسكندرية + أسيوط + الشرقية', en: 'Gharbia + Alexandria + Assiut + Sharqia' },
        q: { ar: 'إنشاء حساب أو بريد مزيّف يحمل اسم شخص أو شركة معروفة يُسمى:', en: 'Creating a fake account or email pretending to be a known person/company is:' },
        opts: [{ ar: 'انتحال الصفة', en: 'Spoofing / Impersonation' }, { ar: 'برمجية التخويف', en: 'Scareware' }, { ar: 'نظام التشغيل', en: 'Operating System' }, { ar: 'المشاع الإبداعي', en: 'Creative Commons' }],
        ans: 0,
        exp: { ar: 'انتحال الصفة هو التظاهر بشخصية أو جهة موثوقة لسرقة المعلومات.', en: 'Spoofing impersonates trusted identities to steal info.' },
      },
      {
        type: 'tf',
        frequency: 10,
        source: { ar: 'كفر الشيخ + المنوفية + الإسماعيلية + قنا', en: 'Kafr El Sheikh + Menoufia + Ismailia + Qena' },
        q: { ar: 'تُعتبر البرمجيات الخبيثة من أخطر التهديدات السيبرانية.', en: 'Malware is considered one of the most dangerous cybersecurity threats.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 0,
        exp: { ar: 'صح: البرمجيات الخبيثة (ومنها برمجيات التخويف) أخطر تهديد.', en: 'True: Malware (including scareware) is the top cyber threat.' },
      },
      {
        type: 'tf',
        frequency: 9,
        source: { ar: 'كفر الشيخ + الأقصر + سلاح التلميذ', en: 'Kafr El Sheikh + Luxor + Textbook' },
        q: { ar: 'الأمن السيبراني هو الهجمات الإلكترونية على الأجهزة والبيانات.', en: 'Cybersecurity means cyberattacks on devices and data.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: الأمن السيبراني هو حماية الأجهزة والمعلومات من الهجمات الإلكترونية.', en: 'False: Cybersecurity is PROTECTING devices and data from attacks.' },
      },
    ],
  },
  {
    id: 9,
    unit: 2,
    unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Safety & Security Precautions' },
    num: 4,
    title: { ar: 'التداول المالي', en: 'Financial Trading' },
    heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
    intro: {
      ar: 'ما هي حقوق الملكية الفكرية والمشاع الإبداعي؟ وكيف تعمل البورصة والأسهم والتداول الإلكتروني بمساعدة الروبوت؟',
      en: 'What are Intellectual Property and Creative Commons? And how do the stock exchange and robo-advisors work?',
    },
    objectives: [
      { ar: 'يشرح حقوق الملكية الفكرية، وحقوق الطبع والنشر، والمشاع الإبداعي، والملك العام (50 عاماً في مصر).', en: 'Explain IP, Copyright, Creative Commons, and Public Domain (50 yrs in Egypt).' },
      { ar: 'يناقش مفهوم البورصة والأسهم والتداول المالي الإلكتروني.', en: 'Discuss the Stock Exchange, shares, and electronic trading.' },
      { ar: 'يوضح كيف يساعد الروبوت المستثمرين دون أن يقرر بدلاً منهم.', en: 'Explain the 3 steps of how robo-advisors assist without replacing humans.' },
    ],
    summary: {
      ar: 'حقوق الملكية الفكرية تحمي أي عمل جديد ومبتكر (قصة، لوحة، لعبة)، وحقوق الطبع والنشر جزء منها تخص الأعمال الفنية والأدبية والمرئية والسمعية والمكتوبة، ويحميها القانون في مصر؛ أما «المشاع الإبداعي» فهي أعمال منح مبتكرها الإذن بمشاركتها، وتصبح الأعمال ملكاً عاماً في مصر إذا كان المؤلف متوفياً منذ 50 عاماً على الأقل. أما البورصة فهي سوق كبيرة لبيع وشراء أسهم الشركات (والسهم جزء صغير من ملكية الشركة). والتداول الإلكتروني يتم عبر الإنترنت، وتساعد «روبوتات الاستشارة» بقراءة آلاف الأخبار سريعاً وتقديم نصيحة للمستثمر دون اتخاذ القرار بدلاً من الإنسان.',
      en: 'Intellectual Property (IP) protects creative/new works (stories, paintings, inventions). Copyright (part of IP) covers written, visual, audio, and video works — protected by law in Egypt. Creative Commons are works whose creator granted permission to share; in Egypt, works enter the Public Domain 50+ years after the author’s death. The Stock Exchange is a large market for buying/selling company shares (each share = small part of ownership). E-trading works online with robo-advisors that read news fast and give advice — they do NOT decide instead of adults.',
    },
    detailedSections: [
      {
        heading: { ar: 'حقوق الملكية الفكرية وحقوق الطبع والنشر', en: 'Intellectual Property & Copyright' },
        layout: 'grid',
        items: [
          { title: { ar: 'حقوق الملكية الفكرية', en: 'Intellectual Property (IP)' }, description: { ar: 'حماية لأي شيء جديد ومبتكر تقوم به بنفسك (اختراع لعبة، كتابة قصة، رسم لوحة) وتجعلك المالك الوحيد لعملك.', en: 'Protects anything new and creative you invent, write, or draw.' }, tag: { ar: 'حماية المبتكرين', en: 'Protects Creators' } },
          { title: { ar: 'حقوق الطبع والنشر', en: 'Copyright' }, description: { ar: 'جزء من الملكية الفكرية يخص المواد المكتوبة، المرئية، السمعية، مقاطع الفيديو، وبعض مواد الإنترنت.', en: 'Part of IP covering books, songs, films, visual, audio, and web works.' }, tag: { ar: 'قانون في مصر', en: 'Egyptian Law' } },
          { title: { ar: 'المشاع الإبداعي', en: 'Creative Commons' }, description: { ar: 'الأعمال التي منح مبتكرها الإذن بمشاركتها واستخدامها دون استئذان مسبق.', en: 'Works whose creator granted permission to share and reuse.' }, tag: { ar: 'إذن بالمشاركة', en: 'Permission Given' } },
          { title: { ar: 'الملك العام (50 عاماً)', en: 'Public Domain (50 Years)' }, description: { ar: 'في مصر تُعتبر الأعمال ملكاً عاماً ولا تحتاج لإذن إذا كان المؤلف متوفياً منذ 50 عاماً على الأقل.', en: 'In Egypt, works are public domain if the author passed away 50+ years ago.' }, tag: { ar: '50 عاماً', en: '50+ Years' } },
        ],
      },
      {
        heading: { ar: 'كيف يساعدك الروبوت في التداول المالي الإلكتروني؟ (3 خطوات)', en: 'How Robo-Advisors Help in E-Trading (3 Steps)' },
        layout: 'steps',
        items: [
          { title: { ar: '1. يقرأ المعلومات بسرعة فائقة', en: '1. Reads News Super Fast' }, description: { ar: 'يستطيع قراءة آلاف الأخبار عن الشركات في ثوانٍ (مثلاً إطلاق منتج شوكولاتة جديد).', en: 'Reads thousands of company news items in seconds.' } },
          { title: { ar: '2. يقدّم نصيحة بسيطة', en: '2. Offers Simple Advice' }, description: { ar: 'يخبر الشخص البالغ بنصيحة بسيطة مثل: «من الأفضل شراء أسهم الشركة الآن».', en: 'Gives clear advice based on the analyzed news.' } },
          { title: { ar: '3. يساعد على اتخاذ القرار', en: '3. Helps Decide (Never Replaces)' }, description: { ar: 'الروبوت لا يقرّر بدلاً من الشخص البالغ، بل يقدّم له مساعدة ذكية لاتخاذ قرار أفضل.', en: 'Does NOT decide instead of the adult — only assists for a better decision.' } },
        ],
      },
    ],
    terms: [
      { term: { ar: 'البورصة', en: 'Stock Exchange' }, def: { ar: 'سوق كبيرة جداً لبيع وشراء أسهم الشركات الكبيرة.', en: 'A large market for buying and selling shares of big companies.' } },
      { term: { ar: 'الأسهم (Shares)', en: 'Shares / Stocks' }, def: { ar: 'أجزاء صغيرة من ملكية الشركة؛ عند شرائها تصبح شريكاً صغيراً وتربح معها.', en: 'Small parts of company ownership; buyers become small partners.' } },
      { term: { ar: 'المشاع الإبداعي', en: 'Creative Commons' }, def: { ar: 'أعمال منح مبتكرها الإذن بمشاركتها.', en: 'Works creators explicitly permitted others to share.' } },
      { term: { ar: 'التداول الإلكتروني', en: 'Electronic Trading' }, def: { ar: 'بيع وشراء الأسهم عبر الإنترنت من أي مكان باستخدام تطبيقات خاصة.', en: 'Buying and selling shares online from anywhere via apps.' } },
    ],
    examples: [
      { text: { ar: 'شراء سهم في شركة شوكولاتة مشهورة يجعلك شريكاً صغيراً وتربح إذا ربحت الشركة.', en: 'Buying a share in a chocolate company makes you a small partner.' }, enriched: false },
      { text: { ar: 'استخدام كلمة مرور قوية جداً عند استخدام تطبيقات التداول المالي.', en: 'Using a very strong password on financial trading apps.' }, enriched: false },
      { text: { ar: 'رفض الإعلانات الوهمية التي تعد بأرباح سريعة عبر الإنترنت.', en: 'Rejecting scam ads promising instant guaranteed profits.' }, enriched: true },
    ],
    mindMap: {
      center: { ar: 'التداول المالي والملكية', en: 'Trading & IP Rights' },
      branches: [
        { title: { ar: 'الحقوق الفكرية', en: 'IP Rights' }, color: '#c2207f', children: [
          { label: { ar: 'الطبع والنشر', en: 'Copyright' }, info: { ar: 'مكتوبة، مرئية، سمعية، فيديو.', en: 'Written, visual, audio, video.' } },
          { label: { ar: 'المشاع الإبداعي', en: 'Creative Commons' }, info: { ar: 'إذن صريح بالمشاركة.', en: 'Permission to share.' } },
          { label: { ar: 'ملك عام 50 عاماً', en: 'Public Domain 50y' }, info: { ar: 'بعد وفاة المؤلف بـ 50 عاماً في مصر.', en: '50+ yrs after author death in Egypt.' } },
        ]},
        { title: { ar: 'البورصة والأسهم', en: 'Exchange & Shares' }, color: '#0096cc', children: [
          { label: { ar: 'البورصة', en: 'Stock Exchange' }, info: { ar: 'سوق بيع وشراء أسهم الشركات.', en: 'Market for trading shares.' } },
          { label: { ar: 'السهم', en: 'Share' }, info: { ar: 'جزء صغير من ملكية الشركة.', en: 'Small piece of company ownership.' } },
        ]},
        { title: { ar: 'التداول الإلكتروني', en: 'E-Trading' }, color: '#7c52aa', children: [
          { label: { ar: 'روبوت الاستشارة', en: 'Robo-Advisor' }, info: { ar: 'يقرأ الأخبار وينصح ولا يقرر بدلاً من الإنسان.', en: 'Reads news & advises; never replaces human decision.' } },
        ]},
      ],
    },
    modelType: 'stocks',
    activityType: 'stockSim',
    quiz: [
      {
        type: 'mcq',
        q: { ar: 'تُعتبر الأعمال الإبداعية ملكاً عاماً في مصر إذا كان المؤلف متوفياً منذ ........ عاماً على الأقل.', en: 'Works enter the public domain in Egypt if the author died at least ........ years ago.' },
        opts: [{ ar: '10', en: '10' }, { ar: '30', en: '30' }, { ar: '50', en: '50' }, { ar: '70', en: '70' }],
        ans: 2,
        exp: { ar: 'في مصر تُعتبر الأعمال ملكاً عاماً بعد مرور 50 عاماً على وفاة المؤلف.', en: 'In Egypt, the public domain threshold is 50 years after death.' },
      },
      {
        type: 'tf',
        q: { ar: 'الروبوت يتخذ القرار بشراء الأسهم بدلاً من المستثمر بشكل كامل.', en: 'A robo-advisor completely makes the buy decision instead of the investor.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: الروبوت يقدم النصيحة والمساعدة فقط ولا يقرر بدلاً من الشخص البالغ.', en: 'False: It only reads news and gives advice — humans decide.' },
      },
      {
        type: 'mcq',
        q: { ar: 'ماذا يعني «السهم» في البورصة؟', en: 'What does a "share" mean in the stock exchange?' },
        opts: [{ ar: 'جزء صغير من ملكية الشركة', en: 'A small part of company ownership' }, { ar: 'لعبة إلكترونية', en: 'A video game' }, { ar: 'نوع من الفيروسات', en: 'A type of virus' }, { ar: 'مبلغ هدية', en: 'A cash gift' }],
        ans: 0,
        exp: { ar: 'السهم جزء صغير من ملكية الشركة وتربح إذا حققت أرباحاً.', en: 'A share represents partial ownership in a company.' },
      },
    ],
    frequentQuestions: [
      {
        type: 'mcq',
        frequency: 11,
        source: { ar: 'الجيزة + كفر الشيخ + سوهاج + الأقصر + سلاح التلميذ', en: 'Giza + Kafr El Sheikh + Sohag + Luxor' },
        q: { ar: 'يُشير ........ إلى الأعمال التي منح مبتكرها الإذن بمشاركتها.', en: '........ refers to works whose creator gave permission to share.' },
        opts: [{ ar: 'المشاع الإبداعي', en: 'Creative Commons' }, { ar: 'القرصنة', en: 'Piracy' }, { ar: 'التصيد', en: 'Phishing' }, { ar: 'السرقة الفكرية', en: 'Plagiarism' }],
        ans: 0,
        exp: { ar: 'المشاع الإبداعي يتيح مشاركة الأعمال بإذن صريح من مبتكرها.', en: 'Creative Commons allows legal sharing with creator permission.' },
      },
      {
        type: 'tf',
        frequency: 9,
        source: { ar: 'أسيوط + قنا + الأقصر + الكتاب المدرسي', en: 'Assiut + Qena + Luxor + Textbook' },
        q: { ar: 'تُعرَف البورصة بأنها بنك معرفة يتبادل فيه الأعضاء أفكارهم.', en: 'The stock exchange is defined as a knowledge bank where members share ideas.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: البورصة سوق كبيرة جداً لبيع وشراء أسهم الشركات.', en: 'False: The stock exchange is a market for buying and selling company shares.' },
      },
      {
        type: 'mcq',
        frequency: 8,
        source: { ar: 'الدقهلية + بني سويف + الشرقية', en: 'Dakahlia + Beni Suef + Sharqia' },
        q: { ar: 'حماية أي شيء جديد أو إبداعي ينتجه شخص ما تُعرف بـ:', en: 'Protection of any new or creative work made by someone is called:' },
        opts: [{ ar: 'حقوق الملكية الفكرية', en: 'Intellectual Property Rights' }, { ar: 'الأسهم', en: 'Shares' }, { ar: 'البورصة', en: 'Stock Exchange' }, { ar: 'المشاع', en: 'Commons' }],
        ans: 0,
        exp: { ar: 'حقوق الملكية الفكرية تحمي الابتكارات والأعمال الإبداعية.', en: 'IP rights protect inventions and creative works.' },
      },
    ],
  },
  {
    id: 10,
    unit: 2,
    unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Safety & Security Precautions' },
    num: 5,
    title: { ar: 'الحوسبة السحابية', en: 'Cloud Computing' },
    heroHost: { ar: 'البطلة نورة', en: 'Hero Noura' },
    intro: {
      ar: 'تخيّل «غرفة تخزين» ضخمة جداً على الإنترنت تحفظ صورك وملفاتك وتفتحها من أي جهاز!',
      en: 'Imagine a giant "storage room" on the Internet holding your files accessible from any device!',
    },
    objectives: [
      { ar: 'يشرح مفهوم الحوسبة السحابية والخوادم البعيدة.', en: 'Explain Cloud Computing and remote servers.' },
      { ar: 'يذكر أشهر مزوّدي الخدمة: Google Drive، OneDrive، Dropbox.', en: 'Name top providers: Google Drive, Microsoft OneDrive, and Dropbox.' },
      { ar: 'يحدّد الإيجابيات الخمس والسلبيات الثلاث للحوسبة السحابية.', en: 'List the 5 pros and 3 cons of cloud computing.' },
    ],
    summary: {
      ar: 'الحوسبة السحابية تتيح تخزين البيانات والبرامج والوصول إليها من خلال الخوادم عبر الإنترنت (مثل «غرفة تخزين ضخمة على الإنترنت»). من أشهر مزوّدي الخدمة: Google Drive (شركة جوجل)، OneDrive (شركة مايكروسوفت عبر Microsoft 365)، وDropbox (شركة Dropbox). الإيجابيات (5): لا تفقد ملفاتك أبداً، المشاركة بسهولة، توفير المساحة، سهولة الوصول من أجهزة متعددة، وتشفير البيانات. السلبيات (3): تحتاج إلى إنترنت، مخاطر الأمان إذا كانت كلمة المرور ضعيفة، والتكلفة الإضافية لمساحة أكبر.',
      en: 'Cloud computing lets you store and access data and programs on remote servers over the Internet (like a giant storage room). Providers: Google Drive (Google), OneDrive (Microsoft 365), and Dropbox (Dropbox). 5 Pros: never lose files, easy sharing, save device space, access from multiple devices, data encryption. 3 Cons: requires Internet, security risks if weak password/hacked, extra cost for larger storage.',
    },
    detailedSections: [
      {
        heading: { ar: 'أشهر مزوّدي خدمة الحوسبة السحابية', en: 'Top Cloud Computing Providers' },
        layout: 'grid',
        items: [
          { title: { ar: 'Google Drive', en: 'Google Drive' }, description: { ar: 'من أشهر مقدمي الخدمات السحابية وتابع لشركة جوجل (Google).', en: 'One of the most popular cloud storage services by Google.' }, tag: { ar: 'Google', en: 'Google' } },
          { title: { ar: 'OneDrive', en: 'OneDrive' }, description: { ar: 'خدمة تابعة لشركة مايكروسوفت من خلال حزمة Microsoft 365.', en: 'Microsoft cloud service integrated inside Microsoft 365.' }, tag: { ar: 'Microsoft 365', en: 'Microsoft 365' } },
          { title: { ar: 'Dropbox', en: 'Dropbox' }, description: { ar: 'تطبيق تخزين سحابي تابع لشركة DropBox (وليس جوجل!).', en: 'Cloud storage app owned by Dropbox (NOT Google!).' }, tag: { ar: 'DropBox', en: 'DropBox' } },
        ],
      },
      {
        heading: { ar: 'إيجابيات وسلبيات الحوسبة السحابية', en: 'Pros & Cons of Cloud Computing' },
        layout: 'compare',
        items: [
          {
            title: { ar: 'الإيجابيات (5 مميزات)', en: 'Pros (5 Advantages)' },
            description: { ar: 'أفضل مكان لحماية ملفاتك المهمة:', en: 'The safest flexible place for important files:' },
            points: [
              { ar: '1. لا تفقد ملفاتك أبداً حتى لو تعطل جهازك', en: '1. Never lose files even if device breaks' },
              { ar: '2. شارك بسهولة مع الأصدقاء والمعلمين', en: '2. Share easily with friends & teachers' },
              { ar: '3. توفر مساحة كبيرة على جهازك', en: '3. Save storage space on your device' },
              { ar: '4. سهولة الوصول من أجهزة متعددة', en: '4. Easy access from multiple devices' },
              { ar: '5. تشفير البيانات (طبقة أمان إضافية)', en: '5. Data encryption (extra security layer)' },
            ],
          },
          {
            title: { ar: 'السلبيات (3 تحديات)', en: 'Cons (3 Drawbacks)' },
            description: { ar: 'أمور يجب الانتباه إليها:', en: 'Points to keep in mind:' },
            points: [
              { ar: '1. تحتاج إلى اتصال بالإنترنت للوصول للملفات', en: '1. Requires Internet connection' },
              { ar: '2. مخاطر الأمان إذا تعرضت للاختراق أو كلمة مرور ضعيفة', en: '2. Security risks if hacked or weak password' },
              { ar: '3. تكلفة إضافية مقابل مساحة تخزين أكبر', en: '3. Extra cost for larger storage capacity' },
            ],
          },
        ],
      },
    ],
    terms: [
      { term: { ar: 'الحوسبة السحابية', en: 'Cloud Computing' }, def: { ar: 'تتيح تخزين البيانات والبرامج والوصول إليها من خلال الخوادم عبر الإنترنت.', en: 'Storing and accessing data/programs via remote servers on the Internet.' } },
      { term: { ar: 'الخوادم (Servers)', en: 'Servers' }, def: { ar: 'أجهزة بعيدة عبر الإنترنت تُخزَّن عليها بيانات الحوسبة السحابية.', en: 'Remote computers that store cloud data over the Internet.' } },
      { term: { ar: 'تشفير البيانات', en: 'Data Encryption' }, def: { ar: 'طبقة أمان إضافية تمنع الأشخاص غير المصرح لهم من الوصول للبيانات.', en: 'Extra security layer blocking unauthorized access to files.' } },
    ],
    examples: [
      { text: { ar: 'التقاط صورة بالهاتف وحفظها تلقائياً على Google Drive أو OneDrive ثم فتحها على الكمبيوتر.', en: 'Taking a phone photo auto-saved to Google Drive/OneDrive and opening it on a PC.' }, enriched: false },
      { text: { ar: 'دفع رسوم إضافية عند الحاجة إلى مساحة تخزين سحابي أكبر.', en: 'Paying extra fees when upgrading to larger cloud storage.' }, enriched: false },
      { text: { ar: 'حماية الحساب السحابي بكلمة مرور قوية وMFA قبل رفع ملفات الدراسة.', en: 'Securing your cloud account with strong password + MFA.' }, enriched: true },
    ],
    mindMap: {
      center: { ar: 'الحوسبة السحابية', en: 'Cloud Computing' },
      branches: [
        { title: { ar: 'المزوّدون', en: 'Providers' }, color: '#0096cc', children: [
          { label: { ar: 'Google Drive', en: 'Google Drive' }, info: { ar: 'تابع لشركة Google.', en: 'Owned by Google.' } },
          { label: { ar: 'OneDrive و Dropbox', en: 'OneDrive & Dropbox' }, info: { ar: 'OneDrive من مايكروسوفت وDropbox من شركتها.', en: 'OneDrive (Microsoft 365) & Dropbox.' } },
        ]},
        { title: { ar: 'الإيجابيات (5)', en: 'Pros (5)' }, color: '#15803d', children: [
          { label: { ar: 'حفظ ومساحة ومشاركة', en: 'Backup, Space, Share' }, info: { ar: 'لا تفقد ملفاتك، توفر مساحة، مشاركة سهلة.', en: 'No lost files, saves space, easy sharing.' } },
          { label: { ar: 'وصول وتشفير', en: 'Access & Encryption' }, info: { ar: 'من أي جهاز + طبقة أمان بالتشفير.', en: 'Multi-device access + encrypted security.' } },
        ]},
        { title: { ar: 'السلبيات (3)', en: 'Cons (3)' }, color: '#d96a00', children: [
          { label: { ar: 'الإنترنت والتكلفة', en: 'Internet & Cost' }, info: { ar: 'تحتاج إنترنت وقد تتطلب مالاً لمساحة أكبر.', en: 'Needs Internet; larger space may cost extra.' } },
          { label: { ar: 'مخاطر الأمان', en: 'Security Risks' }, info: { ar: 'احمِ حسابك بكلمة مرور قوية.', en: 'Use strong passwords to prevent hacks.' } },
        ]},
      ],
    },
    modelType: 'cloud',
    activityType: 'cloudPlanner',
    quiz: [
      {
        type: 'mcq',
        q: { ar: 'عندما تستخدم الحوسبة السحابية، أين تُخزَّن ملفاتك؟', en: 'When using cloud computing, where are your files stored?' },
        opts: [{ ar: 'على قرص خارجي', en: 'External disk' }, { ar: 'في الخوادم عبر الإنترنت', en: 'Remote servers on the Internet' }, { ar: 'في الهاتف فقط', en: 'Phone only' }, { ar: 'في الطابعة', en: 'Printer' }],
        ans: 1,
        exp: { ar: 'تُخزَّن البيانات السحابية على خوادم بعيدة متصلة بالإنترنت.', en: 'Cloud files are stored on remote servers via the Internet.' },
      },
      {
        type: 'tf',
        q: { ar: 'تطبيق Dropbox تابع لشركة جوجل (Google).', en: 'Dropbox is owned by Google.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: Dropbox تابع لشركة DropBox، بينما Google Drive هو التابع لجوجل.', en: 'False: Dropbox belongs to Dropbox; Google Drive belongs to Google.' },
      },
      {
        type: 'mcq',
        q: { ar: 'إحدى سلبيات استخدام الحوسبة السحابية:', en: 'One drawback of cloud computing is:' },
        opts: [{ ar: 'توفير المساحة', en: 'Saving space' }, { ar: 'الحاجة إلى اتصال بالإنترنت', en: 'Requiring Internet connection' }, { ar: 'سهولة المشاركة', en: 'Easy sharing' }, { ar: 'التشفير', en: 'Encryption' }],
        ans: 1,
        exp: { ar: 'الحاجة لإنترنت ثابت والتكلفة الإضافية ومخاطر الأمان هي السلبيات الثلاث.', en: 'Internet dependency, extra cost, and security risks are the 3 cons.' },
      },
    ],
    frequentQuestions: [
      {
        type: 'tf',
        frequency: 11,
        source: { ar: 'الإسكندرية + بني سويف + دمياط + القاهرة', en: 'Alexandria + Beni Suef + Damietta + Cairo' },
        q: { ar: 'لا تحتاج للاتصال بالإنترنت للوصول إلى ملفاتك المخزّنة على الحوسبة السحابية.', en: 'You do not need an Internet connection to access files stored in the cloud.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: يجب وجود اتصال بالإنترنت للوصول للملفات السحابية.', en: 'False: Cloud storage requires an Internet connection.' },
      },
      {
        type: 'mcq',
        frequency: 10,
        source: { ar: 'الجيزة + قنا + المنيا + التقييمات', en: 'Giza + Qena + Minya + Textbook' },
        q: { ar: 'خدمة تخزين سحابي تابعة لشركة جوجل (Google):', en: 'A cloud storage service owned by Google:' },
        opts: [{ ar: 'OneDrive', en: 'OneDrive' }, { ar: 'Google Drive', en: 'Google Drive' }, { ar: 'Dropbox', en: 'Dropbox' }, { ar: 'iCloud', en: 'iCloud' }],
        ans: 1,
        exp: { ar: 'Google Drive من جوجل، وOneDrive من مايكروسوفت، وDropbox من شركتها.', en: 'Google Drive (Google), OneDrive (Microsoft), Dropbox (Dropbox).' },
      },
      {
        type: 'mcq',
        frequency: 8,
        source: { ar: 'كفر الشيخ + الشرقية + سلاح التلميذ', en: 'Kafr El Sheikh + Sharqia + Textbook' },
        q: { ar: 'إحدى سلبيات استخدام الحوسبة السحابية:', en: 'A disadvantage of using cloud computing is:' },
        opts: [{ ar: 'توفير المساحة', en: 'Saving space' }, { ar: 'إمكانية تعرضها للاختراق', en: 'Risk of hacking' }, { ar: 'مشاركة الملفات', en: 'Easy sharing' }, { ar: 'عدم فقد الملفات', en: 'Backup safety' }],
        ans: 1,
        exp: { ar: 'مخاطر الأمان والاختراق إذا لم تُحمَ بكلمة مرور قوية.', en: 'Security/hacking risks if not protected strongly.' },
      },
    ],
  },
  {
    id: 11,
    unit: 2,
    unitTitle: { ar: 'الوحدة الثانية: احتياطات الأمن والسلامة الرقمية', en: 'Unit 2: Digital Safety & Security Precautions' },
    num: 6,
    title: { ar: 'تطبيقات التخزين السحابي', en: 'Cloud Storage Applications' },
    heroHost: { ar: 'البطل زين', en: 'Hero Zain' },
    intro: {
      ar: 'ختامها مسك! لنتعرف على حزمة Microsoft 365 والفرق بين التخزين التقليدي والسحابي وخطوات رفع الملفات على OneDrive.',
      en: 'Grand finale! Explore Microsoft 365, traditional vs cloud storage, and uploading files to OneDrive.',
    },
    objectives: [
      { ar: 'يعدّد تطبيقات Microsoft 365 الخمسة (Teams, Word, PowerPoint, Excel, OneDrive).', en: 'List the 5 Microsoft 365 apps (Teams, Word, PowerPoint, Excel, OneDrive).' },
      { ar: 'يقارن بين التخزين التقليدي (دولاب الملابس) والتخزين السحابي (المخزن البعيد).', en: 'Compare traditional storage (closet) vs cloud storage (remote warehouse).' },
      { ar: 'يطبّق خطوات رفع الملفات أو المجلدات على OneDrive.', en: 'Follow the 4 steps to upload files or folders to OneDrive.' },
    ],
    summary: {
      ar: 'يُعد Microsoft 365 من أهم البرامج التي تتعامل مع الحوسبة السحابية، ويوفر مجموعة من التطبيقات مثل: Teams وWord وPowerPoint وExcel وOneDrive. والتخزين التقليدي يعني حفظ الملفات على جهازك فقط (مثل دولاب في غرفتك)، بينما التخزين السحابي يعني حفظها في مكان بعيد عبر الإنترنت (مثل مخزن كبير بعيد) وهو أكثر أماناً ومرونة. ومن أمثلة التطبيقات السحابية اليومية: واتساب (إرسال الصور) ويوتيوب (تخزين الفيديوهات). ولرفع ملف على OneDrive نفتح التطبيق، ثم نضغط «إنشاء أو رفع» (Create or Upload)، ثم «رفع الملفات» (File upload) ونختار الملف و«فتح»، ثم تظهر علامة صغيرة تؤكد الحفظ.',
      en: 'Microsoft 365 is a leading cloud suite offering Teams, Word, PowerPoint, Excel, and OneDrive. Traditional storage saves files only on your device (like a bedroom closet), while cloud storage saves them remotely online (like a huge warehouse) — safer and more flexible. Everyday examples: WhatsApp (sending photos online) and YouTube (cloud video hosting). To upload to OneDrive: open OneDrive → click "Create or Upload" → select "File upload" → choose file & "Open" → checkmark confirms it is saved.',
    },
    detailedSections: [
      {
        heading: { ar: 'تطبيقات Microsoft 365 الخمسة', en: 'The 5 Microsoft 365 Applications' },
        layout: 'grid',
        items: [
          { title: { ar: 'Teams', en: 'Teams' }, description: { ar: 'للاجتماعات والتواصل والدروس عبر الإنترنت.', en: 'Online meetings, teamwork, and virtual classes.' } },
          { title: { ar: 'Word', en: 'Word' }, description: { ar: 'لمعالجة النصوص وكتابة التقارير والمقالات.', en: 'Word processing for writing reports and documents.' } },
          { title: { ar: 'PowerPoint', en: 'PowerPoint' }, description: { ar: 'لإنشاء العروض التقديمية والملصقات الإرشادية.', en: 'Creating presentations and digital posters.' } },
          { title: { ar: 'Excel', en: 'Excel' }, description: { ar: 'للجداول الحسابية وتنظيم البيانات.', en: 'Spreadsheets and data organization.' } },
          { title: { ar: 'OneDrive', en: 'OneDrive' }, description: { ar: 'تطبيق التخزين السحابي لحفظ الملفات ومشاركتها والوصول إليها من أي جهاز.', en: 'Cloud storage for saving, sharing, and accessing files anywhere.' }, tag: { ar: 'تخزين سحابي', en: 'Cloud Storage' } },
        ],
      },
      {
        heading: { ar: 'خطوات رفع الملفات أو المجلدات على OneDrive', en: '4 Steps to Upload Files to OneDrive' },
        layout: 'steps',
        items: [
          { title: { ar: '1. افتح OneDrive', en: '1. Open OneDrive' }, description: { ar: 'افتح تطبيق OneDrive أو موقعه عبر المتصفح.', en: 'Open the OneDrive app or website in a browser.' } },
          { title: { ar: '2. اضغط «إنشاء أو رفع»', en: '2. Click "Create or Upload"' }, description: { ar: 'اختر الزر الأزرق "Create or Upload".', en: 'Click the blue "Create or Upload" button.' } },
          { title: { ar: '3. اختر «رفع الملفات» (File upload)', en: '3. Select "File upload"' }, description: { ar: 'حدد الملف الذي تريده من جهازك ثم اضغط «فتح» (Open).', en: 'Pick your file and click "Open".' } },
          { title: { ar: '4. علامة تأكيد الحفظ', en: '4. Checkmark Confirmation' }, description: { ar: 'ستظهر علامة صغيرة تؤكد أن الملف قد تم حفظه في السحابة.', en: 'A small checkmark appears confirming the file is saved.' } },
        ],
      },
      {
        heading: { ar: 'مقارنة: التخزين التقليدي مقابل التخزين السحابي', en: 'Traditional Storage vs Cloud Storage' },
        layout: 'compare',
        items: [
          { title: { ar: 'التخزين التقليدي', en: 'Traditional Storage' }, description: { ar: 'حفظ الملفات على جهازك فقط — يشبه دولاب ملابس في غرفتك.', en: 'Saves files only on your device — like a closet in your bedroom.' } },
          { title: { ar: 'التخزين السحابي', en: 'Cloud Storage' }, description: { ar: 'حفظ الملفات في مكان بعيد عبر الإنترنت — يشبه مخزناً كبيراً بعيداً، وهو أكثر أماناً ومرونة.', en: 'Saves files remotely online — like a huge remote warehouse; safer and more flexible.' } },
        ],
      },
    ],
    terms: [
      { term: { ar: 'Microsoft 365', en: 'Microsoft 365' }, def: { ar: 'حزمة تضم Word وPowerPoint وExcel وTeams وOneDrive للتعامل مع السحابة.', en: 'Cloud suite containing Word, PowerPoint, Excel, Teams, and OneDrive.' } },
      { term: { ar: 'OneDrive', en: 'OneDrive' }, def: { ar: 'تطبيق تخزين سحابي من مايكروسوفت لحفظ ومشاركة الملفات عبر الإنترنت.', en: 'Microsoft cloud storage app for saving and sharing files online.' } },
      { term: { ar: 'Create or Upload', en: 'Create or Upload' }, def: { ar: 'زر في OneDrive لإنشاء مجلد أو رفع ملفات من جهازك إلى السحابة.', en: 'OneDrive button to create folders or upload files from your device.' } },
    ],
    examples: [
      { text: { ar: 'إرسال صورة لصديقك عبر واتساب يُعد مثالاً على استخدام التطبيقات السحابية.', en: 'Sending a photo on WhatsApp is an example of cloud app usage.' }, enriched: false },
      { text: { ar: 'مشاهدة فيديو على يوتيوب (مُخزّن في سحابة يوتيوب الضخمة).', en: 'Watching a YouTube video (stored in YouTube’s huge cloud).' }, enriched: false },
      { text: { ar: 'ترتيب مجلدات OneDrive حسب المواد الدراسية لسهولة المراجعة.', en: 'Organizing OneDrive folders by school subject for easy revision.' }, enriched: true },
    ],
    mindMap: {
      center: { ar: 'تطبيقات التخزين السحابي', en: 'Cloud Storage Apps' },
      branches: [
        { title: { ar: 'Microsoft 365', en: 'Microsoft 365' }, color: '#0096cc', children: [
          { label: { ar: 'Word / Excel / PPT', en: 'Word / Excel / PPT' }, info: { ar: 'الكتابة والجداول والعروض التقديمية.', en: 'Documents, spreadsheets, and slides.' } },
          { label: { ar: 'Teams و OneDrive', en: 'Teams & OneDrive' }, info: { ar: 'التواصل والاجتماعات والتخزين السحابي.', en: 'Collaboration and cloud storage.' } },
        ]},
        { title: { ar: 'رفع الملفات', en: 'Uploading' }, color: '#c2207f', children: [
          { label: { ar: 'Create or Upload', en: 'Create or Upload' }, info: { ar: 'الضغط على زر الإنشاء أو الرفع ثم File upload.', en: 'Click Create/Upload then File upload.' } },
          { label: { ar: 'علامة الحفظ', en: 'Saved Check' }, info: { ar: 'علامة صغيرة تؤكد نجاح الرفع.', en: 'Checkmark confirms upload succeeded.' } },
        ]},
        { title: { ar: 'أنواع التخزين', en: 'Storage Types' }, color: '#7c52aa', children: [
          { label: { ar: 'التقليدي (الجهاز)', en: 'Traditional (Local)' }, info: { ar: 'مثل دولاب ملابس في غرفتك.', en: 'Like a closet in your room.' } },
          { label: { ar: 'السحابي (الإنترنت)', en: 'Cloud (Remote)' }, info: { ar: 'أكثر أماناً ومرونة من أي جهاز.', en: 'Safer and flexible from any device.' } },
        ]},
      ],
    },
    modelType: 'drive',
    activityType: 'driveShareLab',
    quiz: [
      {
        type: 'mcq',
        q: { ar: 'ما الزر الذي يجب أن تضغط عليه لرفع ملف على OneDrive؟', en: 'Which button should you click to upload a file to OneDrive?' },
        opts: [{ ar: 'إغلاق Close', en: 'Close' }, { ar: 'بحث Search', en: 'Search' }, { ar: 'رفع Upload', en: 'Upload' }, { ar: 'حذف Delete', en: 'Delete' }],
        ans: 2,
        exp: { ar: 'نضغط زر "Create or Upload" ثم "File upload" لرفع الملف.', en: 'Click "Create or Upload" then "File upload".' },
      },
      {
        type: 'tf',
        q: { ar: 'يُستخدم OneDrive لكتابة التقارير والمستندات النصية.', en: 'OneDrive is used for writing reports and text documents.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: Word لكتابة التقارير، بينما OneDrive للتخزين السحابي.', en: 'False: Word is for writing reports; OneDrive is for cloud storage.' },
      },
      {
        type: 'mcq',
        q: { ar: 'عندما تشاهد مقطع فيديو على يوتيوب، أين يكون هذا الفيديو مخزّناً؟', en: 'When watching a YouTube video, where is it stored?' },
        opts: [{ ar: 'على شريحة الذاكرة', en: 'Memory card' }, { ar: 'على الكمبيوتر الخاص بك', en: 'Your PC' }, { ar: 'على هاتفك فقط', en: 'Your phone only' }, { ar: 'في سحابة يوتيوب الضخمة', en: 'YouTube’s huge cloud' }],
        ans: 3,
        exp: { ar: 'مقاطع يوتيوب تُخزّن على خوادم سحابة يوتيوب الضخمة.', en: 'YouTube videos are hosted on YouTube’s massive cloud.' },
      },
    ],
    frequentQuestions: [
      {
        type: 'mcq',
        frequency: 11,
        source: { ar: 'الإسكندرية + أسيوط + القاهرة + سلاح التلميذ', en: 'Alexandria + Assiut + Cairo + Textbook' },
        q: { ar: 'يُستخدم تطبيق ........ في التخزين السحابي وهو تابع لمايكروسوفت 365.', en: 'Which Microsoft 365 app is used for cloud storage?' },
        opts: [{ ar: 'Word', en: 'Word' }, { ar: 'OneDrive', en: 'OneDrive' }, { ar: 'Excel', en: 'Excel' }, { ar: 'Paint', en: 'Paint' }],
        ans: 1,
        exp: { ar: 'Microsoft OneDrive هو تطبيق التخزين السحابي في حزمة Microsoft 365.', en: 'OneDrive is the cloud storage app in Microsoft 365.' },
      },
      {
        type: 'tf',
        frequency: 9,
        source: { ar: 'دمياط + المنيا + كفر الشيخ + سلاح التلميذ', en: 'Damietta + Minya + Kafr El Sheikh' },
        q: { ar: 'يُعتبر Teams من تطبيقات مايكروسوفت 365.', en: 'Teams is one of the Microsoft 365 applications.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 0,
        exp: { ar: 'صح: حزمة Microsoft 365 تشمل Teams وWord وPowerPoint وExcel وOneDrive.', en: 'True: Microsoft 365 includes Teams, Word, PowerPoint, Excel, and OneDrive.' },
      },
      {
        type: 'tf',
        frequency: 8,
        source: { ar: 'الأقصر + الدقهلية + الكتاب المدرسي', en: 'Luxor + Dakahlia + Textbook' },
        q: { ar: 'لا يمكنك رفع الفيديوهات على OneDrive.', en: 'You cannot upload videos to OneDrive.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: يمكنك رفع جميع أنواع الملفات والصور والفيديوهات والمجلدات على OneDrive.', en: 'False: You can upload documents, photos, videos, and folders to OneDrive.' },
      },
    ],
  },
];
