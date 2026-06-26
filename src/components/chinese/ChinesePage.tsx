'use client';

import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { characterUnits, poems, generatePoetryQuestions, type CharacterData, type CharacterUnit, type PoetryQuestion } from '@/lib/data';
import { CelebrationEffect, StarPopup } from '@/components/CelebrationEffect';

type ChineseView = 'units' | 'detail' | 'quiz-select' | 'quiz-play' | 'poetry';

export function ChinesePage() {
  const [view, setView] = useState<ChineseView>('units');
  const [selectedUnit, setSelectedUnit] = useState<CharacterUnit | null>(null);
  const [selectedChar, setSelectedChar] = useState<CharacterData | null>(null);
  const [quizMode, setQuizMode] = useState<'pinyin-to-hanzi' | 'hanzi-to-pinyin' | null>(null);

  const handleBack = useCallback(() => {
    if (view === 'detail') setView('units');
    else if (view === 'quiz-select') setView('units');
    else if (view === 'quiz-play') setView('quiz-select');
    else if (view === 'poetry') setView('units');
  }, [view]);

  return (
    <div className="px-4 pt-6 pb-4">
      {/* 标题栏 */}
      <div className="flex items-center gap-3 mb-6">
        {view !== 'units' && (
          <button
            onClick={handleBack}
            className="w-12 h-12 rounded-full bg-white border-2 border-amber-100 flex items-center justify-center text-2xl active:scale-95 transition-transform"
          >
            ←
          </button>
        )}
        <h1 className="text-2xl font-bold text-gray-700">
          {view === 'units' && '📖 语文复习'}
          {view === 'detail' && `${selectedUnit?.emoji} ${selectedUnit?.name}`}
          {view === 'quiz-select' && '🎮 生字闯关'}
          {view === 'quiz-play' && (quizMode === 'pinyin-to-hanzi' ? '🔤 选汉字' : '🈶 选拼音')}
          {view === 'poetry' && '📜 古诗乐园'}
        </h1>
      </div>

      {view === 'units' && (
        <UnitsList
          onSelectUnit={(unit) => { setSelectedUnit(unit); setView('detail'); }}
          onStartQuiz={() => setView('quiz-select')}
          onStartPoetry={() => setView('poetry')}
        />
      )}
      {view === 'detail' && selectedUnit && (
        <UnitDetail
          unit={selectedUnit}
          onCharClick={setSelectedChar}
        />
      )}
      {view === 'quiz-select' && (
        <QuizSelect
          onStartQuiz={(mode) => { setQuizMode(mode); setView('quiz-play'); }}
        />
      )}
      {view === 'quiz-play' && quizMode && (
        <QuizPlay mode={quizMode} />
      )}
      {view === 'poetry' && (
        <PoetryQuiz />
      )}

      {/* 字符详情弹窗 */}
      {selectedChar && (
        <CharDetailModal
          char={selectedChar}
          onClose={() => setSelectedChar(null)}
        />
      )}
    </div>
  );
}

// ========== 单元列表 ==========
function UnitsList({ onSelectUnit, onStartQuiz, onStartPoetry }: { onSelectUnit: (unit: CharacterUnit) => void; onStartQuiz: () => void; onStartPoetry: () => void }) {
  const { state } = useApp();

  return (
    <div className="space-y-4">
      {/* 闯关入口 */}
      <button
        onClick={onStartQuiz}
        className="card-cute-hover p-5 w-full text-left flex items-center gap-4 bg-gradient-to-r from-sky-50 to-purple-50 border-sky-200"
      >
        <span className="text-5xl animate-pulse-soft">🎮</span>
        <div>
          <h3 className="text-xl font-bold text-sky-600">生字闯关</h3>
          <p className="text-base text-gray-400 mt-1">看拼音选汉字 / 看汉字选拼音</p>
        </div>
        <span className="ml-auto text-3xl">👉</span>
      </button>

      {/* 古诗乐园入口 */}
      <button
        onClick={onStartPoetry}
        className="card-cute-hover p-5 w-full text-left flex items-center gap-4 bg-gradient-to-r from-amber-50 to-rose-50 border-amber-200"
      >
        <span className="text-5xl animate-pulse-soft">📜</span>
        <div>
          <h3 className="text-xl font-bold text-amber-600">古诗乐园</h3>
          <p className="text-base text-gray-400 mt-1">古诗填空 / 意思理解</p>
        </div>
        <span className="ml-auto text-3xl">👉</span>
      </button>

      {/* 单元列表 */}
      {characterUnits.map(unit => {
        const reviewedCount = unit.characters.filter(c =>
          state.reviewedCharacterIds.includes(`${unit.id}-${c.hanzi}`)
        ).length;
        const total = unit.characters.length;

        return (
          <button
            key={unit.id}
            onClick={() => onSelectUnit(unit)}
            className="card-cute-hover p-5 w-full text-left flex items-center gap-4"
          >
            <span className="text-4xl">{unit.emoji}</span>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-700">{unit.name}</h3>
              <p className="text-base text-gray-400 mt-1">{total}个生字</p>
              <div className="progress-cute mt-2 !h-2">
                <div
                  className="progress-cute-bar"
                  style={{ width: `${(reviewedCount / total) * 100}%` }}
                />
              </div>
            </div>
            <span className="text-sm font-bold text-emerald-500">{reviewedCount}/{total}</span>
          </button>
        );
      })}
    </div>
  );
}

// ========== 单元详情 ==========
function UnitDetail({ unit, onCharClick }: { unit: CharacterUnit; onCharClick: (char: CharacterData) => void }) {
  const { state, reviewCharacter, earnStars } = useApp();

  const handleCharClick = useCallback((char: CharacterData) => {
    const charId = `${unit.id}-${char.hanzi}`;
    if (!state.reviewedCharacterIds.includes(charId)) {
      reviewCharacter(charId);
      earnStars(1);
    }
    onCharClick(char);
  }, [unit.id, state.reviewedCharacterIds, reviewCharacter, earnStars, onCharClick]);

  return (
    <div className="grid grid-cols-3 gap-4 md:grid-cols-4">
      {unit.characters.map(char => {
        const reviewed = state.reviewedCharacterIds.includes(`${unit.id}-${char.hanzi}`);
        return (
          <button
            key={char.hanzi}
            onClick={() => handleCharClick(char)}
            className={`
              card-cute-hover p-4 text-center flex flex-col items-center gap-2
              ${reviewed ? 'bg-emerald-50 border-emerald-200' : ''}
            `}
          >
            <span className="text-5xl font-bold text-gray-700">{char.hanzi}</span>
            <span className="text-base text-sky-500">{char.pinyin}</span>
            {reviewed && <span className="text-sm text-emerald-400">✅ 已复习</span>}
          </button>
        );
      })}
    </div>
  );
}

// ========== 字符详情弹窗 ==========
function CharDetailModal({ char, onClose }: { char: CharacterData; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/30" onClick={onClose}>
      <div
        className="card-cute p-8 max-w-md w-full animate-bounce-in"
        onClick={e => e.stopPropagation()}
      >
        <div className="text-center">
          <span className="text-8xl font-bold text-gray-700 block mb-2">{char.hanzi}</span>
          <span className="text-3xl text-sky-500 font-bold block mb-4">{char.pinyin}</span>
          <div className="bg-sky-50 rounded-2xl p-4 mb-4">
            <p className="text-base text-gray-500 mb-1">笔顺提示：共{char.strokes}笔</p>
            <div className="flex items-center justify-center gap-1 mt-2">
              {Array.from({ length: Math.min(char.strokes, 8) }).map((_, i) => (
                <span key={i} className="w-6 h-6 rounded-full bg-sky-200 flex items-center justify-center text-xs text-sky-600 font-bold">
                  {i + 1}
                </span>
              ))}
              {char.strokes > 8 && <span className="text-sm text-sky-400">...共{char.strokes}笔</span>}
            </div>
          </div>
          <div className="bg-amber-50 rounded-2xl p-4 mb-4">
            <p className="text-base text-gray-500 mb-2">组词：</p>
            <div className="flex flex-wrap gap-3 justify-center">
              {char.words.map(word => (
                <span key={word} className="px-4 py-2 rounded-xl bg-white border-2 border-amber-200 text-lg font-bold text-gray-700">
                  {word}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-emerald-50 rounded-2xl p-4">
            <p className="text-base text-gray-500 mb-1">例句：</p>
            <p className="text-lg font-bold text-emerald-600">{char.sentence}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="btn-cute-primary w-full mt-6"
        >
          我学会了！
        </button>
      </div>
    </div>
  );
}

// ========== 闯关模式选择 ==========
function QuizSelect({ onStartQuiz }: { onStartQuiz: (mode: 'pinyin-to-hanzi' | 'hanzi-to-pinyin') => void }) {
  return (
    <div className="space-y-4">
      <button
        onClick={() => onStartQuiz('pinyin-to-hanzi')}
        className="card-cute-hover p-6 w-full text-left flex items-center gap-4 bg-gradient-to-r from-sky-50 to-blue-50 border-sky-200"
      >
        <span className="text-5xl">🔤</span>
        <div>
          <h3 className="text-xl font-bold text-sky-600">看拼音选汉字</h3>
          <p className="text-base text-gray-400 mt-1">看到拼音，选出正确的汉字</p>
        </div>
      </button>
      <button
        onClick={() => onStartQuiz('hanzi-to-pinyin')}
        className="card-cute-hover p-6 w-full text-left flex items-center gap-4 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200"
      >
        <span className="text-5xl">🈶</span>
        <div>
          <h3 className="text-xl font-bold text-purple-600">看汉字选拼音</h3>
          <p className="text-base text-gray-400 mt-1">看到汉字，选出正确的拼音</p>
        </div>
      </button>
    </div>
  );
}

// ========== 闯关答题 ==========
interface QuizItem {
  char: CharacterData;
  options: string[];
  answer: string;
}

function generateQuizItems(mode: 'pinyin-to-hanzi' | 'hanzi-to-pinyin', count: number = 10): QuizItem[] {
  const allChars = characterUnits.flatMap(u => u.characters);
  const shuffled = [...allChars].sort(() => Math.random() - 0.5).slice(0, count);

  return shuffled.map(char => {
    if (mode === 'pinyin-to-hanzi') {
      const otherChars = allChars.filter(c => c.hanzi !== char.hanzi).sort(() => Math.random() - 0.5).slice(0, 3);
      const options = [...otherChars.map(c => c.hanzi), char.hanzi].sort(() => Math.random() - 0.5);
      return { char, options, answer: char.hanzi };
    } else {
      const otherChars = allChars.filter(c => c.pinyin !== char.pinyin).sort(() => Math.random() - 0.5).slice(0, 3);
      const options = [...otherChars.map(c => c.pinyin), char.pinyin].sort(() => Math.random() - 0.5);
      return { char, options, answer: char.pinyin };
    }
  });
}

function QuizPlay({ mode }: { mode: 'pinyin-to-hanzi' | 'hanzi-to-pinyin' }) {
  const { earnStars, recordPerfectQuiz } = useApp();
  const [questions, setQuestions] = useState<QuizItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [correct, setCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showEncourage, setShowEncourage] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setQuestions(generateQuizItems(mode));
  }, [mode]);

  const handleSelect = useCallback((option: string) => {
    if (selected !== null || !questions[currentIdx]) return;
    const q = questions[currentIdx];
    setSelected(option);
    const isCorrect = option === q.answer;
    setCorrect(isCorrect);

    if (isCorrect) {
      setScore(s => s + 1);
      setShowCelebration(true);
    } else {
      setShowEncourage(true);
    }
  }, [selected, questions, currentIdx]);

  const handleNext = useCallback(() => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(i => i + 1);
      setSelected(null);
      setCorrect(false);
      setShowCelebration(false);
      setShowEncourage(false);
    } else {
      // 完成所有题目
      if (score + (correct ? 1 : 0) === questions.length) {
        recordPerfectQuiz();
      }
      earnStars(score + (correct ? 1 : 0));
      setFinished(true);
    }
  }, [currentIdx, questions.length, score, correct, earnStars, recordPerfectQuiz]);

  const q = questions[currentIdx];
  if (!q) return null;
  const prompt = mode === 'pinyin-to-hanzi' ? q.char.pinyin : q.char.hanzi;

  if (finished) {
    return (
      <div className="text-center py-8">
        <CelebrationEffect active={score >= questions.length * 0.8} type="confetti" />
        <span className="text-6xl block mb-4">{score >= questions.length * 0.8 ? '🎉' : '👏'}</span>
        <h2 className="text-3xl font-bold text-gray-700 mb-2">
          闯关结束！
        </h2>
        <p className="text-2xl text-amber-500 font-bold mb-4">
          答对 {score + (correct ? 1 : 0)} / {questions.length} 题
        </p>
        <p className="text-xl text-gray-400 mb-6">
          获得 ⭐ {score + (correct ? 1 : 0)} 颗星星
        </p>
        {score + (correct ? 1 : 0) === questions.length && (
          <p className="text-2xl font-bold text-emerald-500 mb-4 animate-bounce-in">
            🏅 全部答对！太厉害了！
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
        <p className="text-base text-gray-400 mb-3">
          {mode === 'pinyin-to-hanzi' ? '请选出这个拼音对应的汉字' : '请选出这个汉字的正确拼音'}
        </p>
        <span className={`font-bold block ${mode === 'pinyin-to-hanzi' ? 'text-4xl text-sky-500' : 'text-7xl text-gray-700'}`}>
          {prompt}
        </span>
      </div>

      {/* 选项 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {q.options.map(option => {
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

      {/* 下一题按钮 */}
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

// ========== 古诗乐园 ==========
function PoetryQuiz() {
  const { earnStars } = useApp();
  const [questions, setQuestions] = useState<PoetryQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [correct, setCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showStar, setShowStar] = useState(false);
  const [showPoem, setShowPoem] = useState(false);

  useEffect(() => {
    const qs = generatePoetryQuestions(8);
    setQuestions(qs);
  }, []);

  const currentQ = questions[currentIdx];

  const handleSelect = useCallback((option: string) => {
    if (selected !== null) return;
    setSelected(option);
    const isCorrect = option === currentQ.answer;
    setCorrect(isCorrect);
    if (isCorrect) {
      setScore(s => s + 1);
      setShowCelebration(true);
      setShowStar(true);
      earnStars(2);
      setTimeout(() => setShowCelebration(false), 1500);
      setTimeout(() => setShowStar(false), 1200);
    }
  }, [selected, currentQ, earnStars]);

  const handleNext = useCallback(() => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(i => i + 1);
      setSelected(null);
      setCorrect(false);
    } else {
      setShowResult(true);
    }
  }, [currentIdx, questions.length]);

  const handleRestart = useCallback(() => {
    const qs = generatePoetryQuestions(8);
    setQuestions(qs);
    setCurrentIdx(0);
    setSelected(null);
    setCorrect(false);
    setScore(0);
    setShowResult(false);
  }, []);

  if (questions.length === 0) {
    return <div className="text-center py-12 text-gray-400 text-xl">加载中...</div>;
  }

  if (showResult) {
    const total = questions.length;
    const percentage = Math.round((score / total) * 100);
    let emoji = '📚';
    let message = '继续加油！';
    if (percentage >= 90) { emoji = '🏆'; message = '古诗小达人！'; }
    else if (percentage >= 70) { emoji = '🌟'; message = '很棒！'; }
    else if (percentage >= 50) { emoji = '💪'; message = '不错哦！'; }

    return (
      <div className="text-center py-8 animate-slide-in-right">
        <div className="text-8xl mb-6">{emoji}</div>
        <h2 className="text-3xl font-bold text-gray-700 mb-4">答题完成！</h2>
        <div className="card-cute p-6 mb-6">
          <p className="text-2xl font-bold text-sky-500">
            答对 <span className="text-4xl">{score}</span> / {total} 题
          </p>
          <p className="text-xl text-gray-400 mt-2">{message}</p>
        </div>
        <button
          onClick={handleRestart}
          className="btn-cute-primary"
        >
          再来一轮 🔄
        </button>
      </div>
    );
  }

  return (
    <div className="animate-slide-in-right">
      {showCelebration && <CelebrationEffect active={showCelebration} type="stars" />}
      {showStar && <StarPopup show={showStar} count={2} />}

      {/* 进度条 */}
      <div className="mb-6">
        <div className="flex justify-between text-base text-gray-400 mb-2">
          <span>第 {currentIdx + 1} / {questions.length} 题</span>
          <span className="text-amber-500 font-bold">⭐ {score}</span>
        </div>
        <div className="progress-cute">
          <div
            className="progress-cute-bar"
            style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* 古诗卡片 */}
      {!showPoem && (
        <button
          onClick={() => setShowPoem(true)}
          className="card-cute-hover p-5 mb-4 w-full text-left bg-gradient-to-r from-amber-50 to-rose-50 border-amber-200"
        >
          <div className="flex items-center gap-3">
            <span className="text-4xl">📜</span>
            <div>
              <h3 className="text-lg font-bold text-amber-700">《{poems[currentIdx % poems.length].title}》</h3>
              <p className="text-sm text-gray-400">{poems[currentIdx % poems.length].author}</p>
            </div>
            <span className="ml-auto text-2xl">👀</span>
          </div>
          <p className="text-base text-gray-500 mt-2">点击先读一读古诗吧~</p>
        </button>
      )}

      {showPoem && (
        <div className="card-cute p-5 mb-4 bg-gradient-to-br from-amber-50 to-rose-50 border-amber-200">
          <h3 className="text-xl font-bold text-center text-amber-700 mb-2">
            《{poems[currentIdx % poems.length].title}》
          </h3>
          <p className="text-center text-gray-400 text-sm mb-3">{poems[currentIdx % poems.length].author}</p>
          <pre className="text-xl text-gray-700 text-center whitespace-pre-wrap leading-relaxed font-medium">
            {poems[currentIdx % poems.length].content}
          </pre>
          <p className="text-base text-gray-500 mt-4 p-3 bg-white/60 rounded-xl">
            📖 {poems[currentIdx % poems.length].translation}
          </p>
        </div>
      )}

      {/* 题目 */}
      <div className="card-cute p-5 mb-5">
        <p className="text-lg text-gray-400 mb-3">
          {currentQ.type === 'fill-blank' ? '✏️ 填空' : '💡 理解'}
        </p>
        <p className="text-xl text-gray-700 font-medium leading-relaxed">
          {currentQ.question}
        </p>
      </div>

      {/* 选项 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {currentQ.options.map(option => {
          let cls = 'option-btn';
          if (selected !== null) {
            if (option === currentQ.answer) cls += ' option-btn-correct';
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

      {/* 解释 */}
      {selected !== null && (
        <div className={`card-cute p-4 mb-4 animate-slide-in-right ${correct ? 'bg-emerald-50 border-emerald-200' : 'bg-pink-50 border-pink-200'}`}>
          <p className="text-lg text-gray-600">
            {correct ? '✨ ' : '💡 '}
            {currentQ.explanation}
          </p>
        </div>
      )}

      {/* 下一题按钮 */}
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
