import { AppState, LessonProgress } from '../types/academy';

const STORAGE_KEY = 'ict_3d_academy_state_v2';

export const DEFAULT_APP_STATE: AppState = {
  lang: 'ar',
  stars: 0,
  xp: 0,
  soundEnabled: true,
  currentView: 'world',
  currentLessonId: 0,
  lessonProgress: {},
  examScores: {},
  treasureSolved: [],
};

export function createEmptyLessonProgress(): LessonProgress {
  return {
    read: false,
    mindmap: false,
    activity: false,
    quiz: false,
    frequent: false,
  };
}

export function getLessonCompletionPct(progress?: LessonProgress): number {
  if (!progress) return 0;
  let score = 0;
  if (progress.read) score += 20;
  if (progress.mindmap) score += 20;
  if (progress.activity) score += 20;
  if (progress.quiz) score += 20;
  if (progress.frequent) score += 20;
  return score;
}

export function loadAppState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_APP_STATE };
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...DEFAULT_APP_STATE,
      ...parsed,
      lessonProgress: parsed.lessonProgress ?? {},
      examScores: parsed.examScores ?? {},
      treasureSolved: Array.isArray(parsed.treasureSolved) ? parsed.treasureSolved : [],
    };
  } catch {
    return { ...DEFAULT_APP_STATE };
  }
}

export function saveAppState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota/storage errors
  }
}
