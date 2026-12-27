// الشرح الصوتي: ملف mp3 لكل درس ولكل لغة، جوّه الموقع نفسه (public/audio) — من غير أي خدمة خارجية.
// العربي: audio/lesson-XX.mp3 — الإنجليزي: audio/lesson-XX-en.mp3
// كل درس بيتضاف هنا لما يكون ملفه جاهز؛ الدروس اللي ملهاش ملف مش بيظهر لها زرار.
export const LESSON_AUDIO_AR: Record<number, string> = {
  0: 'audio/lesson-01.mp3',
  1: 'audio/lesson-02.mp3',
  2: 'audio/lesson-03.mp3',
  3: 'audio/lesson-04.mp3',
  4: 'audio/lesson-05.mp3',
  5: 'audio/lesson-06.mp3',
  6: 'audio/lesson-07.mp3',
  7: 'audio/lesson-08.mp3',
  8: 'audio/lesson-09.mp3',
  9: 'audio/lesson-10.mp3',
  10: 'audio/lesson-11.mp3',
  11: 'audio/lesson-12.mp3',
};

export const LESSON_AUDIO_EN: Record<number, string> = {
  0: 'audio/lesson-01-en.mp3',
  1: 'audio/lesson-02-en.mp3',
  2: 'audio/lesson-03-en.mp3',
  3: 'audio/lesson-04-en.mp3',
  4: 'audio/lesson-05-en.mp3',
  5: 'audio/lesson-06-en.mp3',
  6: 'audio/lesson-07-en.mp3',
  7: 'audio/lesson-08-en.mp3',
  8: 'audio/lesson-09-en.mp3',
  9: 'audio/lesson-10-en.mp3',
  10: 'audio/lesson-11-en.mp3',
  11: 'audio/lesson-12-en.mp3',
};

// بيختار ملف الصوت حسب لغة الواجهة، وبيرجّع undefined لو الدرس ملوش ملف في اللغة دي.
export const lessonAudioSrc = (lang: string, lessonId: number): string | undefined =>
  (lang === 'en' ? LESSON_AUDIO_EN : LESSON_AUDIO_AR)[lessonId];
