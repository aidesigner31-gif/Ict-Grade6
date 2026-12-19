import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bot,
  Check,
  Copy,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { Language, Lesson } from '../types/academy';
import { UI_COPY, t } from '../data/translations';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isError?: boolean;
}

interface SmartTutorWidgetProps {
  lang: Language;
  currentLesson: Lesson | null;
  onSfx: (type: 'ok' | 'bad' | 'win' | 'click') => void;
}

/**
 * Safely renders lightweight inline markdown (**bold** and `code`) as React nodes.
 * Never uses dangerouslySetInnerHTML or raw HTML injection.
 */
function renderInlineSafe(line: string, keyPrefix: string) {
  const tokens = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${i}`} className="font-black text-[#2e1a28]">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length > 2) {
      return (
        <code
          key={`${keyPrefix}-c-${i}`}
          dir="ltr"
          className="px-1.5 py-0.5 rounded bg-[#2e1a28]/10 font-mono text-[11px] font-bold text-[#c2207f]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    return <span key={`${keyPrefix}-t-${i}`}>{tok}</span>;
  });
}

function SafeMessageBody({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 leading-relaxed">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;
        const bulletMatch = line.match(/^[-•*]\s+(.*)$/);
        if (bulletMatch) {
          return (
            <div key={idx} className="flex items-start gap-2">
              <span className="text-[#c2207f] font-black shrink-0">•</span>
              <span>{renderInlineSafe(bulletMatch[1], `l${idx}`)}</span>
            </div>
          );
        }
        const numMatch = line.match(/^(\d+)[.)]\s+(.*)$/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-2">
              <span className="text-[#7c52aa] font-black shrink-0 tabular-nums">{numMatch[1]}.</span>
              <span>{renderInlineSafe(numMatch[2], `n${idx}`)}</span>
            </div>
          );
        }
        return <p key={idx}>{renderInlineSafe(line, `p${idx}`)}</p>;
      })}
    </div>
  );
}

const LESSON_QUICK_PROMPTS: Record<number, { ar: string[]; en: string[] }> = {
  0: {
    ar: ['ما الفرق بين المودم والراوتر والمحوّل؟', 'اختبرني في سؤال متكرر عن الشبكات'],
    en: ['Modem vs Router vs Switch?', 'Quiz me on a repeated Networks question'],
  },
  1: {
    ar: ['ما الفرق بين الواقع المعزز AR والافتراضي VR؟', 'أعطني مثالاً للذكاء الاصطناعي من المنهج'],
    en: ['What is the difference between AR and VR?', 'Give me an AI example from the book'],
  },
  2: {
    ar: ['كيف تساعد لوحة برايل المكفوفين؟', 'ما هدف تجربة المستخدم UX؟'],
    en: ['How does Braille help blind users?', 'What is the main goal of UX?'],
  },
  3: {
    ar: ['ما الفرق بين محرك البحث وقاعدة البيانات؟', 'لماذا نستخدم الكلمات المفتاحية؟'],
    en: ['Search engine vs database?', 'Why should we use keywords?'],
  },
  4: {
    ar: ['ما الفرق بين Android وiOS من حيث المصدر؟', 'اذكر أهم اختصارات لوحة المفاتيح'],
    en: ['Android vs iOS open-source?', 'List key keyboard shortcuts'],
  },
  5: {
    ar: ['ما الفرق بين <h1> و<p> و<strong>؟', 'ما الامتداد الصحيح لحفظ صفحة الويب؟'],
    en: ['Difference between <h1>, <p>, <strong>?', 'Correct extension for saving webpages?'],
  },
  6: {
    ar: ['قارن بين المخاطر الجسدية والنفسية والأمنية', 'كيف ألعب بأمان عبر الإنترنت؟'],
    en: ['Physical vs psychological vs security risks?', 'How to stay safe while gaming?'],
  },
  7: {
    ar: ['ما شروط كلمة المرور القوية؟', 'ما معنى المصادقة متعددة العوامل MFA؟'],
    en: ['What makes a strong password?', 'What is Multi-Factor Authentication (MFA)?'],
  },
  8: {
    ar: ['ما المقصود بالأمن السيبراني؟', 'ما خطورة برمجيات التخويف Scareware؟'],
    en: ['What is Cybersecurity?', 'What is Scareware malware?'],
  },
  9: {
    ar: ['هل يقرر المستشار الآلي بدلاً منك؟', 'متى يصبح العمل ملكاً عاماً في مصر؟'],
    en: ['Does a robo-advisor decide for you?', 'When does a work enter public domain in Egypt?'],
  },
  10: {
    ar: ['اذكر مميزات وعيوب الحوسبة السحابية', 'ما الشرط الأساسي للوصول لملفات السحابة؟'],
    en: ['Pros and cons of cloud computing?', 'What is required to access cloud files?'],
  },
  11: {
    ar: ['رتّب خطوات رفع الملف على OneDrive', 'من يملك Dropbox وGoogle Drive وOneDrive؟'],
    en: ['Steps to upload a file on OneDrive?', 'Who owns Dropbox, Google Drive, OneDrive?'],
  },
};

export function SmartTutorWidget({ lang, currentLesson, onSfx }: SmartTutorWidgetProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const quickPrompts = useMemo(() => {
    if (currentLesson && LESSON_QUICK_PROMPTS[currentLesson.id]) {
      return LESSON_QUICK_PROMPTS[currentLesson.id][lang];
    }
    return lang === 'ar'
      ? [
          'ما الفرق بين المودم والراوتر؟',
          'لخّص لي أهم أسئلة الوحدة الثانية',
          'اشرح وسوم HTML باختصار',
        ]
      : [
          'Modem vs Router difference?',
          'Summarize key Unit 2 exam questions',
          'Explain HTML tags briefly',
        ];
  }, [currentLesson, lang]);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(timer);
    }
  }, [open, messages, loading]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const sendMessage = async (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || loading) return;

    onSfx('click');
    setInput('');
    setLastFailedPrompt(null);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyPayload = messages
      .filter((m) => !m.isError)
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
          lang,
          currentLessonId: currentLesson?.id ?? null,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
        errorAr?: string;
      };

      if (!response.ok || !data.reply) {
        const errText =
          lang === 'ar'
            ? data.errorAr || t(UI_COPY.tutor.errorFallback, lang)
            : data.error || t(UI_COPY.tutor.errorFallback, lang);
        setLastFailedPrompt(trimmed);
        setMessages((prev) => [
          ...prev,
          { id: `e-${Date.now()}`, role: 'assistant', text: errText, isError: true },
        ]);
        onSfx('bad');
        return;
      }

      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: data.reply! },
      ]);
      onSfx('ok');
    } catch {
      setLastFailedPrompt(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          text: t(UI_COPY.tutor.errorFallback, lang),
          isError: true,
        },
      ]);
      onSfx('bad');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      onSfx('click');
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleClear = () => {
    setMessages([]);
    setLastFailedPrompt(null);
    onSfx('click');
  };

  return (
    <>
      {/* Floating launcher button */}
      {!open && (
        <button
          type="button"
          onClick={() => {
            onSfx('click');
            setOpen(true);
          }}
          aria-label={t(UI_COPY.tutor.openLabel, lang)}
          className="fixed bottom-5 end-5 z-50 h-14 px-5 rounded-2xl bg-[#c2207f] text-white border-2 border-[#2e1a28]/20 shadow-[0_6px_0_rgba(46,26,40,0.24)] hover:-translate-y-0.5 active:translate-y-0.5 transition-transform flex items-center gap-2.5 cursor-pointer"
        >
          <span className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5" />
          </span>
          <span className="font-black text-sm whitespace-nowrap">
            {t(UI_COPY.tutor.fabLabel, lang)}
          </span>
        </button>
      )}

      {/* Docked chat drawer */}
      {open && (
        <aside
          aria-label={t(UI_COPY.tutor.title, lang)}
          className="fixed bottom-4 end-4 z-50 w-[calc(100vw-2rem)] sm:w-[410px] h-[min(590px,calc(100vh-5.5rem))] rounded-3xl bg-[#fef7ff] border-3 border-[#2e1a28]/20 shadow-[0_12px_32px_rgba(46,26,40,0.28)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#c2207f] via-[#7c52aa] to-[#0096cc] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                <Bot className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="font-black text-sm leading-tight truncate flex items-center gap-1.5">
                  <span>{t(UI_COPY.tutor.title, lang)}</span>
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                </div>
                <div className="text-[11px] font-bold text-white/90 truncate">
                  {currentLesson
                    ? `${t(UI_COPY.tutor.contextLesson, lang)} ${currentLesson.num}: ${t(currentLesson.title, lang)}`
                    : t(UI_COPY.tutor.subtitle, lang)}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  title={t(UI_COPY.tutor.clearChat, lang)}
                  aria-label={t(UI_COPY.tutor.clearChat, lang)}
                  className="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onSfx('click');
                  setOpen(false);
                }}
                aria-label={t(UI_COPY.tutor.closeLabel, lang)}
                className="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#fef7ff]">
            {messages.length === 0 && (
              <div className="space-y-4">
                <div className="bg-white border-2 border-[#7c52aa]/20 rounded-2xl p-3.5 text-xs sm:text-sm font-semibold text-[#3f2c3a] leading-relaxed">
                  {t(UI_COPY.tutor.welcome, lang)}
                </div>
                <div className="space-y-2">
                  <div className="text-[11px] font-extrabold text-[#7c52aa]">
                    {t(UI_COPY.tutor.quickTitle, lang)}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {quickPrompts.map((prompt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="text-start px-3 py-2 rounded-xl bg-[#f8eef8] hover:bg-[#f0dcef] border border-[#c2207f]/25 text-xs font-extrabold text-[#2e1a28] transition-colors cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold border-2 ${
                      isUser
                        ? 'bg-[#c2207f] text-white border-[#a01967]'
                        : msg.isError
                          ? 'bg-[#fdebf0] text-[#9b1b47] border-[#d92662]/40'
                          : 'bg-white text-[#2e1a28] border-[#0096cc]/25'
                    }`}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                    ) : (
                      <SafeMessageBody text={msg.text} />
                    )}

                    {!isUser && !msg.isError && (
                      <div className="mt-2 pt-1.5 border-t border-[#2e1a28]/10 flex justify-end">
                        <button
                          type="button"
                          onClick={() => void handleCopy(msg.id, msg.text)}
                          className="text-[11px] font-bold text-[#7c52aa] hover:text-[#c2207f] flex items-center gap-1 cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3" />
                              {t(UI_COPY.tutor.copied, lang)}
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              {t(UI_COPY.tutor.copy, lang)}
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {msg.isError && lastFailedPrompt && (
                      <div className="mt-2 pt-1.5 border-t border-[#d92662]/20">
                        <button
                          type="button"
                          onClick={() => void sendMessage(lastFailedPrompt)}
                          className="text-[11px] font-extrabold text-[#b41b4e] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          {t(UI_COPY.tutor.retry, lang)}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border-2 border-[#0096cc]/25 rounded-2xl px-3.5 py-2.5 text-xs font-extrabold text-[#0073a1] flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t(UI_COPY.tutor.thinking, lang)}</span>
                </div>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Input composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
            className="p-3 bg-white border-t-2 border-[#2e1a28]/10 flex items-end gap-2 shrink-0"
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void sendMessage();
                }
              }}
              rows={1}
              maxLength={1200}
              placeholder={t(UI_COPY.tutor.placeholder, lang)}
              className="flex-1 min-h-[42px] max-h-28 px-3 py-2.5 rounded-xl bg-[#fef7ff] border-2 border-[#7c52aa]/30 text-xs sm:text-sm font-semibold text-[#2e1a28] focus:outline-none focus:border-[#c2207f] resize-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label={t(UI_COPY.tutor.send, lang)}
              className="w-11 h-11 rounded-xl bg-[#c2207f] text-white flex items-center justify-center shrink-0 shadow-[0_3px_0_rgba(46,26,40,0.18)] disabled:opacity-45 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
