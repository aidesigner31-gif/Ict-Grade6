import { Lesson } from '../types/academy';

export const UNIT1_LESSONS: Lesson[] = [
  {
    id: 0,
    unit: 1,
    unitTitle: {
      ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا',
      en: 'Unit 1: The Role of ICT in Our Lives',
    },
    num: 1,
    title: { ar: 'شبكات الكمبيوتر', en: 'Computer Networks' },
    heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
    intro: {
      ar: 'أهلاً بك في الدرس الأول! ما هي شبكات الكمبيوتر وما مكوناتها وكيف يصل الفيديو إلى جهازك في ثوانٍ؟',
      en: 'Welcome to Lesson 1! What are computer networks, what are their components, and how does a video reach your device in seconds?',
    },
    objectives: [
      {
        ar: 'يصف عناصر ومكونات شبكة الكمبيوتر (المودم، الراوتر، المحوّلات، المنافذ، LAN).',
        en: 'Describe computer network components (Modem, Router, Switches, Ports, LAN).',
      },
      {
        ar: 'يشرح خطوات عمل شبكة الإنترنت عند مشاهدة فيديو.',
        en: 'Explain the 6 steps of how the Internet works when watching a video.',
      },
      {
        ar: 'يتعرف على استخدامات الذكاء الاصطناعي في الشبكات والمهام المعقدة.',
        en: 'Identify uses of Artificial Intelligence (AI) in networks and complex tasks.',
      },
    ],
    summary: {
      ar: 'شبكة الكمبيوتر هي مجموعة من أجهزة الكمبيوتر متصلة ببعضها لكي نتواصل ونتشارك المعلومات. تنقسم إلى شبكات سلكية تستخدم الكابلات والمنافذ (Ports) ومنها الشبكة المحلية (LAN)، وشبكات لاسلكية تعتمد على الواي فاي (Wi-Fi). نحتاج إلى المودم لتحويل إشارة مزوّد الخدمة (ISP) إلى إشارة رقمية، والراوتر لتوزيع الإنترنت سلكياً أو لاسلكياً، والمحوّلات (Switches) لإرسال البيانات إلى جهاز معيّن بدقة وسرعة. كما يدخل الذكاء الاصطناعي (AI) اليوم في أداء مهام معقدة والتنبؤ بأعطال الشبكات.',
      en: 'A computer network is a group of computers connected together to communicate and share information. Networks are divided into wired networks using cables and ports (such as LAN in a school lab) and wireless networks using Wi-Fi. A Modem converts the signal from the Internet Service Provider (ISP) into a digital signal, a Router distributes Internet wired or wirelessly, and Switches send data to a specific device quickly and efficiently. Artificial Intelligence (AI) also helps perform complex tasks and predict network faults.',
    },
    detailedSections: [
      {
        heading: { ar: 'مكونات شبكة الكمبيوتر الأساسية', en: 'Core Computer Network Components' },
        layout: 'grid',
        items: [
          {
            title: { ar: 'المودم (Modem)', en: 'Modem' },
            description: {
              ar: 'جهاز يوصل منزلك بالإنترنت ويحوّل الإشارة القادمة من مزوّد خدمة الإنترنت (ISP) إلى إشارة رقمية يفهمها الكمبيوتر.',
              en: 'A device that connects your home to the Internet and converts the signal from your ISP into a digital signal.',
            },
            tag: { ar: 'محوّل الإشارة', en: 'Signal Converter' },
          },
          {
            title: { ar: 'الراوتر (Router)', en: 'Router' },
            description: {
              ar: 'جهاز يوزّع الإنترنت في كل مكان بالمنزل إما باستخدام الأسلاك أو لاسلكياً عبر الواي فاي (Wi-Fi).',
              en: 'A device that distributes Internet everywhere in the home using either cables or Wi-Fi wirelessly.',
            },
            tag: { ar: 'موزّع الشبكة', en: 'Distributor' },
          },
          {
            title: { ar: 'المحوّلات (Switches)', en: 'Switches' },
            description: {
              ar: 'أجهزة ذكية ترسل البيانات إلى جهاز معيّن عبر الشبكة، مما يساعد على تيسير التواصل وتسريعه.',
              en: 'Smart devices that send data to a specific device across the network, making communication easier and faster.',
            },
            tag: { ar: 'توجيه دقيق', en: 'Targeted Routing' },
          },
          {
            title: { ar: 'الأسلاك والمنافذ (Ports)', en: 'Cables & Ports' },
            description: {
              ar: 'تتصل بعض الأجهزة بالإنترنت عبر أسلاك خاصة يتم إدخالها في فتحات داخل الأجهزة تُسمى منافذ (Ports).',
              en: 'Some devices connect via special cables plugged into openings on devices called Ports.',
            },
            tag: { ar: 'اتصال سلكي', en: 'Wired Link' },
          },
          {
            title: { ar: 'الشبكة المحلية (LAN)', en: 'Local Area Network (LAN)' },
            description: {
              ar: 'شبكة سلكية تربط أجهزة الكمبيوتر معاً بكابل توصيل داخل مكان واحد مثل معمل المدرسة.',
              en: 'A wired network connecting computers together with cables in one location such as a school computer lab.',
            },
            tag: { ar: 'مثال: المعمل', en: 'Example: Lab' },
          },
          {
            title: { ar: 'مزوّد خدمة الإنترنت (ISP)', en: 'Internet Service Provider (ISP)' },
            description: {
              ar: 'الشركة التي تزوّدك بخدمة الإنترنت وتصل إشارتها إلى جهاز المودم في منزلك.',
              en: 'The company that provides you with Internet service and sends the signal to your home modem.',
            },
            tag: { ar: 'اختصار مهم', en: 'Key Acronym' },
          },
        ],
      },
      {
        heading: { ar: 'كيف تعمل شبكة الإنترنت عند مشاهدة فيديو؟ (6 خطوات)', en: 'How the Internet Works When Watching a Video (6 Steps)' },
        layout: 'steps',
        items: [
          { title: { ar: '1. طلب الفيديو', en: '1. Device Requests Video' }, description: { ar: 'يطلب الجهاز (الكمبيوتر أو الموبايل) الفيديو من الإنترنت.', en: 'Your computer or phone requests the video from the Internet.' } },
          { title: { ar: '2. مرور الطلب بالراوتر', en: '2. Request Goes to Router' }, description: { ar: 'ينتقل الطلب إلى الراوتر الذي يرسله إلى المودم.', en: 'The request travels to the router, which forwards it to the modem.' } },
          { title: { ar: '3. الاتصال بمزوّد الخدمة', en: '3. Modem Contacts ISP' }, description: { ar: 'يتصل المودم بمزوّد خدمة الإنترنت (ISP).', en: 'The modem connects to the Internet Service Provider (ISP).' } },
          { title: { ar: '4. إرسال الفيديو للمودم', en: '4. ISP Sends Video' }, description: { ar: 'يرسل مزوّد الخدمة الفيديو إلى المودم.', en: 'The ISP sends the video back to the modem.' } },
          { title: { ar: '5. تمرير للراوتر', en: '5. Modem Sends to Router' }, description: { ar: 'يرسل المودم بيانات الفيديو إلى الراوتر.', en: 'The modem forwards the video data to the router.' } },
          { title: { ar: '6. العرض على الجهاز', en: '6. Video Plays' }, description: { ar: 'يستقبل الراوتر البيانات ويرسلها إلى الجهاز ليعرض الفيديو.', en: 'The router sends the data to your device to play the video.' } },
        ],
      },
      {
        heading: { ar: 'استخدامات الذكاء الاصطناعي (AI) في المنهج', en: 'AI Uses in the Curriculum' },
        lead: {
          ar: 'الذكاء الاصطناعي مصطلح شامل لتطبيقات تؤدي مهام معقدة وصعبة تحاكي الإنسان في التفكير والأداء:',
          en: 'AI is an umbrella term for applications performing complex tasks that mimic human thinking and performance:',
        },
        layout: 'list',
        items: [
          { title: { ar: 'القدرة على التعلّم والاستنتاج', en: 'Learning & Reasoning' }, description: { ar: 'تحليل البيانات واستخلاص الإجابات والتوقعات.', en: 'Analyzing data to derive answers and predictions.' } },
          { title: { ar: 'إنتاج الفيديوهات وكتابة المقالات', en: 'Video Creation & Article Writing' }, description: { ar: 'إنشاء محتوى مكتوب أو مرئي حول موضوع محدد.', en: 'Generating written articles or videos on a chosen topic.' } },
          { title: { ar: 'تقليد الأصوات', en: 'Voice Imitation' }, description: { ar: 'توليد أو تقليد أصوات رقمية تشبه الصوت البشري.', en: 'Generating or mimicking human-like digital voices.' } },
          { title: { ar: 'التنبؤ بالأعطال في الشبكات', en: 'Predicting Network Faults' }, description: { ar: 'اكتشاف المشكلات المحتملة قبل توقف الاتصال.', en: 'Spotting potential connection issues before outages happen.' } },
        ],
      },
    ],
    terms: [
      { term: { ar: 'المودم (Modem)', en: 'Modem' }, def: { ar: 'جهاز يربط منزلك بالإنترنت ويحوّل إشارة مزوّد الخدمة (ISP) إلى إشارة رقمية.', en: 'Converts the signal from the ISP into a digital signal for your devices.' } },
      { term: { ar: 'المحولات (Switches)', en: 'Switches' }, def: { ar: 'ترسل البيانات إلى جهاز معين عبر الشبكة لتسريع وتيسير التواصل.', en: 'Direct data to a specific device across the network for fast communication.' } },
      { term: { ar: 'المنافذ (Ports)', en: 'Ports' }, def: { ar: 'فتحات في الأجهزة يتم إدخال كابلات الشبكة السلكية فيها.', en: 'Openings on devices where wired network cables plug in.' } },
      { term: { ar: 'الشبكة المحلية (LAN)', en: 'LAN' }, def: { ar: 'شبكة سلكية تربط أجهزة الكمبيوتر معاً داخل مكان محدد كمعمل المدرسة.', en: 'A wired local network connecting computers inside a place like a school lab.' } },
    ],
    examples: [
      { text: { ar: 'مشاركة لعبة أو صورة مع صديقك فوراً عبر شبكة الكمبيوتر بدلاً من البريد العادي.', en: 'Sharing a game or photo instantly over a computer network instead of regular mail.' }, enriched: false },
      { text: { ar: 'اتصال أجهزة كمبيوتر معمل المدرسة معاً عبر كابلات LAN.', en: 'School computer lab PCs connected together via LAN cables.' }, enriched: false },
      { text: { ar: 'استخدام الذكاء الاصطناعي في موجه حديث لتقليل التقطيع أثناء مكالمة فيديو.', en: 'Using AI inside a modern router to reduce lag during a video call.' }, enriched: true },
    ],
    mindMap: {
      center: { ar: 'شبكات الكمبيوتر', en: 'Computer Networks' },
      branches: [
        {
          title: { ar: 'أنواع الشبكات', en: 'Network Types' },
          color: '#c2207f',
          children: [
            { label: { ar: 'سلكية (Ports / LAN)', en: 'Wired (Ports / LAN)' }, info: { ar: 'تستخدم كابلات توصل في منافذ Ports مثل معمل المدرسة.', en: 'Uses cables plugged into Ports, like a school computer lab LAN.' } },
            { label: { ar: 'لاسلكية (Wi-Fi)', en: 'Wireless (Wi-Fi)' }, info: { ar: 'تربط الأجهزة دون أسلاك عبر موجات الواي فاي.', en: 'Connects devices without cables over Wi-Fi waves.' } },
          ],
        },
        {
          title: { ar: 'مكونات الشبكة', en: 'Components' },
          color: '#7c52aa',
          children: [
            { label: { ar: 'المودم وISP', en: 'Modem & ISP' }, info: { ar: 'المودم يحول إشارة مزوّد الخدمة ISP إلى إشارة رقمية.', en: 'The modem converts ISP signal into digital data.' } },
            { label: { ar: 'الراوتر والمحول', en: 'Router & Switch' }, info: { ar: 'الراوتر يوزّع الإنترنت والمحول يرسل البيانات لجهاز معيّن.', en: 'Router distributes Internet; Switch sends data to a specific device.' } },
          ],
        },
        {
          title: { ar: 'الذكاء الاصطناعي', en: 'Artificial Intelligence' },
          color: '#0096cc',
          children: [
            { label: { ar: 'مهام معقدة', en: 'Complex Tasks' }, info: { ar: 'كتابة مقالات، إنتاج فيديوهات، تقليد أصوات.', en: 'Writing articles, creating videos, imitating voices.' } },
            { label: { ar: 'حماية الشبكة', en: 'Network Faults' }, info: { ar: 'التنبؤ بالأعطال التي قد تحدث في الشبكات.', en: 'Predicting faults that may occur in networks.' } },
          ],
        },
      ],
    },
    modelType: 'network',
    activityType: 'networkBuilder',
    quiz: [
      {
        type: 'mcq',
        q: { ar: 'يُستخدم ........ لتحويل الإشارة المستقبلة من مزوّد الخدمة (ISP) إلى إشارة رقمية.', en: 'Which device converts the signal from the ISP into a digital signal?' },
        opts: [{ ar: 'المنافذ Ports', en: 'Ports' }, { ar: 'المودم Modem', en: 'Modem' }, { ar: 'الواي فاي Wi-Fi', en: 'Wi-Fi' }, { ar: 'المحوّلات Switches', en: 'Switches' }],
        ans: 1,
        exp: { ar: 'المودم يحوّل الإشارة القادمة من مزود الخدمة ISP إلى إشارة رقمية تفهمها الأجهزة.', en: 'The modem converts the incoming ISP signal into a digital signal devices understand.' },
      },
      {
        type: 'tf',
        q: { ar: 'تعتمد الشبكات اللاسلكية على الأسلاك والكابلات للتوصيل.', en: 'Wireless networks rely on wires and cables to connect.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: الشبكات اللاسلكية تعتمد على Wi-Fi دون أسلاك.', en: 'False: Wireless networks connect via Wi-Fi without cables.' },
      },
      {
        type: 'mcq',
        q: { ar: 'يساعد ........ على إرسال البيانات إلى جهاز معيّن عبر الشبكة بسهولة وسرعة.', en: 'Which device sends data to a specific device across the network easily?' },
        opts: [{ ar: 'المحوّل Switch', en: 'Switch' }, { ar: 'المودم Modem', en: 'Modem' }, { ar: 'المنفذ Port', en: 'Port' }, { ar: 'الطابعة', en: 'Printer' }],
        ans: 0,
        exp: { ar: 'المحولات (Switches) توجه البيانات مباشرة للجهاز المستهدف.', en: 'Switches route data directly to the intended device.' },
      },
      {
        type: 'tf',
        q: { ar: 'يُعد التنبؤ بأعطال الشبكات أحد استخدامات الذكاء الاصطناعي.', en: 'Predicting network faults is one of the uses of Artificial Intelligence.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 0,
        exp: { ar: 'صح: يساعد الذكاء الاصطناعي في التنبؤ بالأعطال قبل وقوعها.', en: 'True: AI helps predict network faults before they cause outages.' },
      },
    ],
    frequentQuestions: [
      {
        type: 'mcq',
        frequency: 9,
        source: { ar: 'الكتاب المدرسي + الغربية + قنا + الأقصر', en: 'Textbook + Gharbia + Qena + Luxor' },
        q: { ar: 'يُعرَف مزوّد خدمة الإنترنت بالاختصار:', en: 'The Internet Service Provider is known by the acronym:' },
        opts: [{ ar: 'USB', en: 'USB' }, { ar: 'ISP', en: 'ISP' }, { ar: 'GPS', en: 'GPS' }, { ar: 'GPR', en: 'GPR' }],
        ans: 1,
        exp: { ar: 'ISP اختصار لـ Internet Service Provider.', en: 'ISP stands for Internet Service Provider.' },
      },
      {
        type: 'mcq',
        frequency: 8,
        source: { ar: 'الجيزة + بني سويف + سوهاج + التقييمات', en: 'Giza + Beni Suef + Sohag' },
        q: { ar: 'يتم توصيل الشبكات اللاسلكية بواسطة:', en: 'Wireless networks are connected using:' },
        opts: [{ ar: 'المنافذ Ports', en: 'Ports' }, { ar: 'الواي فاي Wi-Fi', en: 'Wi-Fi' }, { ar: 'الأسلاك Wires', en: 'Wires' }, { ar: 'المحولات Switches', en: 'Switches' }],
        ans: 1,
        exp: { ar: 'الشبكات اللاسلكية تستخدم Wi-Fi للربط دون كابلات.', en: 'Wireless networks use Wi-Fi without cables.' },
      },
      {
        type: 'mcq',
        frequency: 7,
        source: { ar: 'الإسكندرية + الشرقية + قنا', en: 'Alexandria + Sharqia + Qena' },
        q: { ar: 'تساعد ........ على إرسال البيانات إلى جهاز معين عبر الشبكة بسهولة.', en: '........ help send data to a specific device across the network easily.' },
        opts: [{ ar: 'المحولات Switches', en: 'Switches' }, { ar: 'المنافذ Ports', en: 'Ports' }, { ar: 'الكابلات', en: 'Cables' }, { ar: 'الشاشة', en: 'Screen' }],
        ans: 0,
        exp: { ar: 'المحولات توجه البيانات لجهاز محدد لتيسير وتسريع التواصل.', en: 'Switches target a specific device for fast communication.' },
      },
      {
        type: 'tf',
        frequency: 6,
        source: { ar: 'الدقهلية + بني سويف + كفر الشيخ', en: 'Dakahlia + Beni Suef + Kafr El Sheikh' },
        q: { ar: 'المودم والراوتر يؤديان نفس الوظيفة تماماً.', en: 'The modem and router perform the exact same function.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: المودم يحوّل الإشارة من ISP لرقمية، بينما الراوتر يوزع الإنترنت داخل المنزل.', en: 'False: The modem converts the ISP signal; the router distributes Internet inside the home.' },
      },
    ],
  },
  {
    id: 1,
    unit: 1,
    unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
    num: 2,
    title: { ar: 'التكنولوجيا المستقبلية', en: 'Futuristic Technology' },
    heroHost: { ar: 'البطلة نورة', en: 'Hero Noura' },
    intro: {
      ar: 'هل فكّرت كيف ستكون التكنولوجيا في المستقبل؟ هيا نكتشف الواقع الافتراضي VR والمعزّز AR والذكاء الاصطناعي AI!',
      en: 'Have you imagined the future of technology? Let us explore VR, AR, and Artificial Intelligence!',
    },
    objectives: [
      { ar: 'يشرح مصطلحات: الواقع الافتراضي (VR) والواقع المعزّز (AR) والذكاء الاصطناعي (AI).', en: 'Explain VR, AR, and AI concepts accurately.' },
      { ar: 'يذكر أمثلة عملية لكل تقنية في التعليم والحياة اليومية.', en: 'Cite practical examples for each technology in learning and daily life.' },
      { ar: 'يناقش كيف تجعل التكنولوجيا المتقدمة حياتنا أسهل وأكثر متعة.', en: 'Discuss how advanced tech makes life easier and supports people of determination.' },
    ],
    summary: {
      ar: 'تشمل التكنولوجيا المستقبلية ثلاث تقنيات رئيسية: (1) الواقع الافتراضي (VR) وهو بيئة افتراضية ثلاثية الأبعاد تحتاج نظارة خاصة لخوضها كزيارة متحف بعيد أو الفضاء أو قيادة طائرة. (2) الواقع المعزّز (AR) الذي يجمع بين العالم الحقيقي والواقع الافتراضي بإضافة نماذج ثلاثية الأبعاد للعالم الحقيقي عبر شاشة الهاتف مثل رؤية ديناصور في غرفة المعيشة. (3) الذكاء الاصطناعي (AI) الذي يجعل الآلات تفكر وتتعلم كالإنسان مثل فتح الهاتف بالتعرف على الوجه وتوقع الكلمة التالية وروبوتات المصانع.',
      en: 'Futuristic tech centers on three pillars: (1) Virtual Reality (VR) — a 3D virtual environment requiring a special headset (visiting distant museums, space, or flying a plane). (2) Augmented Reality (AR) — blends the real world with virtual 3D models on a phone screen (like seeing a dinosaur in your living room). (3) Artificial Intelligence (AI) — enables machines to think and learn like humans (Face ID unlock, predictive typing, factory robots).',
    },
    detailedSections: [
      {
        heading: { ar: 'المقارنة الشاملة بين VR و AR و AI', en: 'Complete Comparison: VR vs AR vs AI' },
        layout: 'grid',
        items: [
          {
            title: { ar: 'الواقع الافتراضي (VR)', en: 'Virtual Reality (VR)' },
            description: {
              ar: 'بيئة افتراضية ثلاثية الأبعاد تحجب العالم الحقيقي وتجعلك تشعر وكأنك جزء منها، ويجب ارتداء نظارة خاصة لاستخدامها.',
              en: 'A 3D virtual environment that blocks out the real world and requires a special headset.',
            },
            points: [
              { ar: 'زيارة متحف بعيد أو موقع أثري قديم', en: 'Visit distant museums or ancient sites' },
              { ar: 'القيام بجولة افتراضية في الفضاء أو غابة ديناصورات', en: 'Tour outer space or a dinosaur forest' },
              { ar: 'قيادة طائرة داخل لعبة فيديو', en: 'Fly an airplane in a video game' },
            ],
            tag: { ar: 'بيئة كاملة 3D', en: 'Full 3D World' },
          },
          {
            title: { ar: 'الواقع المعزّز (AR)', en: 'Augmented Reality (AR)' },
            description: {
              ar: 'يجمع بين العالم الحقيقي والواقع الافتراضي عبر عرض نماذج ثلاثية الأبعاد تشبه العالم الحقيقي.',
              en: 'Merges the real world and virtual reality by displaying 3D models over what you see.',
            },
            points: [
              { ar: 'رؤية ديناصور صغير يقف بجانب مقعدك عبر الهاتف', en: 'See a mini dinosaur beside your chair on your phone' },
              { ar: 'ألعاب الهاتف التي تضع شخصيات كرتونية في مكانك الحقيقي', en: 'Mobile games placing cartoon characters in your real space' },
            ],
            tag: { ar: 'دمج الحقيقي + الرقمي', en: 'Real + Digital' },
          },
          {
            title: { ar: 'الذكاء الاصطناعي (AI)', en: 'Artificial Intelligence (AI)' },
            description: {
              ar: 'جعل الآلات تفكّر وتتصرف وتتعلم مثل الإنسان لمساعدتنا في إنجاز مهام متعددة.',
              en: 'Making machines think, learn, and act like humans to assist with tasks.',
            },
            points: [
              { ar: 'فتح الهواتف بواسطة نظام التعرّف على الوجه', en: 'Unlocking phones with facial recognition' },
              { ar: 'توقّع الكلمة التالية أثناء الكتابة على الهاتف', en: 'Predicting the next word while typing' },
              { ar: 'الروبوتات التي تصنع الأشياء في المصانع', en: 'Factory robots assembling products' },
            ],
            tag: { ar: 'تعلم وتفكير', en: 'Learn & Think' },
          },
        ],
      },
      {
        heading: { ar: 'كيف تساعدنا التكنولوجيا المتقدمة؟', en: 'How Advanced Technology Helps Us' },
        layout: 'compare',
        items: [
          { title: { ar: 'حياة أسهل وأكثر متعة', en: 'Easier & More Fun Life' }, description: { ar: 'تُبسّط المهام اليومية والتعلم التفاعلي واستكشاف العلوم والآثار.', en: 'Simplifies daily tasks and makes science and history exploration interactive.' } },
          { title: { ar: 'دعم ذوي الاحتياجات الخاصة', en: 'Supporting People of Determination' }, description: { ar: 'تمكّنهم من إنجاز الكثير من مهامهم اليومية بسهولة واستقلالية.', en: 'Enables greater independence in everyday activities and learning.' } },
        ],
      },
    ],
    terms: [
      { term: { ar: 'الواقع الافتراضي (VR)', en: 'Virtual Reality (VR)' }, def: { ar: 'بيئة افتراضية ثلاثية الأبعاد تسمح بالاستكشاف والتفاعل عبر نظارات خاصة.', en: 'A 3D virtual environment explored with a special headset.' } },
      { term: { ar: 'الواقع المعزّز (AR)', en: 'Augmented Reality (AR)' }, def: { ar: 'يجمع بين العالم الحقيقي والواقع الافتراضي بإضافة نماذج 3D.', en: 'Combines the real world with virtual 3D models.' } },
      { term: { ar: 'الذكاء الاصطناعي (AI)', en: 'Artificial Intelligence (AI)' }, def: { ar: 'قدرة الكمبيوتر والآلات على التفكير والتعلم والاستنتاج مثل الإنسان.', en: 'Computer ability to think, learn, and reason like a human.' } },
    ],
    examples: [
      { text: { ar: 'رؤية الذرات والحشرات أكبر منك حجماً باستخدام نظارات VR.', en: 'Seeing atoms and insects larger than you using VR headsets.' }, enriched: false },
      { text: { ar: 'فتح الهاتف الذكي بنظام التعرف على الوجه (AI).', en: 'Unlocking a smartphone with facial recognition (AI).' }, enriched: false },
      { text: { ar: 'تطبيق كتاب علوم يعرض قلب الإنسان ثلاثي الأبعاد عند توجيه الكاميرا للصفحة.', en: 'A science app showing a 3D beating heart when pointing the camera at a page.' }, enriched: true },
    ],
    mindMap: {
      center: { ar: 'التكنولوجيا المستقبلية', en: 'Futuristic Tech' },
      branches: [
        { title: { ar: 'الواقع الافتراضي VR', en: 'VR' }, color: '#c2207f', children: [
          { label: { ar: 'نظارة خاصة', en: 'VR Headset' }, info: { ar: 'تحجب العالم الحقيقي لتشعر بأنك داخل البيئة 3D.', en: 'Blocks reality so you feel immersed inside the 3D scene.' } },
          { label: { ar: 'جولات افتراضية', en: 'Virtual Tours' }, info: { ar: 'المتاحف، الفضاء، قيادة طائرة، غابة ديناصورات.', en: 'Museums, space, flying planes, dinosaur forest.' } },
        ]},
        { title: { ar: 'الواقع المعزّز AR', en: 'AR' }, color: '#0096cc', children: [
          { label: { ar: 'دمج الواقع', en: 'Mixed View' }, info: { ar: 'يضيف عناصر رقمية ثلاثية الأبعاد لعالمك الحقيقي.', en: 'Adds digital 3D objects into your real surroundings.' } },
          { label: { ar: 'تطبيقات الهاتف', en: 'Phone Apps' }, info: { ar: 'تضع شخصيات كرتونية أو ديناصوراً في غرفتك.', en: 'Places cartoon characters or dinosaurs in your room.' } },
        ]},
        { title: { ar: 'الذكاء الاصطناعي AI', en: 'AI' }, color: '#7c52aa', children: [
          { label: { ar: 'التعرف على الوجه', en: 'Face Unlock' }, info: { ar: 'يفتح الهاتف الذكي بمجرد النظر للكاميرا.', en: 'Unlocks your phone by recognizing your face.' } },
          { label: { ar: 'توقع الكلمات', en: 'Predictive Text' }, info: { ar: 'يقترح الكلمة التالية أثناء الكتابة على الهاتف.', en: 'Suggests the next word while typing.' } },
        ]},
      ],
    },
    modelType: 'vr',
    activityType: 'techClassifier',
    quiz: [
      {
        type: 'mcq',
        q: { ar: 'تجمع تكنولوجيا ........ بين العالم الحقيقي والواقع الافتراضي.', en: '........ technology combines the real world and virtual reality.' },
        opts: [{ ar: 'الواقع المعزز AR', en: 'Augmented Reality (AR)' }, { ar: 'البلوتوث', en: 'Bluetooth' }, { ar: 'المودم', en: 'Modem' }, { ar: 'البصمة الرقمية', en: 'Digital Footprint' }],
        ans: 0,
        exp: { ar: 'الواقع المعزز AR يضيف عناصر ثلاثية الأبعاد إلى العالم الحقيقي.', en: 'AR overlays 3D digital elements onto the real world.' },
      },
      {
        type: 'tf',
        q: { ar: 'يصعب على الذكاء الاصطناعي فتح الهواتف بواسطة الوجه.', en: 'It is hard for AI to unlock phones using facial recognition.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: فتح الهواتف بالتعرف على الوجه من أشهر تطبيقات الذكاء الاصطناعي.', en: 'False: Face unlock is one of the most common AI applications.' },
      },
      {
        type: 'mcq',
        q: { ar: 'يتم ارتداء نظارات خاصة للتعامل مع تقنية:', en: 'Special headsets are worn to interact with:' },
        opts: [{ ar: 'الواقع الافتراضي VR', en: 'Virtual Reality (VR)' }, { ar: 'المحولات', en: 'Switches' }, { ar: 'البلوتوث', en: 'Bluetooth' }, { ar: 'البصمة', en: 'Fingerprint' }],
        ans: 0,
        exp: { ar: 'نظارات الواقع الافتراضي VR تنقلك إلى بيئة افتراضية كاملة.', en: 'VR headsets immerse you inside a full 3D virtual environment.' },
      },
    ],
    frequentQuestions: [
      {
        type: 'mcq',
        frequency: 10,
        source: { ar: 'الغربية + المنوفية + دمياط + الأقصر', en: 'Gharbia + Menoufia + Damietta + Luxor' },
        q: { ar: 'تُستخدم تكنولوجيا ........ في فتح الهاتف بواسطة نظام التعرّف على الوجه.', en: '........ is used to unlock phones using facial recognition.' },
        opts: [{ ar: 'الواقع المعزز', en: 'AR' }, { ar: 'الذكاء الاصطناعي', en: 'AI' }, { ar: 'الواقع الافتراضي', en: 'VR' }, { ar: 'المحولات', en: 'Switches' }],
        ans: 1,
        exp: { ar: 'التعرف على الوجه مثال رئيسي على الذكاء الاصطناعي (AI).', en: 'Facial recognition is a classic example of AI.' },
      },
      {
        type: 'mcq',
        frequency: 9,
        source: { ar: 'القاهرة + بني سويف + الإسكندرية + قنا', en: 'Cairo + Beni Suef + Alexandria + Qena' },
        q: { ar: 'بيئة افتراضية ثلاثية الأبعاد تسمح بالتعامل مع ما تراه وتسمعه كأنه حقيقة:', en: 'A 3D virtual environment that lets you interact with what you see and hear as if real:' },
        opts: [{ ar: 'الواقع الافتراضي VR', en: 'Virtual Reality (VR)' }, { ar: 'الواقع المعزز AR', en: 'Augmented Reality (AR)' }, { ar: 'المودم', en: 'Modem' }, { ar: 'المحوّل', en: 'Switch' }],
        ans: 0,
        exp: { ar: 'الواقع الافتراضي (VR) يحجب المحيط الحقيقي ببيئة 3D غامرة.', en: 'VR creates a fully immersive 3D environment.' },
      },
      {
        type: 'mcq',
        frequency: 8,
        source: { ar: 'الشرقية + أسيوط + سوهاج + المنيا', en: 'Sharqia + Assiut + Sohag + Minya' },
        q: { ar: 'الروبوتات التي تصنع الأشياء في المصانع مثال على تكنولوجيا:', en: 'Robots that manufacture items in factories are an example of:' },
        opts: [{ ar: 'الذكاء الاصطناعي AI', en: 'AI' }, { ar: 'قارئات الشاشة', en: 'Screen Readers' }, { ar: 'البصمة الرقمية', en: 'Digital Footprint' }, { ar: 'HTML', en: 'HTML' }],
        ans: 0,
        exp: { ar: 'تعمل الروبوتات الصناعية الذكية بتقنيات الذكاء الاصطناعي.', en: 'Smart factory robots run on AI.' },
      },
    ],
  },
  {
    id: 2,
    unit: 1,
    unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
    num: 3,
    title: { ar: 'التكنولوجيا المتطورة لذوي الاحتياجات الخاصة', en: 'Advanced Technology for People of Determination' },
    heroHost: { ar: 'البطل زين', en: 'Hero Zain' },
    intro: {
      ar: 'التكنولوجيا للجميع! كيف نقيم تجربة المستخدم ونساعد ذوي الاحتياجات الخاصة على الاستقلالية؟',
      en: 'Technology is for everyone! How do we evaluate User Experience and help people of determination gain independence?',
    },
    objectives: [
      { ar: 'يناقش مفهوم تجربة مستخدمي التكنولوجيا (User Experience).', en: 'Discuss the concept of User Experience (UX).' },
      { ar: 'يذكر أمثلة لأدوات مساعدة مثل تكبير الخط، الأوامر الصوتية، ولوحة مفاتيح برايل.', en: 'List assistive tools such as font enlargement, voice commands, and Braille keyboards.' },
      { ar: 'يقيّم جهازاً تكنولوجياً متقدماً (الروبوت المنزلي الذكي) من حيث الإيجابيات والسلبيات.', en: 'Evaluate an advanced device (Smart Home Robot) using pros and cons.' },
    ],
    summary: {
      ar: 'تجربة مستخدمي التكنولوجيا (User Experience) هي وصف لكيفية استخدام الأشخاص للأجهزة المتطورة والتفاعل معها وشعورهم تجاهها، وتهدف إلى تحسين استقلالية الأفراد وحياة ذوي الاحتياجات الخاصة. من أمثلتها: تكبير الخط والأوامر الصوتية لضعاف البصر أو صعوبة استخدام اليدين، وأجهزة الكمبيوتر بلوحة مفاتيح برايل للمكفوفين. وعند تقييم أي منتج تكنولوجي (مثل الروبوت المنزلي الذكي) ننظر إلى: سهولة الاستخدام، سهولة الوصول إليه، كونه مرغوباً ومفيداً، وقابلية التطوير (دون إغفال السلبيات كالسعر المرتفع أو صعوبة تنظيف الزوايا).',
      en: 'User Experience (UX) describes how people use and interact with advanced devices and how they feel about them. Its goals are improving independence and enriching the lives of people of determination. Examples include font enlargement & voice commands (for low vision or hand difficulty) and Braille laptop keyboards (for the blind). When evaluating advanced devices (like a smart home robot), we check: usefulness/ease of use, accessibility, desirability, and upgradability — alongside drawbacks such as high cost or unreachable corners.',
    },
    detailedSections: [
      {
        heading: { ar: 'تجربة مستخدمي التكنولوجيا وأمثلة التكنولوجيا المساعدة', en: 'User Experience & Assistive Tech Examples' },
        layout: 'grid',
        items: [
          {
            title: { ar: 'تكبير الخط والأوامر الصوتية', en: 'Font Enlargement & Voice Commands' },
            description: { ar: 'خيارات مدمجة في الهواتف الذكية تساعد ضعاف البصر أو من يجدون صعوبة في استخدام أيديهم.', en: 'Built-in smartphone options helping people with low vision or limited hand mobility.' },
            tag: { ar: 'دعم البصر والحركة', en: 'Vision & Mobility' },
          },
          {
            title: { ar: 'لوحة مفاتيح برايل (Braille)', en: 'Braille Keyboard' },
            description: { ar: 'أجهزة كمبيوتر محمولة تحتوي على لوحة مفاتيح برايل لمساعدة المكفوفين على القراءة والكتابة بسهولة.', en: 'Laptops equipped with Braille keyboards helping blind users read and write easily.' },
            tag: { ar: 'للمكفوفين', en: 'For the Blind' },
          },
          {
            title: { ar: 'أهداف تجربة المستخدم', en: 'UX Goals' },
            description: { ar: 'تحسين استقلالية الأفراد وتحسين حياة ذوي الاحتياجات الخاصة وشمول جميع المستخدمين.', en: 'Improving personal independence and designing tech everyone can use.' },
            tag: { ar: 'الهدف الأساسي', en: 'Core Goal' },
          },
        ],
      },
      {
        heading: { ar: 'عوامل تقييم الأجهزة المتقدمة (مثال: الروبوت المنزلي الذكي)', en: 'Evaluating Tech Devices (Example: Smart Home Robot)' },
        layout: 'compare',
        items: [
          {
            title: { ar: 'الإيجابيات ومعايير التقييم الجيد', en: 'Positive Criteria' },
            description: { ar: 'يجب أن يكون المنتج مفيداً وسهل الاستخدام وقابلاً للتطوير.', en: 'A good tech product should be useful, accessible, and upgradable.' },
            points: [
              { ar: 'مفيد وسهل الاستخدام (ينظف الأرضيات تلقائياً)', en: 'Useful & easy to use (cleans floors automatically)' },
              { ar: 'سهل الوصول إليه (لكبار السن وذوي صعوبة الحركة)', en: 'Accessible (great for seniors & limited mobility)' },
              { ar: 'مرغوب فيه (يوفر الوقت والجهد)', en: 'Desirable (saves time and effort)' },
              { ar: 'إمكانية التطوير (حجم أصغر أو إضافة كاميرا)', en: 'Upgradable (smaller size or adding a camera)' },
            ],
          },
          {
            title: { ar: 'السلبيات والعيوب المحتملة', en: 'Potential Drawbacks' },
            description: { ar: 'لا يجب التقييم على أساس الإيجابيات فقط، بل يجب ذكر العيوب أيضاً:', en: 'Evaluation must consider drawbacks as well as positives:' },
            points: [
              { ar: 'ارتفاع سعره', en: 'High cost' },
              { ar: 'عدم قدرته على تنظيف الزوايا الصعبة', en: 'Cannot reach tight corners' },
              { ar: 'لا يتعامل بسهولة مع الأشياء الصغيرة على الأرض', en: 'Struggles with small objects on the floor' },
            ],
          },
        ],
      },
    ],
    terms: [
      { term: { ar: 'تجربة المستخدم (UX)', en: 'User Experience (UX)' }, def: { ar: 'وصف لكيفية استخدام الأشخاص للأجهزة التكنولوجية المتطورة والتفاعل معها.', en: 'Describes how people use, interact with, and feel about a technology device.' } },
      { term: { ar: 'لوحة مفاتيح برايل', en: 'Braille Keyboard' }, def: { ar: 'لوحة مفاتيح تساعد المكفوفين على القراءة والكتابة على الكمبيوتر.', en: 'A tactile keyboard helping blind users read and write on computers.' } },
      { term: { ar: 'تكبير الخط', en: 'Font Enlargement' }, def: { ar: 'خاصية في الهاتف الذكي تساعد ضعاف البصر على قراءة النصوص بوضوح.', en: 'Smartphone feature helping users with low vision read clearly.' } },
    ],
    examples: [
      { text: { ar: 'استخدام شخص ضعيف البصر لتكبير الخط والأوامر الصوتية على هاتفه.', en: 'A person with low vision using larger fonts and voice commands on their phone.' }, enriched: false },
      { text: { ar: 'روبوت منزلي ذكي يساعد كبار السن على تنظيف الأرضيات تلقائياً.', en: 'A smart home robot vacuum helping seniors clean floors automatically.' }, enriched: false },
      { text: { ar: 'نظارة ذكية تقرأ النصوص المكتوبة بصوت عالٍ للمكفوفين.', en: 'Smart glasses reading printed text aloud for blind users.' }, enriched: true },
    ],
    mindMap: {
      center: { ar: 'تجربة المستخدم وذوو الهمم', en: 'UX & Assistive Tech' },
      branches: [
        { title: { ar: 'وسائل مساعدة', en: 'Assistive Tools' }, color: '#c2207f', children: [
          { label: { ar: 'تكبير الخط والصوت', en: 'Zoom & Voice' }, info: { ar: 'يدعم ضعاف البصر ومن يواجهون صعوبة باليدين.', en: 'Supports low vision and limited hand mobility.' } },
          { label: { ar: 'لوحة برايل', en: 'Braille Keyboard' }, info: { ar: 'تمكن المكفوفين من القراءة والكتابة.', en: 'Enables blind users to read and write.' } },
        ]},
        { title: { ar: 'معايير التقييم', en: 'Evaluation Factors' }, color: '#0096cc', children: [
          { label: { ar: 'مفيد وسهل', en: 'Useful & Easy' }, info: { ar: 'سهولة الاستخدام والوصول للجميع.', en: 'Easy to use and accessible to all.' } },
          { label: { ar: 'قابل للتطوير', en: 'Upgradable' }, info: { ar: 'إضافة ميزات مثل كاميرا للروبوت المنزلي.', en: 'Adding new features like a robot camera.' } },
        ]},
        { title: { ar: 'الهدف الأسمى', en: 'Main Goal' }, color: '#7c52aa', children: [
          { label: { ar: 'الاستقلالية', en: 'Independence' }, info: { ar: 'اعتماد الفرد على نفسه في مهامه اليومية.', en: 'Helping individuals complete daily tasks independently.' } },
          { label: { ar: 'تحسين الحياة', en: 'Better Life' }, info: { ar: 'تصميم تقنيات شاملة تخدم الجميع.', en: 'Inclusive tech that improves quality of life.' } },
        ]},
      ],
    },
    modelType: 'assistive',
    activityType: 'assistiveMatcher',
    quiz: [
      {
        type: 'mcq',
        q: { ar: 'ما المصطلح الذي يصف كيفية تفاعل الشخص مع جهاز تكنولوجي وشعوره تجاهه؟', en: 'Which term describes how a person interacts with and feels about a tech device?' },
        opts: [{ ar: 'تجربة المستخدم (UX)', en: 'User Experience (UX)' }, { ar: 'الواقع المعزز', en: 'AR' }, { ar: 'الذكاء الاصطناعي', en: 'AI' }, { ar: 'الإنترانت', en: 'Intranet' }],
        ans: 0,
        exp: { ar: 'تجربة المستخدم (User Experience) تصف تفاعل الإنسان مع التكنولوجيا.', en: 'UX describes how people use and interact with technology.' },
      },
      {
        type: 'tf',
        q: { ar: 'عند تقييم أي جهاز تكنولوجي، يجب أن ننظر إلى إيجابياته فقط.', en: 'When evaluating any tech device, we should look only at its positives.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: يجب تقييم الإيجابيات والسلبيات معاً مثل السعر أو القصور.', en: 'False: We must evaluate both pros and cons (such as price or limits).' },
      },
      {
        type: 'mcq',
        q: { ar: 'تساعد لوحة مفاتيح «برايل» في أجهزة الكمبيوتر المحمولة:', en: 'A Braille laptop keyboard helps:' },
        opts: [{ ar: 'ضعاف السمع', en: 'Hard of hearing' }, { ar: 'المكفوفين', en: 'Blind users' }, { ar: 'المبرمجين فقط', en: 'Only programmers' }, { ar: 'الأطفال فقط', en: 'Only children' }],
        ans: 1,
        exp: { ar: 'لوحة مفاتيح برايل تساعد المكفوفين على القراءة والكتابة.', en: 'Braille keyboards allow blind users to read and write.' },
      },
    ],
    frequentQuestions: [
      {
        type: 'mcq',
        frequency: 9,
        source: { ar: 'المنوفية + سوهاج + الإسماعيلية + التقييمات', en: 'Menoufia + Sohag + Ismailia' },
        q: { ar: 'لماذا يُعتبر تكبير الخط في شاشة الهاتف ميزة مهمة؟', en: 'Why is font enlargement an important smartphone feature?' },
        opts: [{ ar: 'يسرّع الجهاز', en: 'Speeds up device' }, { ar: 'يساعد ضعاف البصر', en: 'Helps low vision users' }, { ar: 'يغير شكل الهاتف', en: 'Changes phone shape' }, { ar: 'يقلل المساحة', en: 'Saves storage' }],
        ans: 1,
        exp: { ar: 'تكبير الخط يساعد ضعاف البصر على القراءة بوضوح.', en: 'Larger fonts make reading easier for low-vision users.' },
      },
      {
        type: 'mcq',
        frequency: 8,
        source: { ar: 'الغربية + بني سويف + الإسكندرية + الأقصر', en: 'Gharbia + Beni Suef + Alexandria + Luxor' },
        q: { ar: 'أحد أهم أهداف تجربة المستخدمين للتكنولوجيا:', en: 'One of the main goals of User Experience (UX) is:' },
        opts: [{ ar: 'تحسين استقلالية الأفراد', en: 'Improving independence' }, { ar: 'صعوبة الاستخدام', en: 'Difficulty of use' }, { ar: 'عدم الفائدة', en: 'No usefulness' }, { ar: 'التعقيد', en: 'Complexity' }],
        ans: 0,
        exp: { ar: 'تحسين استقلالية الأفراد وذوي الهمم هو الهدف الأبرز لتجربة المستخدم.', en: 'UX focuses on improving independence and life quality.' },
      },
      {
        type: 'tf',
        frequency: 6,
        source: { ar: 'الشرقية + الكتاب المدرسي', en: 'Sharqia + Textbook' },
        q: { ar: 'يجب على مصمّمي التكنولوجيا أن يفكروا فقط في احتياجات المستخدمين الأصحاء.', en: 'Tech designers should only think about the needs of able-bodied users.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: يجب أن يتخيل المصممون كيف سيستخدم الجميع الجهاز بما في ذلك ذوو الهمم.', en: 'False: Designers must consider all users including people of determination.' },
      },
    ],
  },
  {
    id: 3,
    unit: 1,
    unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
    num: 4,
    title: { ar: 'أدوات البحث الرقمي', en: 'Digital Search Tools' },
    heroHost: { ar: 'الروبوت بيتو', en: 'Robot Bito' },
    intro: {
      ar: 'أين تبحث لو أردت كتاباً أو معلومة موثوقة؟ وكيف تنسخ وتقص وتلصق بسرعة باختصارات لوحة المفاتيح؟',
      en: 'Where do you search for a reliable book or article? And how do keyboard shortcuts speed up your work?',
    },
    objectives: [
      { ar: 'يفرّق بين الاستخدام التعليمي وغير التعليمي للتطبيقات الرقمية.', en: 'Distinguish educational vs non-educational uses of digital apps.' },
      { ar: 'يفرّق بين قواعد البيانات (بنك المعرفة المصري)، وفهرس المكتبة، ومحركات البحث (جوجل).', en: 'Compare databases (EKB), library catalogs, and search engines (Google).' },
      { ar: 'يستخدم اختصارات لوحة المفاتيح للنسخ (Ctrl+C) والقص (Ctrl+X) واللصق (Ctrl+V).', en: 'Use keyboard shortcuts: Copy (Ctrl+C), Cut (Ctrl+X), and Paste (Ctrl+V).' },
    ],
    summary: {
      ar: 'تساعدنا التطبيقات الرقمية في الجانب التعليمي (البحث، الدروس الإلكترونية، التواصل مع المعلمين) وغير التعليمي (تنظيم الوقت، التواصل، التسوق). من أدوات البحث الرقمي: قاعدة البيانات وهي تشبه مكتبة كبيرة ومنظمة جداً، مثل بنك المعرفة المصري (EKB)؛ وفهرس المكتبة (مثل فهرس مكتبة الإسكندرية) الذي يضم كل المصادر الموجودة داخل المكتبة؛ ومحركات البحث (مثل جوجل) التي تبحث في العالم كله لكنها قد تعطي معلومات غير مؤكدة. ونستخدم الكلمات المفتاحية للبحث داخل قواعد البيانات، ونوفر الوقت باختصارات لوحة المفاتيح: النسخ (Ctrl+C)، القص (Ctrl+X)، اللصق (Ctrl+V).',
      en: 'Digital apps serve educational purposes (research, online lessons, communicating with teachers) and non-educational ones (time management, social media, shopping). Digital search tools include: Databases — huge organized digital libraries like the Egyptian Knowledge Bank (EKB); Library Catalogs (like Bibliotheca Alexandrina Catalog) listing items inside the library; and Search Engines (like Google) which search worldwide but may return unverified info. Use keywords inside databases and save time with Copy (Ctrl+C), Cut (Ctrl+X), and Paste (Ctrl+V).',
    },
    detailedSections: [
      {
        heading: { ar: 'مقارنة أدوات البحث الرقمي الثلاث', en: 'Comparing the 3 Digital Search Tools' },
        layout: 'grid',
        items: [
          {
            title: { ar: 'بنك المعرفة المصري (EKB)', en: 'Egyptian Knowledge Bank (EKB)' },
            description: { ar: 'قاعدة بيانات عامة كبيرة جداً ومكتبة رقمية تضم كل أنواع المعلومات الموثوقة والمفيدة للدراسة.', en: 'A huge public database and digital library containing reliable educational resources.' },
            tag: { ar: 'قاعدة بيانات عامة', en: 'Public Database' },
          },
          {
            title: { ar: 'فهرس مكتبة الإسكندرية', en: 'Bibliotheca Alexandrina Catalog' },
            description: { ar: 'قاعدة بيانات تضم كل المصادر والعناصر والكتب التي تحتويها المكتبة نفسها.', en: 'A database listing all books and resources housed inside the library itself.' },
            tag: { ar: 'فهرس مكتبة', en: 'Library Catalog' },
          },
          {
            title: { ar: 'محرك البحث (Google)', en: 'Search Engine (Google)' },
            description: { ar: 'يشبه البحث في كل العالم في نفس الوقت، لكنه قد يعطيك معلومات غير مؤكدة لذا يجب الحذر.', en: 'Searches the whole web at once, but may return unverified info so check carefully.' },
            tag: { ar: 'بحث على الإنترنت', en: 'Web Search' },
          },
        ],
      },
      {
        heading: { ar: 'اختصارات لوحة المفاتيح للنسخ والقص واللصق', en: 'Keyboard Shortcuts: Copy, Cut & Paste' },
        layout: 'grid',
        items: [
          {
            title: { ar: 'النسخ (Copy)', en: 'Copy' },
            description: { ar: 'لأخذ نسخة من النص دون نقله من مكانه الأصلي.', en: 'Make a copy while keeping the original in place.' },
            code: 'Ctrl + C',
            tag: { ar: '1. حدد ← 2. Ctrl+C', en: '1. Select → 2. Ctrl+C' },
          },
          {
            title: { ar: 'القص (Cut)', en: 'Cut' },
            description: { ar: 'لنقل شيء من مكانه الأصلي إلى مكان آخر.', en: 'Remove an item from its original spot to move it.' },
            code: 'Ctrl + X',
            tag: { ar: '1. حدد ← 2. Ctrl+X', en: '1. Select → 2. Ctrl+X' },
          },
          {
            title: { ar: 'اللصق (Paste)', en: 'Paste' },
            description: { ar: 'بعد النسخ أو القص: اذهب للمكان الجديد ثم اضغط Ctrl+V.', en: 'After copying or cutting: move to the new location and press Ctrl+V.' },
            code: 'Ctrl + V',
            tag: { ar: 'يُستخدم بعد النسخ/القص', en: 'Used after Copy/Cut' },
          },
        ],
      },
      {
        heading: { ar: 'استخدامات التطبيقات الرقمية', en: 'Uses of Digital Applications' },
        layout: 'compare',
        items: [
          {
            title: { ar: 'في الجانب التعليمي', en: 'Educational Uses' },
            description: { ar: 'تطوير العملية التعليمية وجعلها أكثر تفاعلاً ومتعة:', en: 'Making learning interactive and enjoyable:' },
            points: [
              { ar: 'البحث عن المعلومات وحضور الدروس الإلكترونية', en: 'Researching info & attending online lessons' },
              { ar: 'تنفيذ الأنشطة والتواصل مع الزملاء والمعلمين', en: 'Doing activities & contacting peers/teachers' },
            ],
          },
          {
            title: { ar: 'في الجانب غير التعليمي', en: 'Non-Educational Uses' },
            description: { ar: 'تسهيل شؤون الحياة اليومية:', en: 'Helping with everyday tasks:' },
            points: [
              { ar: 'تنظيم الوقت والتواصل الاجتماعي', en: 'Time management & social communication' },
              { ar: 'إنجاز الأعمال والتسوق الإلكتروني', en: 'Work tasks & online shopping' },
            ],
          },
        ],
      },
    ],
    terms: [
      { term: { ar: 'قاعدة البيانات', en: 'Database' }, def: { ar: 'تشبه مكتبة كبيرة جداً ومنظمة بداخلها معلومات كثيرة لكل منها مكان محدد.', en: 'Like a huge organized library where every piece of info has a set place.' } },
      { term: { ar: 'فهرس المكتبة', en: 'Library Catalog' }, def: { ar: 'قاعدة بيانات تضم كل المصادر والعناصر التي تحتويها المكتبة.', en: 'A database containing all sources and items held in a library.' } },
      { term: { ar: 'محركات البحث', en: 'Search Engines' }, def: { ar: 'تبحث عبر الإنترنت باستخدام الكلمات المفتاحية مثل جوجل.', en: 'Tools that search the web using keywords, like Google.' } },
      { term: { ar: 'بنك المعرفة المصري (EKB)', en: 'EKB' }, def: { ar: 'قاعدة بيانات عامة ومكتبة رقمية موثوقة ومجانية في مصر.', en: 'A trusted, free Egyptian public digital library & database.' } },
    ],
    examples: [
      { text: { ar: 'استخدام فهرس مكتبة الإسكندرية للعثور على الكتب الموجودة داخل المكتبة.', en: 'Using the Bibliotheca Alexandrina catalog to locate books inside the library.' }, enriched: false },
      { text: { ar: 'استخدام أوامر Ctrl+C و Ctrl+X و Ctrl+V داخل برنامج Word و Excel.', en: 'Using Ctrl+C, Ctrl+X, and Ctrl+V inside Word and Excel.' }, enriched: false },
      { text: { ar: 'استخدام الكلمات المفتاحية الدقيقة لتقليل عدد النتائج غير المرتبطة.', en: 'Using focused keywords to reduce irrelevant search results.' }, enriched: true },
    ],
    mindMap: {
      center: { ar: 'أدوات البحث الرقمي', en: 'Digital Search Tools' },
      branches: [
        { title: { ar: 'أدوات البحث', en: 'Search Tools' }, color: '#c2207f', children: [
          { label: { ar: 'بنك المعرفة EKB', en: 'EKB Database' }, info: { ar: 'قاعدة بيانات عامة منظمة وموثوقة.', en: 'Organized and trusted public database.' } },
          { label: { ar: 'فهرس المكتبة', en: 'Library Catalog' }, info: { ar: 'مثل فهرس مكتبة الإسكندرية.', en: 'Such as Bibliotheca Alexandrina catalog.' } },
          { label: { ar: 'محرك Google', en: 'Google Search' }, info: { ar: 'يبحث عالمياً لكن قد يحوي معلومات غير مؤكدة.', en: 'Searches globally; verify results carefully.' } },
        ]},
        { title: { ar: 'اختصارات المفاتيح', en: 'Shortcuts' }, color: '#0096cc', children: [
          { label: { ar: 'نسخ Ctrl+C', en: 'Copy Ctrl+C' }, info: { ar: 'أخذ نسخة مع بقاء الأصل.', en: 'Copies without removing the original.' } },
          { label: { ar: 'قص Ctrl+X', en: 'Cut Ctrl+X' }, info: { ar: 'نقل العنصر من مكانه الأصلي.', en: 'Moves item from original position.' } },
          { label: { ar: 'لصق Ctrl+V', en: 'Paste Ctrl+V' }, info: { ar: 'وضع العنصر المنسوخ أو المقصوص.', en: 'Places the copied or cut item.' } },
        ]},
        { title: { ar: 'الكلمات المفتاحية', en: 'Keywords' }, color: '#7c52aa', children: [
          { label: { ar: 'البحث الدقيق', en: 'Focused Search' }, info: { ar: 'تُستخدم داخل قواعد البيانات للوصول السريع.', en: 'Used inside databases for fast retrieval.' } },
        ]},
      ],
    },
    modelType: 'search',
    activityType: 'searchLab',
    quiz: [
      {
        type: 'mcq',
        q: { ar: 'قاعدة بيانات تضم كل المصادر والعناصر التي تحتويها المكتبة تُسمى:', en: 'A database containing all sources and items inside a library is called:' },
        opts: [{ ar: 'فهرس المكتبة', en: 'Library Catalog' }, { ar: 'الإنترنت', en: 'Internet' }, { ar: 'برنامج الرسام', en: 'Paint' }, { ar: 'المودم', en: 'Modem' }],
        ans: 0,
        exp: { ar: 'فهرس المكتبة يضم جميع الكتب والمصادر داخل المكتبة.', en: 'A library catalog lists all items inside the library.' },
      },
      {
        type: 'mcq',
        q: { ar: 'للصق جملة ما تم نسخها أو قصها نضغط على:', en: 'To paste a copied or cut sentence, press:' },
        opts: [{ ar: 'Ctrl + C', en: 'Ctrl + C' }, { ar: 'Ctrl + X', en: 'Ctrl + X' }, { ar: 'Ctrl + V', en: 'Ctrl + V' }, { ar: 'Ctrl + Z', en: 'Ctrl + Z' }],
        ans: 2,
        exp: { ar: 'Ctrl + V هو اختصار اللصق (Paste).', en: 'Ctrl + V is the Paste shortcut.' },
      },
      {
        type: 'tf',
        q: { ar: 'يُعد بنك المعرفة المصري (EKB) مثالاً لقاعدة بيانات عامة.', en: 'The Egyptian Knowledge Bank (EKB) is an example of a public database.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 0,
        exp: { ar: 'صح: بنك المعرفة المصري قاعدة بيانات عامة ومكتبة رقمية موثوقة.', en: 'True: EKB is a reliable public digital library and database.' },
      },
    ],
    frequentQuestions: [
      {
        type: 'mcq',
        frequency: 10,
        source: { ar: 'الإسكندرية + المنوفية + القاهرة + سوهاج', en: 'Alexandria + Menoufia + Cairo + Sohag' },
        q: { ar: 'لتنفيذ أمر اللصق (Paste) يتم الضغط على مفتاحي ........ معاً.', en: 'To execute the Paste command, press ........ together.' },
        opts: [{ ar: 'Ctrl + C', en: 'Ctrl + C' }, { ar: 'Ctrl + V', en: 'Ctrl + V' }, { ar: 'Ctrl + X', en: 'Ctrl + X' }, { ar: 'Ctrl + P', en: 'Ctrl + P' }],
        ans: 1,
        exp: { ar: 'Ctrl+C للنسخ، Ctrl+X للقص، وCtrl+V للصق.', en: 'Ctrl+C copies, Ctrl+X cuts, and Ctrl+V pastes.' },
      },
      {
        type: 'tf',
        frequency: 9,
        source: { ar: 'الشرقية + الإسماعيلية + بني سويف + دمياط', en: 'Sharqia + Ismailia + Beni Suef + Damietta' },
        q: { ar: 'تُستخدم الكلمات المفتاحية عند البحث داخل قواعد البيانات.', en: 'Keywords are used when searching inside databases.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 0,
        exp: { ar: 'صح: الكلمات المفتاحية تختصر وقت البحث داخل قواعد البيانات.', en: 'True: Keywords make database searches fast and accurate.' },
      },
      {
        type: 'mcq',
        frequency: 8,
        source: { ar: 'قنا + الدقهلية + الشرقية + الأقصر', en: 'Qena + Dakahlia + Sharqia + Luxor' },
        q: { ar: 'مكتبة منظمة بداخلها معلومات كثيرة يسهل الوصول إليها تُسمى:', en: 'An organized library containing lots of easily accessible info is called:' },
        opts: [{ ar: 'الشبكات', en: 'Networks' }, { ar: 'قاعدة البيانات', en: 'Database' }, { ar: 'الملفات النصية', en: 'Text Files' }, { ar: 'الكتب الورقية', en: 'Paper Books' }],
        ans: 1,
        exp: { ar: 'قاعدة البيانات تنظم المعلومات بحيث يكون لكل معلومة مكان محدد.', en: 'A database organizes info so every record has a specific place.' },
      },
    ],
  },
  {
    id: 4,
    unit: 1,
    unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
    num: 5,
    title: { ar: 'كيف تعمل أنظمة تشغيل الأجهزة؟', en: 'How Do Device Operating Systems Work?' },
    heroHost: { ar: 'البطلة نورة', en: 'Hero Noura' },
    intro: {
      ar: 'تخيّل أنك مدير مطعم كبير تدير الموظفين والمهام — هذا بالضبط دور نظام التشغيل داخل جهازك!',
      en: 'Imagine being a restaurant manager coordinating staff and tasks — that is exactly what an Operating System does!',
    },
    objectives: [
      { ar: 'يشرح ماهيّة نظام التشغيل (Operating System - OS) ووظيفته.', en: 'Explain what an Operating System (OS) is and its core duties.' },
      { ar: 'يقارن بين أنظمة تشغيل الهواتف (Android, iOS) والكمبيوتر (Windows, macOS).', en: 'Compare mobile OS (Android, iOS) and computer OS (Windows, macOS).' },
      { ar: 'يميّز بين الأنظمة مفتوحة المصدر ومغلقة المصدر والأنظمة المتطورة (ROS والسيارات الذاتية).', en: 'Distinguish open-source vs closed-source OS and advanced OS (ROS & self-driving cars).' },
    ],
    summary: {
      ar: 'نظام التشغيل (OS) هو البرنامج الرئيسي المسؤول عن إدارة كل شيء في الجهاز ويجعل أجزاءه تعمل في تناغم، ويتحكم في تفاعلك مع الشاشة والماوس ولوحة المفاتيح. أشهر أنظمة الهواتف: Android (الأكثر شيوعاً ومفتوح المصدر) وiOS (خاص بهواتف آيفون وآيباد ومغلق المصدر وآمن جداً). أشهر أنظمة الكمبيوتر: Windows (الأكثر استخداماً ومغلق المصدر) وmacOS (خاص بأجهزة Apple MacBook وiMac). كما توجد أنظمة متطورة مثل نظام تشغيل الروبوت (ROS) ونظام تشغيل السيارات ذاتية القيادة.',
      en: 'An Operating System (OS) is the main program responsible for managing everything inside a device, making all parts work in harmony and controlling interaction with the screen, mouse, and keyboard. Mobile OS: Android (most common & open-source) and iOS (Apple iPhone/iPad, closed-source & secure). PC OS: Windows (most widely used, closed-source) and macOS (Apple MacBook & iMac). Advanced OS include Robot Operating System (ROS) and self-driving car operating systems.',
    },
    detailedSections: [
      {
        heading: { ar: 'أنواع أنظمة التشغيل', en: 'Types of Operating Systems' },
        layout: 'grid',
        items: [
          { title: { ar: 'Android (هواتف)', en: 'Android (Mobile)' }, description: { ar: 'الأكثر شيوعاً حول العالم، تستخدمه معظم شركات الموبايل، وهو مفتوح المصدر.', en: 'Most popular mobile OS worldwide; used by most manufacturers and open-source.' }, tag: { ar: 'مفتوح المصدر', en: 'Open Source' } },
          { title: { ar: 'iOS (هواتف وآيباد)', en: 'iOS (iPhone & iPad)' }, description: { ar: 'خاص بأجهزة آبل آيفون وآيباد، يتميز بكونه نظاماً مغلقاً وآمناً جداً.', en: 'Apple mobile OS for iPhone and iPad; closed-source and very secure.' }, tag: { ar: 'مغلق المصدر', en: 'Closed Source' } },
          { title: { ar: 'Windows (كمبيوتر)', en: 'Windows (PC)' }, description: { ar: 'من أشهر الأنظمة وأكثرها استخداماً على أجهزة الكمبيوتر المكتبية والمحمولة.', en: 'The most widely used OS on desktop and laptop computers.' }, tag: { ar: 'مغلق المصدر', en: 'Closed Source' } },
          { title: { ar: 'macOS (أجهزة آبل)', en: 'macOS (Mac)' }, description: { ar: 'نظام تشغيل أجهزة آبل MacBook وiMac، يتميز بتصميمه الأنيق وسهولة استخدامه.', en: 'Runs on Apple MacBook and iMac computers; sleek design and easy to use.' }, tag: { ar: 'شركة Apple', en: 'Apple' } },
          { title: { ar: 'نظام تشغيل الروبوت (ROS)', en: 'Robot OS (ROS)' }, description: { ar: 'نظام تشغيل متطور يُستخدم في برمجة وإدارة الروبوتات.', en: 'An advanced operating system specifically for robotics.' }, tag: { ar: 'نظام متطور', en: 'Advanced OS' } },
          { title: { ar: 'السيارات ذاتية القيادة', en: 'Self-Driving Cars OS' }, description: { ar: 'نظام متطور يدير المستشعرات والقيادة الذاتية بأمان.', en: 'Advanced OS coordinating sensors and autonomous navigation.' }, tag: { ar: 'نظام متطور', en: 'Advanced OS' } },
        ],
      },
      {
        heading: { ar: 'مقارنة: مفتوح المصدر مقابل مغلق المصدر', en: 'Open Source vs Closed Source' },
        layout: 'compare',
        items: [
          {
            title: { ar: 'مفتوح المصدر (Open Source)', en: 'Open Source' },
            description: { ar: 'نظام يمكن لأي شخص أن يرى الكود البرمجي الخاص به ويعدّله.', en: 'Anyone can view and modify its source code.' },
            points: [{ ar: 'مثال: Android', en: 'Example: Android' }],
          },
          {
            title: { ar: 'مغلق المصدر (Closed Source)', en: 'Closed Source' },
            description: { ar: 'نظام لا يمكن لأي شخص رؤية أو تعديل الكود الخاص به إلا الشركة المالكة.', en: 'Source code cannot be viewed or modified except by the owning company.' },
            points: [{ ar: 'مثال: Windows و iOS', en: 'Examples: Windows & iOS' }],
          },
        ],
      },
    ],
    terms: [
      { term: { ar: 'نظام التشغيل (OS)', en: 'Operating System (OS)' }, def: { ar: 'البرنامج الرئيسي المسؤول عن إدارة كل شيء في الجهاز وجعل أجزائه تعمل بتناغم.', en: 'The main program managing all hardware/software so parts work in harmony.' } },
      { term: { ar: 'مفتوح المصدر (Open Source)', en: 'Open Source' }, def: { ar: 'يمكن لأي شخص قراءة الكود البرمجي وتعديله مثل Android.', en: 'Source code can be read and modified by anyone (e.g. Android).' } },
      { term: { ar: 'مغلق المصدر (Closed Source)', en: 'Closed Source' }, def: { ar: 'لا يمكن رؤية أو تعديل كوده إلا الشركة المالكة مثل Windows وiOS.', en: 'Only the owning company can view/edit the code (e.g. Windows, iOS).' } },
      { term: { ar: 'ROS', en: 'ROS' }, def: { ar: 'نظام تشغيل مخصص للروبوتات (Robot Operating System).', en: 'Robot Operating System for powering robots.' } },
    ],
    examples: [
      { text: { ar: 'تشبيه مدير المطعم: ينظم الموظفين (البرامج) والمهام (العمليات).', en: 'Restaurant manager analogy: coordinates staff (programs) and tasks (processes).' }, enriched: false },
      { text: { ar: 'استخدام نظام iOS على أجهزة آيفون وآيباد وmacOS على أجهزة ماك.', en: 'Running iOS on iPhone/iPad and macOS on MacBook/iMac.' }, enriched: false },
      { text: { ar: 'التحقق من إصدار نظام التشغيل داخل إعدادات الهاتف الذكي.', en: 'Checking your OS name and version inside smartphone settings.' }, enriched: false },
    ],
    mindMap: {
      center: { ar: 'أنظمة التشغيل OS', en: 'Operating Systems' },
      branches: [
        { title: { ar: 'أنظمة الهواتف', en: 'Mobile OS' }, color: '#0096cc', children: [
          { label: { ar: 'Android', en: 'Android' }, info: { ar: 'الأكثر شيوعاً ومفتوح المصدر.', en: 'Most popular and open-source.' } },
          { label: { ar: 'iOS', en: 'iOS' }, info: { ar: 'خاص بشركة Apple ومغلق وآمن.', en: 'Apple-exclusive, closed and secure.' } },
        ]},
        { title: { ar: 'أنظمة الكمبيوتر', en: 'Desktop OS' }, color: '#c2207f', children: [
          { label: { ar: 'Windows', en: 'Windows' }, info: { ar: 'الأكثر استخداماً ومغلق المصدر.', en: 'Most used and closed-source.' } },
          { label: { ar: 'macOS', en: 'macOS' }, info: { ar: 'خاص بأجهزة MacBook وiMac.', en: 'For Apple MacBook and iMac.' } },
        ]},
        { title: { ar: 'أنظمة متطورة', en: 'Advanced OS' }, color: '#7c52aa', children: [
          { label: { ar: 'ROS', en: 'ROS' }, info: { ar: 'نظام تشغيل الروبوتات.', en: 'Robot Operating System.' } },
          { label: { ar: 'السيارات الذاتية', en: 'Self-Driving Cars' }, info: { ar: 'تعمل بنظام تشغيل متطور.', en: 'Powered by an advanced OS.' } },
        ]},
      ],
    },
    modelType: 'os',
    activityType: 'osSelector',
    quiz: [
      {
        type: 'mcq',
        q: { ar: 'أي نظام تشغيل للهواتف المحمولة يُعتبر مغلق المصدر؟', en: 'Which mobile operating system is closed-source?' },
        opts: [{ ar: 'Android', en: 'Android' }, { ar: 'iOS', en: 'iOS' }, { ar: 'Linux', en: 'Linux' }, { ar: 'ROS', en: 'ROS' }],
        ans: 1,
        exp: { ar: 'نظام Apple iOS مغلق المصدر وآمن جداً، بينما Android مفتوح المصدر.', en: 'Apple iOS is closed-source, while Android is open-source.' },
      },
      {
        type: 'tf',
        q: { ar: 'لغة الترميز HTML هي نوع من أنواع أنظمة التشغيل.', en: 'HTML is a type of operating system.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: HTML لغة ترميز لإنشاء صفحات الويب وليست نظام تشغيل.', en: 'False: HTML is a markup language for building web pages, not an OS.' },
      },
      {
        type: 'mcq',
        q: { ar: 'نظام التشغيل ROS يُستخدم في:', en: 'The ROS operating system is used in:' },
        opts: [{ ar: 'الروبوتات', en: 'Robots' }, { ar: 'الطابعات', en: 'Printers' }, { ar: 'الهواتف القديمة', en: 'Old phones' }, { ar: 'المتصفحات', en: 'Browsers' }],
        ans: 0,
        exp: { ar: 'ROS اختصار لنظام تشغيل الروبوتات (Robot Operating System).', en: 'ROS stands for Robot Operating System.' },
      },
    ],
    frequentQuestions: [
      {
        type: 'tf',
        frequency: 11,
        source: { ar: 'القليوبية + المنوفية + أسيوط + الدقهلية', en: 'Qalyubia + Menoufia + Assiut + Dakahlia' },
        q: { ar: 'يُعتبر نظام التشغيل Apple iOS نظاماً مفتوح المصدر.', en: 'Apple iOS is considered an open-source operating system.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: iOS نظام مغلق المصدر خاص بشركة Apple.', en: 'False: iOS is closed-source, exclusive to Apple.' },
      },
      {
        type: 'mcq',
        frequency: 10,
        source: { ar: 'القليوبية + الجيزة + الدقهلية + الشرقية', en: 'Qalyubia + Giza + Dakahlia + Sharqia' },
        q: { ar: 'أكثر أنظمة تشغيل الهواتف المحمولة شيوعاً حول العالم هو:', en: 'The most popular mobile operating system worldwide is:' },
        opts: [{ ar: 'Windows', en: 'Windows' }, { ar: 'macOS', en: 'macOS' }, { ar: 'Android', en: 'Android' }, { ar: 'ROS', en: 'ROS' }],
        ans: 2,
        exp: { ar: 'Android هو الأكثر شيوعاً ومفتوح المصدر.', en: 'Android is the most popular and open-source.' },
      },
      {
        type: 'tf',
        frequency: 9,
        source: { ar: 'الإسكندرية + الشرقية + الأقصر + المنيا', en: 'Alexandria + Sharqia + Luxor + Minya' },
        q: { ar: 'نظام التشغيل هو البرنامج الرئيسي الذي يدير كل شيء في الجهاز.', en: 'The OS is the main program that manages everything in the device.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 0,
        exp: { ar: 'صح: يدير البرامج والأجهزة ويجعلها تعمل في تناغم.', en: 'True: It manages hardware and software in harmony.' },
      },
    ],
  },
  {
    id: 5,
    unit: 1,
    unitTitle: { ar: 'الوحدة الأولى: دور تكنولوجيا المعلومات في حياتنا', en: 'Unit 1: The Role of ICT in Our Lives' },
    num: 6,
    title: { ar: 'أنا مصمم مواقع إنترنت', en: 'I Am a Website Designer' },
    heroHost: { ar: 'البطل زين', en: 'Hero Zain' },
    intro: {
      ar: 'حان وقت الإبداع! لنتعلم وسوم لغة HTML وكيف نحفظ أول صفحة ويب لنا ونعرضها في المتصفح!',
      en: 'Time to create! Let us learn HTML tags and how to save and open your very first web page!',
    },
    objectives: [
      { ar: 'يحدّد مكونات لغة ترميز النص التشعبي HTML ومفهوم الوسم (Tag).', en: 'Identify HTML (HyperText Markup Language) and what a Tag is.' },
      { ar: 'يكتب وسوم HTML الأساسية (html, head, title, body, h1–h6, p, strong, i, img).', en: 'Use essential HTML tags (html, head, title, body, h1–h6, p, strong, i, img).' },
      { ar: 'يطبق خطوات إنشاء وحفظ صفحة ويب بامتداد (.html) وتخطيط فكرة موقع.', en: 'Follow steps to save a webpage as .html and plan a website idea.' },
    ],
    summary: {
      ar: 'لغة HTML (HyperText Markup Language) هي لغة ترميز تُستخدم لتنظيم محتوى صفحة الويب، وتتكون من وسوم (Tags) محاطة بعلامتي < > ومعظمها له وسم بداية ووسم نهاية </>. أهم الوسوم الرئيسية: <html> لبداية ونهاية الصفحة، <head> لمعلومات الصفحة غير الظاهرة، <title> لعنوان الصفحة في شريط المتصفح، و<body> للمحتوى المرئي. وأهم وسوم النصوص والتنسيق: <h1> لأكبر عنوان، <h2> عنوان فرعي، <h6> أصغر عنوان، <p> فقرة نصية، <strong> خط غامق، <i> خط مائل، و<img> لإضافة صورة. وبعد كتابة الكود في Notepad نحفظ الملف بامتداد (.html) ونفتحه بأي متصفح.',
      en: 'HTML (HyperText Markup Language) organizes web page content using Tags inside angle brackets < > (most have opening and closing </> tags). Core structure tags: <html>, <head> (page info/title), <title> (browser tab title), and <body> (visible content). Text/media tags: <h1> (largest heading), <h2> (subheading), <h6> (smallest heading), <p> (paragraph), <strong> (bold), <i> (italic), and <img> (image). Save your file with the .html extension and open it in Chrome or Firefox.',
    },
    detailedSections: [
      {
        heading: { ar: 'جدول الوسوم الأساسية للغة HTML', en: 'Essential HTML Tags Reference' },
        layout: 'grid',
        items: [
          { title: { ar: 'الوسم الرئيسي', en: 'Root Tag' }, code: '<html> ... </html>', description: { ar: 'يحدّد بداية ونهاية صفحة HTML.', en: 'Defines the start and end of an HTML page.' } },
          { title: { ar: 'رأس الصفحة', en: 'Head Section' }, code: '<head> ... </head>', description: { ar: 'يحتوي على معلومات مهمة عن الصفحة لا تظهر للمستخدم داخل المحتوى مثل العنوان.', en: 'Contains page metadata such as the title shown in the browser bar.' } },
          { title: { ar: 'عنوان المتصفح', en: 'Page Title' }, code: '<title> ... </title>', description: { ar: 'لوضع عنوان الصفحة الذي يظهر في أعلى شريط المتصفح.', en: 'Sets the page title displayed on the browser tab.' } },
          { title: { ar: 'جسم الصفحة', en: 'Page Body' }, code: '<body> ... </body>', description: { ar: 'المكان الذي نضع فيه كل المحتوى المرئي مثل النصوص والصور.', en: 'Holds all visible page content such as text and images.' } },
          { title: { ar: 'العناوين', en: 'Headings' }, code: '<h1> / <h2> / <h6>', description: { ar: '<h1> أكبر عنوان، <h2> عنوان فرعي، <h6> أصغر عنوان.', en: '<h1> largest, <h2> subheading, <h6> smallest heading.' } },
          { title: { ar: 'فقرة نصية', en: 'Paragraph' }, code: '<p> ... </p>', description: { ar: 'يُستخدم لإنشاء فقرة نصية منظمة.', en: 'Creates a structured text paragraph.' } },
          { title: { ar: 'تنسيق الخط', en: 'Text Formatting' }, code: '<strong> / <i>', description: { ar: '<strong> يجعل الخط غامقاً وعريضاً، و<i> يجعله مائلاً.', en: '<strong> makes text bold; <i> makes text italic.' } },
          { title: { ar: 'إضافة صورة', en: 'Image Tag' }, code: '<img>', description: { ar: 'يُستخدم لإضافة صورة إلى صفحة الويب.', en: 'Inserts an image onto the webpage.' } },
        ],
      },
      {
        heading: { ar: 'خطوات إنشاء صفحتك الأولى', en: 'Steps to Create Your First Webpage' },
        layout: 'steps',
        items: [
          { title: { ar: '1. افتح برنامج الكتابة', en: '1. Open a Text Editor' }, description: { ar: 'مثل برنامج المفكرة (Notepad).', en: 'Such as Notepad.' } },
          { title: { ar: '2. اكتب كود HTML', en: '2. Write the HTML Code' }, description: { ar: 'اكتب <html> و<head> و<body> والعنوان <h1> والفقرة <p>.', en: 'Include <html>, <head>, <body>, <h1>, and <p>.' } },
          { title: { ar: '3. احفظ الملف بامتداد .html', en: '3. Save as .html' }, description: { ar: 'مثال: first_page.html (وليس .txt أو .doc).', en: 'Example: first_page.html (NOT .txt or .doc).' } },
          { title: { ar: '4. افتح في المتصفح', en: '4. Open in a Browser' }, description: { ar: 'اعرض الصفحة باستخدام Chrome أو Firefox.', en: 'View your page in Chrome or Firefox.' } },
        ],
      },
    ],
    terms: [
      { term: { ar: 'HTML', en: 'HTML' }, def: { ar: 'اختصار لـ HyperText Markup Language: لغة ترميز لتنظيم صفحات الويب.', en: 'HyperText Markup Language used to structure web pages.' } },
      { term: { ar: 'الوسم (Tag)', en: 'Tag' }, def: { ar: 'كلمة محاطة بعلامتي <> ومعظم الوسوم لها بداية <> ونهاية </>.', en: 'A keyword wrapped in <>; most have opening <> and closing </> tags.' } },
      { term: { ar: '<h1> ... </h1>', en: '<h1> ... </h1>' }, def: { ar: 'وسم كتابة أكبر عنوان في صفحة الويب.', en: 'Creates the largest main heading.' } },
      { term: { ar: 'امتداد .html', en: '.html Extension' }, def: { ar: 'الامتداد الذي يجب حفظ ملف صفحة الويب به ليفتحه المتصفح.', en: 'File extension required for web browsers to render the page.' } },
    ],
    examples: [
      { text: { ar: 'تخطيط موقع «ساعة المزاج السحرية – Magic Mood Watch» باستخدام <h1> و<p> و<img> و<h2>.', en: 'Planning the "Magic Mood Watch" site using <h1>, <p>, <img>, and <h2>.' }, enriched: false },
      { text: { ar: 'حفظ كود الصفحة باسم first_page.html وفتحه عبر Google Chrome.', en: 'Saving webpage code as first_page.html and opening it in Google Chrome.' }, enriched: false },
      { text: { ar: 'تصميم صفحة تعريفية عن مشروعك المدرسي باستخدام محرر النصوص.', en: 'Designing a simple school project page in a text editor.' }, enriched: true },
    ],
    mindMap: {
      center: { ar: 'تصميم الويب بـ HTML', en: 'Web Design (HTML)' },
      branches: [
        { title: { ar: 'الهيكل الرئيسي', en: 'Structure Tags' }, color: '#c2207f', children: [
          { label: { ar: '<html> و <body>', en: '<html> & <body>' }, info: { ar: '<html> يحدد الصفحة و<body> يحوي المحتوى المرئي.', en: '<html> wraps the page; <body> holds visible content.' } },
          { label: { ar: '<head> و <title>', en: '<head> & <title>' }, info: { ar: 'معلومات الصفحة وعنوان شريط المتصفح.', en: 'Page metadata and browser tab title.' } },
        ]},
        { title: { ar: 'النصوص والصور', en: 'Text & Media' }, color: '#0096cc', children: [
          { label: { ar: '<h1> إلى <h6> و <p>', en: '<h1>–<h6> & <p>' }, info: { ar: 'العناوين من الأكبر للأصغر والفقرة النصية.', en: 'Headings largest to smallest and paragraphs.' } },
          { label: { ar: '<strong> / <i> / <img>', en: '<strong> / <i> / <img>' }, info: { ar: 'غامق، مائل، وإضافة صورة.', en: 'Bold, italic, and image insertion.' } },
        ]},
        { title: { ar: 'الحفظ والتشغيل', en: 'Save & View' }, color: '#7c52aa', children: [
          { label: { ar: 'امتداد .html', en: '.html Extension' }, info: { ar: 'لا يُحفظ بامتداد .txt أو .doc.', en: 'Never save as .txt or .doc.' } },
          { label: { ar: 'متصفح Chrome/Firefox', en: 'Chrome / Firefox' }, info: { ar: 'يعرضان الكود كصفحة ويب منسقة.', en: 'Render the code as a styled webpage.' } },
        ]},
      ],
    },
    modelType: 'html',
    activityType: 'htmlSandbox',
    quiz: [
      {
        type: 'mcq',
        q: { ar: 'ما الامتداد الصحيح الذي يجب استخدامه عند حفظ ملف HTML؟', en: 'What is the correct file extension when saving an HTML file?' },
        opts: [{ ar: '.html', en: '.html' }, { ar: '.txt', en: '.txt' }, { ar: '.doc', en: '.doc' }, { ar: '.pdf', en: '.pdf' }],
        ans: 0,
        exp: { ar: 'يُحفظ ملف صفحة الويب بامتداد (.html) ليقرأه المتصفح.', en: 'Webpage files must be saved with .html for browsers to open them.' },
      },
      {
        type: 'mcq',
        q: { ar: 'يُستخدم الوسم ........ لإضافة صورة إلى صفحة الويب.', en: 'Which tag is used to insert an image on a webpage?' },
        opts: [{ ar: '<p>', en: '<p>' }, { ar: '<img>', en: '<img>' }, { ar: '<strong>', en: '<strong>' }, { ar: '<i>', en: '<i>' }],
        ans: 1,
        exp: { ar: '<img> اختصار لكلمة Image ويُستخدم لإدراج الصور.', en: '<img> inserts images into a webpage.' },
      },
      {
        type: 'tf',
        q: { ar: 'الوسم <h1> يظهر أصغر عنوان في صفحة الويب.', en: 'The <h1> tag displays the smallest heading on a webpage.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: <h1> أكبر عنوان، أما <h6> فهو أصغر عنوان.', en: 'False: <h1> is the largest heading; <h6> is the smallest.' },
      },
    ],
    frequentQuestions: [
      {
        type: 'mcq',
        frequency: 12,
        source: { ar: 'القليوبية + الإسماعيلية + أسيوط + قنا + التقييمات', en: 'Qalyubia + Ismailia + Assiut + Qena' },
        q: { ar: 'يُستخدم الوسم ........ لكتابة أكبر عنوان في صفحة الويب.', en: 'Which tag creates the largest heading on a webpage?' },
        opts: [{ ar: '<h1>', en: '<h1>' }, { ar: '<h6>', en: '<h6>' }, { ar: '<p>', en: '<p>' }, { ar: '<i>', en: '<i>' }],
        ans: 0,
        exp: { ar: '<h1> هو أكبر عنوان، يليه <h2> ثم حتى <h6>.', en: '<h1> is the largest heading down to <h6>.' },
      },
      {
        type: 'mcq',
        frequency: 11,
        source: { ar: 'القاهرة + الإسماعيلية + كفر الشيخ + التقييمات', en: 'Cairo + Ismailia + Kafr El Sheikh' },
        q: { ar: 'أي وسم يُستخدم لإنشاء فقرة نصية في صفحة HTML؟', en: 'Which tag creates a text paragraph in HTML?' },
        opts: [{ ar: '<p>', en: '<p>' }, { ar: '<html>', en: '<html>' }, { ar: '<body>', en: '<body>' }, { ar: '<strong>', en: '<strong>' }],
        ans: 0,
        exp: { ar: '<p> اختصار Paragraph لإضافة فقرة نصية.', en: '<p> creates a text paragraph.' },
      },
      {
        type: 'tf',
        frequency: 9,
        source: { ar: 'الإسماعيلية + الجيزة + الدقهلية + سلاح التلميذ', en: 'Ismailia + Giza + Dakahlia' },
        q: { ar: 'يجب أن يتم حفظ ملف HTML بامتداد (.txt).', en: 'An HTML file must be saved with the (.txt) extension.' },
        opts: [{ ar: 'صح', en: 'True' }, { ar: 'خطأ', en: 'False' }],
        ans: 1,
        exp: { ar: 'خطأ: يجب حفظه بامتداد (.html).', en: 'False: It must be saved with (.html).' },
      },
      {
        type: 'mcq',
        frequency: 7,
        source: { ar: 'الشرقية + دمياط + الكتاب المدرسي', en: 'Sharqia + Damietta + Textbook' },
        q: { ar: 'لجعل الخط غامقاً وعريضاً في صفحة الويب نستخدم الوسم:', en: 'To make text bold on a webpage, use the tag:' },
        opts: [{ ar: '<i>', en: '<i>' }, { ar: '<strong>', en: '<strong>' }, { ar: '<img>', en: '<img>' }, { ar: '<head>', en: '<head>' }],
        ans: 1,
        exp: { ar: '<strong> يجعل النص غامقاً، و<i> يجعله مائلاً.', en: '<strong> makes text bold, while <i> makes it italic.' },
      },
    ],
  },
];
