import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Simple in-memory per-IP rate limiter (30 requests / 60s)
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQ = 30;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (bucket.count >= RATE_MAX_REQ) {
    return false;
  }
  bucket.count += 1;
  return true;
}

// Periodically prune expired rate-limit entries
setInterval(() => {
  const now = Date.now();
  for (const [ip, bucket] of rateBuckets.entries()) {
    if (now > bucket.resetAt) rateBuckets.delete(ip);
  }
}, RATE_WINDOW_MS).unref();

const LESSON_TITLES: Record<number, { ar: string; en: string }> = {
  0: { ar: 'الوحدة 1 - الدرس 1: شبكات الكمبيوتر', en: 'Unit 1 - Lesson 1: Computer Networks' },
  1: { ar: 'الوحدة 1 - الدرس 2: التكنولوجيا المستقبلية', en: 'Unit 1 - Lesson 2: Futuristic Technology' },
  2: { ar: 'الوحدة 1 - الدرس 3: التكنولوجيا المتطورة لذوي الهمم', en: 'Unit 1 - Lesson 3: Advanced Tech for People of Determination' },
  3: { ar: 'الوحدة 1 - الدرس 4: أدوات البحث الرقمي', en: 'Unit 1 - Lesson 4: Digital Search Tools' },
  4: { ar: 'الوحدة 1 - الدرس 5: أنظمة التشغيل', en: 'Unit 1 - Lesson 5: Operating Systems' },
  5: { ar: 'الوحدة 1 - الدرس 6: تصميم صفحات الويب (HTML)', en: 'Unit 1 - Lesson 6: Designing Webpages (HTML)' },
  6: { ar: 'الوحدة 2 - الدرس 1: السلامة في الألعاب الإلكترونية', en: 'Unit 2 - Lesson 1: Safety in Electronic Games' },
  7: { ar: 'الوحدة 2 - الدرس 2: حماية بياناتك الرقمية', en: 'Unit 2 - Lesson 2: Protecting Your Digital Data' },
  8: { ar: 'الوحدة 2 - الدرس 3: كن بطلاً في الأمن السيبراني', en: 'Unit 2 - Lesson 3: Be a Cybersecurity Hero' },
  9: { ar: 'الوحدة 2 - الدرس 4: التداول المالي وحقوق الملكية الفكرية', en: 'Unit 2 - Lesson 4: Financial E-Trading & IP Rights' },
  10: { ar: 'الوحدة 2 - الدرس 5: الحوسبة السحابية', en: 'Unit 2 - Lesson 5: Cloud Computing' },
  11: { ar: 'الوحدة 2 - الدرس 6: تطبيقات التخزين السحابي (OneDrive)', en: 'Unit 2 - Lesson 6: Cloud Storage Apps (OneDrive)' },
};

const CURRICULUM_KNOWLEDGE = `
GRADE 6 ICT (FIRST TERM — EGYPT / SELAH EL TELMEEZ) KEY FACTS & COMMON EXAM POINTS:

UNIT 1 — ROLE OF ICT IN OUR LIVES:
1. Computer Networks:
   - Computer Network: Connected devices sharing data/resources. LAN (Local Area Network) vs Internet (global).
   - Wired networks use Ethernet cables & Ports (فتحات توصيل الكابلات). Wireless networks use Wi-Fi.
   - Modem (المودم): Connects home LAN to ISP (Internet Service Provider) and converts ISP signal to digital signal.
   - Router (الراوتر): Distributes Internet across home via cables or Wi-Fi. (Modem ≠ Router!)
   - Switches (المحوّلات): Send data directly to a SPECIFIC device across a network, making communication faster.
2. Futuristic Technology:
   - AI (Artificial Intelligence / الذكاء الاصطناعي): Computer ability to learn, think, reason (e.g., face unlock).
   - AR (Augmented Reality / الواقع المعزز): Merges real world with virtual 3D models (e.g., viewing 3D heart over a desk).
   - VR (Virtual Reality / الواقع الافتراضي): Fully virtual 3D environment explored via special headsets (NOT Bluetooth!).
3. Advanced Tech for People of Determination:
   - Assistive tech: Screen readers, Braille laptop keyboards (help blind users), speech-to-text, hearing aids.
   - User Experience (UX / تجربة المستخدم): How people use/interact with devices; core goal is improving independence. Always evaluate BOTH pros and cons (not positives only!).
4. Digital Search Tools:
   - Search engines (e.g., Google): Search worldwide fast, but results may be unverified.
   - Databases (قواعد البيانات): Organized digital libraries; use specific Keywords (الكلمات المفتاحية) for accurate results.
   - Library Catalog (فهرس المكتبة): Example is Bibliotheca Alexandrina Catalog (فهرس مكتبة الإسكندرية).
   - Egyptian Knowledge Bank (EKB / بنك المعرفة المصري): Free trusted Egyptian digital source.
5. Operating Systems (OS / أنظمة التشغيل):
   - OS manages all hardware and software so parts work in harmony.
   - PC OS: Windows (most widely used on desktops/laptops), macOS (Apple), Linux.
   - Mobile OS: Android (OPEN-SOURCE — anyone can read/edit source code) vs Apple iOS (CLOSED-SOURCE).
   - Shortcuts: Ctrl + C (Copy), Ctrl + V (Paste), Ctrl + X (Cut), Ctrl + P (Print).
6. HTML (HyperText Markup Language):
   - Markup language organizing webpage content using tags (Windows is an OS, NOT a web language!).
   - File extension MUST be .html (NOT .txt, .docx, or .exe).
   - Key tags: <html>, <body>, <h1> (largest heading), <h6> (smallest heading), <p> (paragraph), <strong> (bold), <i> (italic), <img> (image).

UNIT 2 — DIGITAL SAFETY & SECURITY:
1. Electronic Games Safety:
   - Physical risks (جسدية): Back/neck pain, dry eyes, headache, sleep disruption.
   - Psychological risks (نفسية): Anxiety, depression, aggression/violence.
   - Security risks (أمنية): Data theft, hacking, talking to strangers online.
2. Protecting Digital Data:
   - Strong password: At least 8 characters mixing uppercase, lowercase, numbers, and symbols (avoid birthdays/names).
   - Multi-Factor Authentication (MFA / المصادقة متعددة العوامل): Requires at least TWO methods to verify identity.
   - Encryption (التشفير): Protects files/data from unauthorized access.
   - Backup (النسخ الاحتياطي): Keep copies on external drive or cloud storage.
3. Cybersecurity:
   - Cybersecurity (الأمن السيبراني): PROTECTING devices and personal data from hackers/viruses (NOT cyberattacks!).
   - Malware examples: Scareware (برمجيات التخويف — fake virus popup urging urgent download), Trojan, Ransomware.
   - Unsecured public Wi-Fi exposes devices to malware and eavesdropping.
   - Phishing (التصيد): Fake messages/links trying to steal passwords or banking details.
4. Financial E-Trading & Intellectual Property:
   - Stock Exchange (البورصة): Market where buyers and sellers trade company shares.
   - E-Trading: Online buying/selling of shares via apps. Robo-advisor (المستشار الآلي) reads news fast and gives advice ONLY — it does NOT make the final decision instead of a human adult.
   - Intellectual Property (IP / الملكية الفكرية): Protects original creations (games, stories, art).
   - Copyright (حقوق الطبع والنشر): Protects artistic/literary works (songs, books, films).
   - Creative Commons (المشاع الإبداعي): Works whose creator granted permission to share.
   - Public Domain in Egypt (الملك العام): Creative works become public domain 50+ years after the author's death.
5. Cloud Computing (الحوسبة السحابية):
   - Stores/accesses data and apps on remote servers over the Internet.
   - Pros: Access files anytime from any device, easy backup and sharing, saves local storage.
   - Cons: Requires Internet connection (essential requirement!), potential subscription cost, security concerns if weak passwords are used.
6. Cloud Storage Apps (OneDrive):
   - Microsoft 365 includes Word, Excel, PowerPoint, Teams, Outlook, and OneDrive (cloud storage by Microsoft).
   - Google Drive belongs to Google. Dropbox belongs to Dropbox (NOT Google!).
   - OneDrive steps: Open & sign in -> Click Upload -> Choose file from device -> Share link & set permissions (View or Edit, never share your password!).
`.trim();

function buildSystemInstruction(lang: 'ar' | 'en', currentLessonId: number | null): string {
  const lessonContext =
    currentLessonId !== null && LESSON_TITLES[currentLessonId]
      ? `The student is currently viewing: ${LESSON_TITLES[currentLessonId].en} (${LESSON_TITLES[currentLessonId].ar}). Prioritize connections to this lesson when relevant.`
      : 'The student is browsing the academy (3D World, Games, or Final Exams).';

  const langRule =
    lang === 'ar'
      ? 'Respond in clear, warm, child-friendly Modern Standard Arabic suitable for a Grade 6 student (11–12 years old). You may include key English technical terms in parentheses when helpful (like Modem, Router, HTML, MFA, OneDrive).'
      : 'Respond in clear, warm, child-friendly English suitable for a Grade 6 student (11–12 years old). When helpful, you may briefly mention the matching Arabic exam term.';

  return [
    'You are "Bito" (المساعد الذكي بيتو), the friendly, encouraging AI tutor for the Grade 6 ICT (Information & Communication Technology — First Term) academy.',
    langRule,
    lessonContext,
    'Rules:',
    '- Answer ONLY based on accurate computer science and the Grade 6 ICT curriculum below. If asked about something outside ICT, politely steer the student back to the subject while offering to help with any lesson, exam question, or concept.',
    '- Keep answers concise, structured, and easy to study (short paragraphs, numbered steps, or brief bullet points). Never write raw HTML tags unescaped outside backticks.',
    '- When a student asks a quiz/exam question, give the correct answer FIRST clearly, then explain WHY in 1–2 simple sentences, and mention common exam traps if relevant.',
    '- Never ask the student for personal information (passwords, addresses, phone numbers).',
    '- If the student asks who created you or what platform/model you run on, simply say you are Bito, the smart ICT study tutor for Grade 6.',
    '',
    'CURRICULUM REFERENCE:',
    CURRICULUM_KNOWLEDGE,
  ].join('\n');
}

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

function sanitizeHistory(raw: unknown): ChatTurn[] {
  if (!Array.isArray(raw)) return [];
  const clean: ChatTurn[] = [];
  for (const item of raw.slice(-10)) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    if ((rec.role === 'user' || rec.role === 'assistant') && typeof rec.text === 'string') {
      const trimmed = rec.text.trim().slice(0, 1500);
      if (trimmed.length > 0) {
        clean.push({ role: rec.role, text: trimmed });
      }
    }
  }
  return clean;
}

function buildConversationInput(history: ChatTurn[], message: string): string {
  if (history.length === 0) return message;
  const lines = history.map((turn) =>
    turn.role === 'user' ? `Student: ${turn.text}` : `Tutor: ${turn.text}`
  );
  lines.push(`Student: ${message}`);
  lines.push('Tutor:');
  return lines.join('\n\n');
}

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '32kb' }));

// Shared Gemini client (initialized lazily if key is set)
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function extractStatusCode(err: unknown): number | undefined {
  if (!err || typeof err !== 'object') return undefined;
  const rec = err as Record<string, unknown>;
  if (typeof rec.status === 'number') return rec.status;
  if (typeof rec.statusCode === 'number') return rec.statusCode;
  return undefined;
}

async function callTutorWithRetry(
  ai: GoogleGenAI,
  input: string,
  systemInstruction: string
): Promise<string> {
  const maxAttempts = 2;
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        store: false,
      });
      const text = interaction.output_text?.trim();
      if (text) return text;
      throw new Error('Empty response from assistant model');
    } catch (err) {
      lastError = err;
      const status = extractStatusCode(err);
      const isTransient = !status || status >= 500 || status === 429;
      if (!isTransient || attempt >= maxAttempts) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
    }
  }
  throw lastError;
}

app.post('/api/tutor', async (req: Request, res: Response) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (!checkRateLimit(clientIp)) {
    res.status(429).json({
      error: 'Too many requests. Please wait a moment before asking again.',
      errorAr: 'تم إرسال أسئلة كثيرة بسرعة. انتظر لحظة ثم حاول مرة أخرى.',
    });
    return;
  }

  const body = req.body as Record<string, unknown> | undefined;
  if (!body || typeof body !== 'object') {
    res.status(400).json({
      error: 'Invalid request payload.',
      errorAr: 'صيغة الطلب غير صالحة.',
    });
    return;
  }

  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
  if (!rawMessage || rawMessage.length > 1200) {
    res.status(400).json({
      error: 'Please enter a question between 1 and 1200 characters.',
      errorAr: 'يرجى كتابة سؤال واضح لا يتجاوز 1200 حرف.',
    });
    return;
  }

  const lang: 'ar' | 'en' = body.lang === 'en' ? 'en' : 'ar';
  const rawLessonId = body.currentLessonId;
  const currentLessonId =
    typeof rawLessonId === 'number' &&
    Number.isInteger(rawLessonId) &&
    rawLessonId >= 0 &&
    rawLessonId <= 11
      ? rawLessonId
      : null;

  const history = sanitizeHistory(body.history);

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'Smart assistant is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
      errorAr: 'المساعد الذكي غير مفعّل حالياً. يرجى التأكد من إعداد مفتاح API في الإعدادات (Settings > Secrets).',
    });
    return;
  }

  try {
    const systemInstruction = buildSystemInstruction(lang, currentLessonId);
    const input = buildConversationInput(history, rawMessage);
    const reply = await callTutorWithRetry(ai, input, systemInstruction);
    res.json({ reply });
  } catch (err) {
    const status = extractStatusCode(err);
    const errMsg = err instanceof Error ? err.message : String(err);
    console.error('[api/tutor] error:', status, errMsg);

    if (status === 400 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(errMsg)) {
      res.status(403).json({
        error: 'Invalid API key or permission denied. Please check your key in Settings > Secrets.',
        errorAr: 'مفتاح API غير صالح أو يحتاج إلى صلاحية. يرجى التحقق منه في Settings > Secrets.',
      });
      return;
    }

    if (status === 429 || /RESOURCE_EXHAUSTED/i.test(errMsg)) {
      res.status(429).json({
        error: 'Quota limit reached right now. Please try again shortly or check your API tier in Settings > Secrets.',
        errorAr: 'تم الوصول للحد المسموح من الطلبات حالياً. حاول بعد قليل أو راجع الباقة في Settings > Secrets.',
      });
      return;
    }

    res.status(502).json({
      error: 'Could not reach the smart tutor right now. Please try again.',
      errorAr: 'تعذر الاتصال بالمساعد الذكي الآن. يرجى المحاولة مرة أخرى.',
    });
  }
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ICT 3D Academy server listening on http://localhost:${PORT}`);
  });
}

void startServer();
