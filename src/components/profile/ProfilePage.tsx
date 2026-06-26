'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { achievements, defaultSchedule, type DaySchedule, type ReadingRecord } from '@/lib/data';
import { getTodayStr } from '@/lib/store';
import { CelebrationEffect } from '@/components/CelebrationEffect';

type ProfileView = 'main' | 'reading' | 'schedule' | 'achievements';

export function ProfilePage() {
  const [view, setView] = useState<ProfileView>('main');

  const handleBack = useCallback(() => {
    setView('main');
  }, []);

  return (
    <div className="px-4 pt-6 pb-4">
      <div className="flex items-center gap-3 mb-6">
        {view !== 'main' && (
          <button
            onClick={handleBack}
            className="w-12 h-12 rounded-full bg-white border-2 border-amber-100 flex items-center justify-center text-2xl active:scale-95 transition-transform"
          >
            ←
          </button>
        )}
        <h1 className="text-2xl font-bold text-gray-700">
          {view === 'main' && '🏆 我的成就'}
          {view === 'reading' && '📚 阅读打卡'}
          {view === 'schedule' && '📅 暑假计划'}
          {view === 'achievements' && '🏅 成就徽章'}
        </h1>
      </div>

      {view === 'main' && <ProfileMain onNavigate={setView} />}
      {view === 'reading' && <ReadingSection />}
      {view === 'schedule' && <ScheduleSection />}
      {view === 'achievements' && <AchievementsSection />}
    </div>
  );
}

// ========== 主页 ==========
function ProfileMain({ onNavigate }: { onNavigate: (view: ProfileView) => void }) {
  const { state } = useApp();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const unlockedCount = state.unlockedAchievements.length;
  const totalCount = achievements.length;

  // 成长树等级
  const treeLevel = unlockedCount >= 10 ? 4 : unlockedCount >= 7 ? 3 : unlockedCount >= 4 ? 2 : unlockedCount >= 1 ? 1 : 0;
  const treeEmojis = ['🌱', '🌿', '🪴', '🌳', '🌸'];
  const treeLabels = ['种子', '嫩芽', '小树', '大树', '花树'];
  const treeEmoji = treeEmojis[treeLevel];
  const treeLabel = treeLabels[treeLevel];
  const treeProgress = (treeLevel / 4) * 100;

  return (
    <div className="space-y-5">
      {/* 星星统计 */}
      <div className="card-cute p-6 text-center bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200">
        <span className="text-6xl block mb-2">⭐</span>
        <p className="text-4xl font-bold text-amber-500 mb-1">{mounted ? state.totalStars : 0}</p>
        <p className="text-lg text-gray-400">累计星星</p>
      </div>

      {/* 三栏统计 */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card-cute p-4 text-center">
          <span className="text-3xl block mb-1">🔥</span>
          <p className="text-2xl font-bold text-orange-500">{mounted ? state.streakDays : 0}</p>
          <p className="text-sm text-gray-400">连续天数</p>
        </div>
        <div className="card-cute p-4 text-center">
          <span className="text-3xl block mb-1">📖</span>
          <p className="text-2xl font-bold text-sky-500">{mounted ? state.charactersReviewed : 0}</p>
          <p className="text-sm text-gray-400">复习生字</p>
        </div>
        <div className="card-cute p-4 text-center">
          <span className="text-3xl block mb-1">🔢</span>
          <p className="text-2xl font-bold text-emerald-500">{mounted ? state.mathProblemsSolved : 0}</p>
          <p className="text-sm text-gray-400">数学题数</p>
        </div>
      </div>

      {/* 成长树 */}
      <button
        onClick={() => onNavigate('achievements')}
        className="card-cute-hover p-6 w-full text-center"
      >
        <p className="text-lg font-bold text-gray-500 mb-3">🌳 我的成长树</p>
        <span className="text-7xl block mb-2 animate-pulse-soft">{treeEmoji}</span>
        <p className="text-xl font-bold text-emerald-500 mb-2">{treeLabel}</p>
        <div className="progress-cute max-w-xs mx-auto">
          <div
            className="progress-cute-bar !bg-gradient-to-r !from-emerald-400 !to-emerald-300"
            style={{ width: `${treeProgress}%` }}
          />
        </div>
        <p className="text-sm text-gray-400 mt-2">解锁 {unlockedCount}/{totalCount} 个成就即可升级</p>
      </button>

      {/* 快捷入口 */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => onNavigate('reading')}
          className="card-cute-hover p-5 text-center flex flex-col items-center gap-2"
        >
          <span className="text-4xl">📚</span>
          <span className="text-lg font-bold text-gray-600">阅读打卡</span>
          <span className="text-sm text-gray-400">{state.readingDays}天</span>
        </button>
        <button
          onClick={() => onNavigate('schedule')}
          className="card-cute-hover p-5 text-center flex flex-col items-center gap-2"
        >
          <span className="text-4xl">📅</span>
          <span className="text-lg font-bold text-gray-600">暑假计划</span>
          <span className="text-sm text-gray-400">查看安排</span>
        </button>
      </div>
    </div>
  );
}

// ========== 阅读打卡 ==========
function ReadingSection() {
  const { state, recordReading } = useApp();
  const [bookName, setBookName] = useState('');
  const [duration, setDuration] = useState('30');
  const [notes, setNotes] = useState('');
  const [showCelebration, setShowCelebration] = useState(false);
  const [saved, setSaved] = useState(false);

  const today = getTodayStr();
  const todayRecord = state.readingRecords.find(r => r.date === today);

  useEffect(() => {
    if (todayRecord) {
      setBookName(todayRecord.bookName);
      setDuration(String(todayRecord.duration));
      setNotes(todayRecord.notes);
      setSaved(true);
    }
  }, [todayRecord]);

  const handleSave = useCallback(() => {
    if (!bookName.trim()) return;
    const record: ReadingRecord = {
      date: today,
      bookName: bookName.trim(),
      duration: Number(duration) || 30,
      notes: notes.trim(),
    };
    recordReading(record);
    setShowCelebration(true);
    setSaved(true);
  }, [today, bookName, duration, notes, recordReading]);

  // 阅读日历数据 - 最近30天
  const [last30Days, setLast30Days] = useState<string[]>([]);

  useEffect(() => {
    const days = Array.from({ length: 30 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }).reverse();
    setLast30Days(days);
  }, []);

  const readingDates = new Set(state.readingRecords.map(r => r.date));

  return (
    <div className="space-y-5">
      <CelebrationEffect active={showCelebration} type="confetti" onComplete={() => setShowCelebration(false)} />

      {/* 阅读日历 */}
      <div className="card-cute p-5">
        <h3 className="text-lg font-bold text-gray-600 mb-3">📅 阅读日历（近30天）</h3>
        <div className="grid grid-cols-7 gap-2">
          {['一', '二', '三', '四', '五', '六', '日'].map(d => (
            <span key={d} className="text-center text-sm font-bold text-gray-400">{d}</span>
          ))}
          {last30Days.map(date => {
            const hasRecord = readingDates.has(date);
            const dayNum = date.split('-')[2];
            return (
              <div
                key={date}
                className={`
                  w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold
                  ${hasRecord ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-50 text-gray-300'}
                  ${date === today ? 'ring-2 ring-sky-300' : ''}
                `}
              >
                {Number(dayNum)}
              </div>
            );
          })}
        </div>
        <p className="text-center text-base text-amber-500 font-bold mt-3">
          📚 已打卡 {state.readingDays} 天
        </p>
      </div>

      {/* 今日记录 */}
      <div className="card-cute p-5">
        <h3 className="text-lg font-bold text-gray-600 mb-4">
          {saved ? '📝 今日阅读记录' : '📝 记录今天的阅读'}
        </h3>
        <div className="space-y-4">
          <div>
            <label className="text-base font-bold text-gray-500 block mb-2">书名</label>
            <input
              type="text"
              value={bookName}
              onChange={e => setBookName(e.target.value)}
              placeholder="读了什么书呢？"
              className="w-full px-4 py-3 rounded-2xl border-2 border-amber-100 text-lg bg-white focus:border-sky-300 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-base font-bold text-gray-500 block mb-2">阅读时长（分钟）</label>
            <div className="flex gap-3">
              {['15', '30', '45', '60'].map(m => (
                <button
                  key={m}
                  onClick={() => setDuration(m)}
                  className={`
                    px-4 py-2 rounded-xl font-bold text-base transition-all
                    ${duration === m
                      ? 'bg-sky-400 text-white shadow-md'
                      : 'bg-gray-50 text-gray-500 border-2 border-gray-100'
                    }
                  `}
                >
                  {m}分钟
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-base font-bold text-gray-500 block mb-2">好词好句 / 读后感</label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="写下你喜欢的句子吧~"
              rows={3}
              className="w-full px-4 py-3 rounded-2xl border-2 border-amber-100 text-lg bg-white focus:border-sky-300 focus:outline-none resize-none"
            />
          </div>
          <button
            onClick={handleSave}
            disabled={!bookName.trim()}
            className="btn-cute-success w-full disabled:opacity-50 disabled:bg-gray-200"
          >
            {saved ? '✅ 更新记录' : '📖 打卡！'}
          </button>
        </div>
      </div>

      {/* 历史记录 */}
      {state.readingRecords.length > 0 && (
        <div className="card-cute p-5">
          <h3 className="text-lg font-bold text-gray-600 mb-3">📚 阅读记录</h3>
          <div className="space-y-3">
            {state.readingRecords.slice(-10).reverse().map((r, i) => (
              <div key={i} className="p-3 rounded-2xl bg-amber-50 border border-amber-100">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-700 text-lg">{r.bookName}</span>
                  <span className="text-sm text-gray-400">{r.date}</span>
                </div>
                <p className="text-base text-gray-500 mt-1">⏱ {r.duration}分钟</p>
                {r.notes && <p className="text-base text-gray-400 mt-1 italic">&ldquo;{r.notes}&rdquo;</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ========== 暑假计划 ==========
function ScheduleSection() {
  const { state, updateSchedule } = useApp();
  const [schedule, setSchedule] = useState<DaySchedule[]>(
    state.schedule.length > 0 ? state.schedule : defaultSchedule
  );

  const handleSave = useCallback(() => {
    updateSchedule(schedule);
  }, [schedule, updateSchedule]);

  const timeEmojis: Record<string, string> = { '上午': '🌅', '下午': '☀️', '晚上': '🌙' };
  const taskColors: Record<string, string> = {
    '语文生字复习': 'bg-sky-50 text-sky-600 border-sky-200',
    '语文生字闯关': 'bg-sky-50 text-sky-600 border-sky-200',
    '数学口算练习': 'bg-emerald-50 text-emerald-600 border-emerald-200',
    '趣味数学': 'bg-emerald-50 text-emerald-600 border-emerald-200',
    '阅读打卡30分钟': 'bg-amber-50 text-amber-600 border-amber-200',
    '自由阅读': 'bg-amber-50 text-amber-600 border-amber-200',
    '总结与奖励': 'bg-purple-50 text-purple-600 border-purple-200',
  };

  return (
    <div className="space-y-4">
      {schedule.map((day, dayIdx) => (
        <div key={day.day} className="card-cute p-4">
          <h3 className="text-lg font-bold text-gray-700 mb-3">
            📅 {day.day}
          </h3>
          <div className="space-y-2">
            {day.slots.map((slot, slotIdx) => (
              <div key={slot.time} className="flex items-start gap-3">
                <span className="text-2xl mt-1">{timeEmojis[slot.time]}</span>
                <div className="flex-1">
                  <p className="text-base font-bold text-gray-500 mb-1">{slot.time}</p>
                  {slot.tasks.length === 0 ? (
                    <p className="text-base text-gray-300 italic">休息时间~</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {slot.tasks.map((task, taskIdx) => (
                        <span
                          key={taskIdx}
                          className={`px-3 py-1.5 rounded-xl text-sm font-bold border ${taskColors[task] || 'bg-gray-50 text-gray-600 border-gray-200'}`}
                        >
                          {task}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <button
        onClick={handleSave}
        className="btn-cute-primary w-full"
      >
        💾 保存计划
      </button>

      <div className="card-cute p-4 bg-amber-50 border-amber-200">
        <p className="text-base text-amber-600 font-bold">
          💡 温馨提示：每天学习时间不超过1小时，劳逸结合更有效哦！
        </p>
      </div>
    </div>
  );
}

// ========== 成就徽章 ==========
function AchievementsSection() {
  const { state } = useApp();
  const unlockedCount = state.unlockedAchievements.length;

  // 成长树
  const treeLevel = unlockedCount >= 10 ? 4 : unlockedCount >= 7 ? 3 : unlockedCount >= 4 ? 2 : unlockedCount >= 1 ? 1 : 0;
  const treeEmojis = ['🌱', '🌿', '🪴', '🌳', '🌸'];
  const treeLabels = ['种子', '嫩芽', '小树', '大树', '花树'];

  return (
    <div className="space-y-5">
      {/* 成长树大图 */}
      <div className="card-cute p-8 text-center bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200">
        <p className="text-lg font-bold text-gray-500 mb-2">🌳 成长树</p>
        <span className="text-9xl block mb-3 animate-pulse-soft">{treeEmojis[treeLevel]}</span>
        <p className="text-2xl font-bold text-emerald-500 mb-1">{treeLabels[treeLevel]}</p>
        <p className="text-base text-gray-400">继续努力，让小树开花！🌸</p>
      </div>

      {/* 徽章列表 */}
      <h3 className="text-xl font-bold text-gray-600">🏅 成就徽章</h3>
      <div className="grid grid-cols-2 gap-4">
        {achievements.map(ach => {
          const unlocked = state.unlockedAchievements.includes(ach.id);
          return (
            <div
              key={ach.id}
              className={`
                card-cute p-4 text-center transition-all duration-300
                ${unlocked
                  ? 'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200 shadow-lg'
                  : 'opacity-50 grayscale'
                }
              `}
            >
              <span className={`text-4xl block mb-2 ${unlocked ? 'animate-bounce-in' : ''}`}>
                {ach.emoji}
              </span>
              <p className={`text-base font-bold ${unlocked ? 'text-gray-700' : 'text-gray-400'}`}>
                {ach.name}
              </p>
              <p className="text-sm text-gray-400 mt-1">{ach.description}</p>
              {unlocked && (
                <span className="inline-block mt-2 px-3 py-1 rounded-full bg-amber-100 text-amber-600 text-xs font-bold">
                  ✅ 已解锁
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
