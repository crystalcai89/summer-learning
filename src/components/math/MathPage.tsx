'use client';

import React, { useState, useCallback } from 'react';
import { useApp } from '@/context/AppContext';
import { generateMathQuestions, type MathQuestion as MathQ } from '@/lib/data';
import { CelebrationEffect } from '@/components/CelebrationEffect';

type MathView = 'home' | 'practice';

const mathCategories = [
  { id: 'mixed' as const, name: '加减混合', emoji: '🧮', desc: '100以内加减法混合练习', color: 'from-sky-50 to-blue-50 border-sky-200' },
  { id: 'continuous' as const, name: '连加连减', emoji: '🔗', desc: '100以内连加连减口算', color: 'from-indigo-50 to-blue-50 border-indigo-200' },
  { id: 'addition' as const, name: '加法练习', emoji: '➕', desc: '100以内加法', color: 'from-emerald-50 to-green-50 border-emerald-200' },
  { id: 'subtraction' as const, name: '减法练习', emoji: '➖', desc: '100以内减法', color: 'from-amber-50 to-yellow-50 border-amber-200' },
  { id: 'money' as const, name: '认识人民币', emoji: '💰', desc: '元角分的换算', color: 'from-pink-50 to-rose-50 border-pink-200' },
  { id: 'clock' as const, name: '认识钟表', emoji: '🕐', desc: '学会看时间', color: 'from-purple-50 to-violet-50 border-purple-200' },
  { id: 'pattern' as const, name: '找规律', emoji: '🔍', desc: '发现数字和图形的规律', color: 'from-orange-50 to-amber-50 border-orange-200' },
];

export function MathPage() {
  const [view, setView] = useState<MathView>('home');
  const [selectedType, setSelectedType] = useState<MathQ['type']>('mixed');
  const [questions, setQuestions] = useState<MathQ[]>([]);

  const handleStartPractice = useCallback((type: MathQ['type']) => {
    setSelectedType(type);
    setQuestions(generateMathQuestions(type, 10));
    setView('practice');
  }, []);

  const handleBack = useCallback(() => {
    setView('home');
  }, []);

  return (
    <div className="px-4 pt-6 pb-4">
      <div className="flex items-center gap-3 mb-6">
        {view !== 'home' && (
          <button
            onClick={handleBack}
            className="w-12 h-12 rounded-full bg-white border-2 border-amber-100 flex items-center justify-center text-2xl active:scale-95 transition-transform"
          >
            ←
          </button>
        )}
        <h1 className="text-2xl font-bold text-gray-700">
          {view === 'home' ? '🔢 数学练习' : mathCategories.find(c => c.id === selectedType)?.name}
        </h1>
      </div>

      {view === 'home' && <MathHome onStart={handleStartPractice} />}
      {view === 'practice' && <MathPractice questions={questions} type={selectedType} />}
    </div>
  );
}

// ========== 数学首页 ==========
function MathHome({ onStart }: { onStart: (type: MathQ['type']) => void }) {
  const { state } = useApp();

  return (
    <div className="space-y-4">
      {/* 统计 */}
      <div className="card-cute p-5 flex items-center justify-around">
        <div className="text-center">
          <p className="text-3xl font-bold text-sky-500">{state.mathProblemsSolved}</p>
          <p className="text-sm text-gray-400 mt-1">已做题数</p>
        </div>
        <div className="w-px h-12 bg-amber-100" />
        <div className="text-center">
          <p className="text-3xl font-bold text-emerald-500">
            {state.mathProblemsSolved > 0 ? Math.round((state.correctMathProblems / state.mathProblemsSolved) * 100) : 0}%
          </p>
          <p className="text-sm text-gray-400 mt-1">正确率</p>
        </div>
        <div className="w-px h-12 bg-amber-100" />
        <div className="text-center">
          <p className="text-3xl font-bold text-amber-500">⭐ {state.totalStars}</p>
          <p className="text-sm text-gray-400 mt-1">星星数</p>
        </div>
      </div>

      {/* 分类入口 */}
      <h2 className="text-xl font-bold text-gray-600 mt-4">选择练习类型</h2>
      <div className="grid gap-4">
        {mathCategories.map(cat => (
          <button
            key={cat.id}
            onClick={() => onStart(cat.id)}
            className={`card-cute-hover p-5 w-full text-left flex items-center gap-4 bg-gradient-to-r ${cat.color}`}
          >
            <span className="text-4xl">{cat.emoji}</span>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-700">{cat.name}</h3>
              <p className="text-base text-gray-400 mt-1">{cat.desc}</p>
            </div>
            <span className="text-3xl">👉</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ========== 数学练习 ==========
function MathPractice({ questions, type }: { questions: MathQ[]; type: MathQ['type'] }) {
  const { submitMathAnswer, earnStars } = useApp();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [correct, setCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showEncourage, setShowEncourage] = useState(false);

  const q = questions[currentIdx];

  const handleSelect = useCallback((option: string) => {
    if (selected !== null) return;
    setSelected(option);
    const isCorrect = option === q.answer;
    setCorrect(isCorrect);
    submitMathAnswer(isCorrect);

    if (isCorrect) {
      setScore(s => s + 1);
      setShowCelebration(true);
    } else {
      setShowEncourage(true);
    }
  }, [selected, q.answer, submitMathAnswer]);

  const handleNext = useCallback(() => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(i => i + 1);
      setSelected(null);
      setCorrect(false);
      setShowCelebration(false);
      setShowEncourage(false);
    } else {
      const finalScore = score + (correct ? 1 : 0);
      earnStars(finalScore);
      setFinished(true);
    }
  }, [currentIdx, questions.length, score, correct, earnStars]);

  if (finished) {
    const finalScore = score;
    const percentage = Math.round((finalScore / questions.length) * 100);
    return (
      <div className="text-center py-8">
        <CelebrationEffect active={percentage >= 80} type="confetti" />
        <span className="text-7xl block mb-4">
          {percentage >= 80 ? '🎉' : percentage >= 50 ? '👍' : '💪'}
        </span>
        <h2 className="text-3xl font-bold text-gray-700 mb-2">
          练习完成！
        </h2>
        <p className="text-2xl text-amber-500 font-bold mb-2">
          答对 {finalScore} / {questions.length} 题
        </p>
        <p className="text-xl text-gray-400 mb-2">
          正确率 {percentage}%
        </p>
        <p className="text-xl text-amber-500 mb-6">
          获得 ⭐ {finalScore} 颗星星
        </p>
        {percentage >= 80 && (
          <p className="text-2xl font-bold text-emerald-500 animate-bounce-in">
            🌟 你真棒！继续保持！
          </p>
        )}
        {percentage < 50 && (
          <p className="text-xl text-pink-400">
            没关系，多练习就会进步的！加油！💪
          </p>
        )}
      </div>
    );
  }

  return (
    <div>
      <CelebrationEffect active={showCelebration && correct} type="stars" onComplete={() => setShowCelebration(false)} />
      <CelebrationEffect active={showEncourage && !correct} type="encourage" onComplete={() => setShowEncourage(false)} />

      {/* 进度 */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-lg font-bold text-gray-500">第 {currentIdx + 1} / {questions.length} 题</span>
        <span className="star-counter">
          ⭐ <span className="star-counter-number text-lg">{score}</span>
        </span>
      </div>
      <div className="progress-cute mb-8">
        <div
          className="progress-cute-bar"
          style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* 题目 */}
      <div className="card-cute p-8 mb-6 text-center">
        <p className="text-base text-gray-400 mb-2">
          {type === 'money' ? '💰 人民币' : type === 'clock' ? '🕐 看时间' : type === 'pattern' ? '🔍 找规律' : '🧮 算一算'}
        </p>
        <span className="text-5xl font-bold text-gray-700 block">
          {q.question}
        </span>
      </div>

      {/* 选项 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {q.options.map((option: string) => {
          let cls = 'option-btn';
          if (selected !== null) {
            if (option === q.answer) cls += ' option-btn-correct';
            else if (option === selected && !correct) cls += ' option-btn-wrong';
          }
          return (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              className={cls}
              disabled={selected !== null}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* 解析 */}
      {selected !== null && q.explanation && (
        <div className="card-cute p-4 mb-4 bg-amber-50 border-amber-200 animate-slide-in-right">
          <p className="text-base text-amber-600 font-bold">💡 小提示：{q.explanation}</p>
        </div>
      )}

      {/* 下一题 */}
      {selected !== null && (
        <button
          onClick={handleNext}
          className="btn-cute-primary w-full animate-slide-in-right"
        >
          {currentIdx < questions.length - 1 ? '下一题 →' : '查看结果 🎉'}
        </button>
      )}
    </div>
  );
}
