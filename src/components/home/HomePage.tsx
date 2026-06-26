'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import type { TabId } from '@/components/BottomNav';

interface HomePageProps {
  onNavigate: (tab: TabId) => void;
}

const todayTasks = [
  { id: 'task-chinese', label: '语文复习', emoji: '📖', desc: '复习今天的学习内容', tab: 'chinese' as TabId },
  { id: 'task-math', label: '数学练习', emoji: '🔢', desc: '做10道计算题', tab: 'math' as TabId },
  { id: 'task-reading', label: '阅读打卡', emoji: '📚', desc: '阅读30分钟', tab: 'profile' as TabId },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const { state, isTaskCompleted } = useApp();
  const [greeting, setGreeting] = useState('你好');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('早上好');
    else if (hour < 18) setGreeting('下午好');
    else setGreeting('晚上好');
    setMounted(true);
  }, []);

  const completedCount = todayTasks.filter(t => isTaskCompleted(t.id)).length;
  const totalCount = todayTasks.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  const allDone = completedCount === totalCount;

  const getTaskStatusHint = (taskId: string) => {
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    switch (taskId) {
      case 'task-chinese':
        if (state.chineseReviewDate === todayStr) return '已完成复习';
        return '还没复习哦，快去看看吧';
      case 'task-math':
        if (state.mathPracticeDate === todayStr) return '已完成练习';
        return '还没做题哦，快来挑战吧';
      case 'task-reading':
        if (state.readingRecords.some(r => r.date === todayStr)) return '已打卡';
        return '还没打卡哦，读完书记得来记录';
      default:
        return '';
    }
  };

  return (
    <div className="px-4 pt-6 pb-4">
      {/* 问候区 */}
      <div className="mb-6 animate-slide-in-right">
        <h1 className="text-3xl font-bold text-gray-700">
          {greeting}，王灿小朋友！ ☀️
        </h1>
        <p className="text-lg text-gray-400 mt-1">今天也要加油学习哦~</p>
      </div>

      {/* 星星和连续天数 */}
      <div className="flex items-center gap-4 mb-6">
        <div className="star-counter">
          <span className="text-xl">⭐</span>
          <span className="star-counter-number">{mounted ? state.totalStars : 0}</span>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 border-2 border-orange-200">
          <span className="text-xl">🔥</span>
          <span className="text-2xl font-bold text-orange-500">{mounted ? state.streakDays : 0}</span>
          <span className="text-sm text-orange-400">天连续</span>
        </div>
      </div>

      {/* 今日进度 */}
      <div className="card-cute p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-gray-600">📊 今日进度</h2>
          <span className="text-lg font-bold text-sky-500">{completedCount}/{totalCount}</span>
        </div>
        <div className="progress-cute">
          <div className="progress-cute-bar" style={{ width: `${progress}%` }} />
        </div>
        {allDone && (
          <p className="text-center text-amber-500 font-bold mt-3 animate-bounce-in text-lg">
            🎉 今日任务全部完成！太棒了！
          </p>
        )}
      </div>

      {/* 今日任务卡片 - 点击跳转到对应模块 */}
      <h2 className="text-xl font-bold text-gray-600 mb-4">📋 今日任务</h2>
      <div className="grid gap-4 mb-6">
        {todayTasks.map(task => {
          const done = isTaskCompleted(task.id);
          const hint = getTaskStatusHint(task.id);
          return (
            <button
              key={task.id}
              onClick={() => onNavigate(task.tab)}
              className="card-cute-hover p-5 text-left flex items-center gap-4 w-full"
            >
              <span className="text-4xl">{task.emoji}</span>
              <div className="flex-1 min-w-0">
                <h3 className={`text-xl font-bold ${done ? 'text-emerald-600' : 'text-gray-700'}`}>
                  {task.label}
                </h3>
                <p className={`text-sm mt-1 ${done ? 'text-emerald-400' : 'text-gray-400'}`}>
                  {hint}
                </p>
              </div>
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all duration-300 shrink-0 ${done ? 'bg-emerald-100 scale-110' : 'bg-sky-50 border-2 border-dashed border-sky-300'}`}
              >
                {done ? '✅' : '👉'}
              </div>
            </button>
          );
        })}
      </div>

      {/* 快捷入口 */}
      <h2 className="text-xl font-bold text-gray-600 mb-4">🚀 快捷入口</h2>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <button onClick={() => onNavigate('chinese')} className="card-cute-hover p-4 text-center flex flex-col items-center gap-2">
          <span className="text-4xl">📖</span>
          <span className="text-base font-bold text-gray-600">语文复习</span>
        </button>
        <button onClick={() => onNavigate('math')} className="card-cute-hover p-4 text-center flex flex-col items-center gap-2">
          <span className="text-4xl">🔢</span>
          <span className="text-base font-bold text-gray-600">数学练习</span>
        </button>
        <button onClick={() => onNavigate('profile')} className="card-cute-hover p-4 text-center flex flex-col items-center gap-2">
          <span className="text-4xl">🏆</span>
          <span className="text-base font-bold text-gray-600">我的成就</span>
        </button>
      </div>
    </div>
  );
}
