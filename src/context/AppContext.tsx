'use client';

import React, { createContext, useContext, useCallback, useEffect, useState, type ReactNode } from 'react';
import type { AppUserState, DaySchedule, ReadingRecord } from '@/lib/data';
import { achievements } from '@/lib/data';
import {
  loadUserState,
  saveUserState,
  completeTodayTask,
  isTodayTaskCompleted,
  addStars,
  addCharacterReviewed,
  addMathResult,
  addReadingRecord,
  unlockAchievement,
  addPerfectQuiz,
  saveSchedule,
  updateStreakDays,
} from '@/lib/store';

interface AppContextType {
  state: AppUserState;
  completeTask: (taskId: string) => void;
  isTaskCompleted: (taskId: string) => boolean;
  earnStars: (count: number) => void;
  reviewCharacter: (charId: string) => void;
  submitMathAnswer: (correct: boolean) => void;
  recordReading: (record: ReadingRecord) => void;
  updateSchedule: (schedule: DaySchedule[]) => void;
  recordPerfectQuiz: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppUserState>(loadUserState);

  // Persist state on change
  useEffect(() => {
    saveUserState(state);
  }, [state]);

  // Check achievements whenever state changes
  useEffect(() => {
    let updated = state;
    let changed = false;
    for (const achievement of achievements) {
      if (!updated.unlockedAchievements.includes(achievement.id) && achievement.condition(updated)) {
        updated = unlockAchievement(updated, achievement.id);
        changed = true;
      }
    }
    if (changed) {
      setState(updated);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.totalStars, state.streakDays, state.charactersReviewed, state.mathProblemsSolved, state.readingDays, state.perfectQuizzes]);

  const completeTask = useCallback((taskId: string) => {
    setState(prev => completeTodayTask(prev, taskId));
  }, []);

  const isTaskCompleted = useCallback((taskId: string): boolean => {
    return isTodayTaskCompleted(state, taskId);
  }, [state]);

  const earnStars = useCallback((count: number) => {
    setState(prev => updateStreakDays(addStars(prev, count)));
  }, []);

  const reviewCharacter = useCallback((charId: string) => {
    setState(prev => addCharacterReviewed(prev, charId));
  }, []);

  const submitMathAnswer = useCallback((correct: boolean) => {
    setState(prev => addMathResult(prev, correct));
  }, []);

  const recordReading = useCallback((record: ReadingRecord) => {
    setState(prev => addReadingRecord(prev, record));
  }, []);

  const updateSchedule = useCallback((schedule: DaySchedule[]) => {
    setState(prev => saveSchedule(prev, schedule));
  }, []);

  const recordPerfectQuiz = useCallback(() => {
    setState(prev => addPerfectQuiz(prev));
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        completeTask,
        isTaskCompleted,
        earnStars,
        reviewCharacter,
        submitMathAnswer,
        recordReading,
        updateSchedule,
        recordPerfectQuiz,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextType {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
