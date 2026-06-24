// localStorage 持久化存储工具
import type { AppUserState, DaySchedule, ReadingRecord } from './data';

const STORAGE_KEY = 'summer-study-app';

export const defaultUserState: AppUserState = {
  totalStars: 0,
  streakDays: 0,
  lastStudyDate: '',
  todayTasksCompleted: [],
  chineseReviewDate: '',
  mathPracticeDate: '',
  charactersReviewed: 0,
  reviewedCharacterIds: [],
  mathProblemsSolved: 0,
  correctMathProblems: 0,
  readingDays: 0,
  readingRecords: [],
  unlockedAchievements: [],
  perfectQuizzes: 0,
  schedule: [],
};

export function loadUserState(): AppUserState {
  if (typeof window === 'undefined') return defaultUserState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultUserState };
    const parsed = JSON.parse(raw) as Partial<AppUserState>;
    return { ...defaultUserState, ...parsed };
  } catch {
    return { ...defaultUserState };
  }
}

export function saveUserState(state: AppUserState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage full or unavailable
  }
}

export function getTodayStr(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export function updateStreakDays(state: AppUserState): AppUserState {
  const today = getTodayStr();
  if (state.lastStudyDate === today) return state;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

  let streakDays = state.streakDays;
  if (state.lastStudyDate === yesterdayStr) {
    streakDays += 1;
  } else if (state.lastStudyDate !== today) {
    streakDays = 1;
  }

  return {
    ...state,
    streakDays,
    lastStudyDate: today,
  };
}

export function addStars(state: AppUserState, count: number): AppUserState {
  return { ...state, totalStars: state.totalStars + count };
}

export function completeTodayTask(state: AppUserState, taskId: string): AppUserState {
  const today = getTodayStr();
  const taskKey = `${today}:${taskId}`;
  if (state.todayTasksCompleted.includes(taskKey)) return state;
  const updated = {
    ...state,
    todayTasksCompleted: [...state.todayTasksCompleted, taskKey],
  };
  return updateStreakDays(addStars(updated, 1));
}

export function isTodayTaskCompleted(state: AppUserState, taskId: string): boolean {
  const today = getTodayStr();
  switch (taskId) {
    case 'task-chinese':
      return state.chineseReviewDate === today;
    case 'task-math':
      return state.mathPracticeDate === today;
    case 'task-reading':
      return state.readingRecords.some(r => r.date === today);
    default:
      return state.todayTasksCompleted.includes(`${today}:${taskId}`);
  }
}

export function addCharacterReviewed(state: AppUserState, charId: string): AppUserState {
  const today = getTodayStr();
  if (state.reviewedCharacterIds.includes(charId)) {
    // 即使已复习过这个字，也要更新日期（如果日期变了）
    if (state.chineseReviewDate !== today) {
      return { ...state, chineseReviewDate: today };
    }
    return state;
  }
  return {
    ...state,
    charactersReviewed: state.charactersReviewed + 1,
    reviewedCharacterIds: [...state.reviewedCharacterIds, charId],
    chineseReviewDate: today,
  };
}

export function addMathResult(state: AppUserState, correct: boolean): AppUserState {
  const today = getTodayStr();
  return {
    ...state,
    mathProblemsSolved: state.mathProblemsSolved + 1,
    correctMathProblems: state.correctMathProblems + (correct ? 1 : 0),
    mathPracticeDate: today,
  };
}

export function addReadingRecord(state: AppUserState, record: ReadingRecord): AppUserState {
  const existing = state.readingRecords.find(r => r.date === record.date);
  let records: ReadingRecord[];
  if (existing) {
    records = state.readingRecords.map(r => r.date === record.date ? record : r);
  } else {
    records = [...state.readingRecords, record];
  }
  const readingDays = new Set(records.map(r => r.date)).size;
  return { ...state, readingRecords: records, readingDays };
}

export function unlockAchievement(state: AppUserState, achievementId: string): AppUserState {
  if (state.unlockedAchievements.includes(achievementId)) return state;
  return {
    ...state,
    unlockedAchievements: [...state.unlockedAchievements, achievementId],
  };
}

export function addPerfectQuiz(state: AppUserState): AppUserState {
  return {
    ...state,
    perfectQuizzes: state.perfectQuizzes + 1,
  };
}

export function saveSchedule(state: AppUserState, schedule: DaySchedule[]): AppUserState {
  return { ...state, schedule };
}
