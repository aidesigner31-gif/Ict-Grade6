export type Language = 'ar' | 'en';

export interface BiText {
  ar: string;
  en: string;
}

export interface KeyElementItem {
  title: BiText;
  description: BiText;
  points?: BiText[];
  tag?: BiText;
  code?: string;
}

export interface DetailedSection {
  heading: BiText;
  lead?: BiText;
  items: KeyElementItem[];
  layout?: 'grid' | 'steps' | 'compare' | 'list';
}

export interface TermDef {
  term: BiText;
  def: BiText;
}

export interface LessonExample {
  text: BiText;
  enriched: boolean;
}

export interface MindMapChild {
  label: BiText;
  info: BiText;
}

export interface MindMapBranch {
  title: BiText;
  color: string;
  children: MindMapChild[];
}

export interface MindMapData {
  center: BiText;
  branches: MindMapBranch[];
}

export interface QuizQuestion {
  type?: 'mcq' | 'tf';
  q: BiText;
  opts: BiText[];
  ans: number;
  exp: BiText;
}

export interface FrequentQuestion {
  type: 'mcq' | 'tf';
  q: BiText;
  opts: BiText[];
  ans: number;
  exp: BiText;
  frequency: number;
  source: BiText;
}

export type LessonModelType =
  | 'network'
  | 'vr'
  | 'assistive'
  | 'search'
  | 'os'
  | 'html'
  | 'gaming'
  | 'security'
  | 'shield'
  | 'stocks'
  | 'cloud'
  | 'drive';

export type LessonActivityType =
  | 'networkBuilder'
  | 'techClassifier'
  | 'assistiveMatcher'
  | 'searchLab'
  | 'osSelector'
  | 'htmlSandbox'
  | 'safetyAudit'
  | 'passwordLab'
  | 'phishingSpotter'
  | 'stockSim'
  | 'cloudPlanner'
  | 'driveShareLab';

export interface Lesson {
  id: number;
  unit: 1 | 2;
  unitTitle: BiText;
  num: number;
  title: BiText;
  heroHost: BiText;
  intro: BiText;
  objectives: BiText[];
  summary: BiText;
  detailedSections: DetailedSection[];
  terms: TermDef[];
  examples: LessonExample[];
  mindMap: MindMapData;
  modelType: LessonModelType;
  activityType: LessonActivityType;
  quiz: QuizQuestion[];
  frequentQuestions: FrequentQuestion[];
}

export type ExamCategory = 'monthly' | 'unit' | 'final';

export interface ExamPaper {
  id: string;
  category: ExamCategory;
  title: BiText;
  subtitle: BiText;
  source: BiText;
  durationMinutes: number;
  questions: QuizQuestion[];
}

export interface GlossaryItem {
  term: BiText;
  def: BiText;
  unit: 1 | 2;
}

export type GameCategory = 'contest' | 'memory' | 'match' | 'scenario';

export interface GameDefinition {
  id: number;
  cat: GameCategory;
  name: BiText;
  desc: BiText;
}

export interface LessonProgress {
  read: boolean;
  mindmap: boolean;
  activity: boolean;
  quiz: boolean;
  frequent: boolean;
}

export interface ExamScoreRecord {
  score: number;
  total: number;
  pct: number;
  completedAt: string;
}

export type ViewMode = 'world' | 'lessons' | 'games' | 'exams' | 'review' | 'guide';

export interface AppState {
  lang: Language;
  stars: number;
  xp: number;
  soundEnabled: boolean;
  currentView: ViewMode;
  currentLessonId: number;
  lessonProgress: Record<number, LessonProgress>;
  examScores: Record<string, ExamScoreRecord>;
  treasureSolved: number[];
}
