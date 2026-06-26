// 暑假学习应用 - 静态数据

// ========== 语文生字数据 ==========
export interface CharacterUnit {
  id: string;
  name: string;
  emoji: string;
  characters: CharacterData[];
}

export interface CharacterData {
  hanzi: string;
  pinyin: string;
  strokes: number;
  words: string[];
  sentence: string;
}

export const characterUnits: CharacterUnit[] = [
  {
    id: 'unit-1',
    name: '春夏秋冬',
    emoji: '🌸',
    characters: [
      { hanzi: '春', pinyin: 'chūn', strokes: 9, words: ['春天', '春风', '春雨'], sentence: '春天来了，花儿开了。' },
      { hanzi: '夏', pinyin: 'xià', strokes: 10, words: ['夏天', '夏日', '盛夏'], sentence: '夏天真热啊！' },
      { hanzi: '秋', pinyin: 'qiū', strokes: 9, words: ['秋天', '秋风', '秋叶'], sentence: '秋天叶子变黄了。' },
      { hanzi: '冬', pinyin: 'dōng', strokes: 5, words: ['冬天', '冬日', '寒冬'], sentence: '冬天下雪了。' },
      { hanzi: '风', pinyin: 'fēng', strokes: 4, words: ['大风', '风雨', '风车'], sentence: '风儿轻轻吹。' },
      { hanzi: '雪', pinyin: 'xuě', strokes: 11, words: ['下雪', '雪人', '雪花'], sentence: '雪花开满了天。' },
      { hanzi: '花', pinyin: 'huā', strokes: 7, words: ['花朵', '花园', '开花'], sentence: '花儿真美丽。' },
      { hanzi: '草', pinyin: 'cǎo', strokes: 9, words: ['小草', '草地', '青草'], sentence: '小草绿绿的。' },
    ],
  },
  {
    id: 'unit-2',
    name: '姓氏歌',
    emoji: '👨‍👩‍👧‍👦',
    characters: [
      { hanzi: '姓', pinyin: 'xìng', strokes: 8, words: ['姓名', '百姓', '姓氏'], sentence: '你姓什么？' },
      { hanzi: '什', pinyin: 'shén', strokes: 4, words: ['什么', '为什么'], sentence: '你在做什么？' },
      { hanzi: '双', pinyin: 'shuāng', strokes: 4, words: ['双手', '双数', '一双'], sentence: '我有一双手。' },
      { hanzi: '国', pinyin: 'guó', strokes: 8, words: ['中国', '国家', '国旗'], sentence: '我爱中国。' },
      { hanzi: '王', pinyin: 'wáng', strokes: 4, words: ['大王', '王子', '王老师'], sentence: '王老师好！' },
      { hanzi: '方', pinyin: 'fāng', strokes: 4, words: ['方向', '方法', '远方'], sentence: '那个方向是东方。' },
    ],
  },
  {
    id: 'unit-3',
    name: '小青蛙',
    emoji: '🐸',
    characters: [
      { hanzi: '清', pinyin: 'qīng', strokes: 11, words: ['清水', '清洁', '清早'], sentence: '河水真清澈。' },
      { hanzi: '晴', pinyin: 'qíng', strokes: 12, words: ['晴天', '晴朗'], sentence: '今天是个大晴天。' },
      { hanzi: '眼', pinyin: 'yǎn', strokes: 11, words: ['眼睛', '眼光', '眼泪'], sentence: '眼睛看东西。' },
      { hanzi: '保', pinyin: 'bǎo', strokes: 9, words: ['保护', '保管', '保持'], sentence: '我们要保护小青蛙。' },
      { hanzi: '护', pinyin: 'hù', strokes: 7, words: ['保护', '护士', '爱护'], sentence: '爱护小动物。' },
      { hanzi: '事', pinyin: 'shì', strokes: 8, words: ['事情', '做事', '故事'], sentence: '这是一个好故事。' },
      { hanzi: '情', pinyin: 'qíng', strokes: 11, words: ['心情', '感情', '事情'], sentence: '今天心情真好。' },
    ],
  },
  {
    id: 'unit-4',
    name: '猜字谜',
    emoji: '❓',
    characters: [
      { hanzi: '字', pinyin: 'zì', strokes: 6, words: ['写字', '汉字', '生字'], sentence: '我会写很多字。' },
      { hanzi: '左', pinyin: 'zuǒ', strokes: 5, words: ['左手', '左边', '左右'], sentence: '我的左边是小明。' },
      { hanzi: '右', pinyin: 'yòu', strokes: 5, words: ['右手', '右边', '左右'], sentence: '右边是一棵大树。' },
      { hanzi: '红', pinyin: 'hóng', strokes: 6, words: ['红色', '红花', '红旗'], sentence: '花儿红红的。' },
      { hanzi: '动', pinyin: 'dòng', strokes: 6, words: ['动物', '运动', '动手'], sentence: '我喜欢小动物。' },
      { hanzi: '万', pinyin: 'wàn', strokes: 3, words: ['万一', '千万', '万事'], sentence: '千万要注意安全。' },
    ],
  },
  {
    id: 'unit-5',
    name: '小公鸡和小鸭子',
    emoji: '🐔',
    characters: [
      { hanzi: '他', pinyin: 'tā', strokes: 5, words: ['他们', '他的', '其他'], sentence: '他是我的好朋友。' },
      { hanzi: '河', pinyin: 'hé', strokes: 8, words: ['小河', '河水', '江河'], sentence: '小河流水哗哗响。' },
      { hanzi: '说', pinyin: 'shuō', strokes: 9, words: ['说话', '说明', '小说'], sentence: '老师说得好。' },
      { hanzi: '也', pinyin: 'yě', strokes: 3, words: ['也是', '也好', '也许'], sentence: '我也想去。' },
      { hanzi: '地', pinyin: 'dì', strokes: 6, words: ['大地', '地方', '土地'], sentence: '大地真美丽。' },
      { hanzi: '听', pinyin: 'tīng', strokes: 7, words: ['听话', '听见', '听力'], sentence: '认真听老师讲课。' },
      { hanzi: '哥', pinyin: 'gē', strokes: 10, words: ['哥哥', '大哥', '表哥'], sentence: '哥哥带我去玩。' },
    ],
  },
  {
    id: 'unit-6',
    name: '树和喜鹊',
    emoji: '🌳',
    characters: [
      { hanzi: '乐', pinyin: 'lè', strokes: 5, words: ['快乐', '欢乐', '乐园'], sentence: '大家快乐地玩耍。' },
      { hanzi: '出', pinyin: 'chū', strokes: 5, words: ['出门', '出去', '出生'], sentence: '太阳出来了。' },
      { hanzi: '读', pinyin: 'dú', strokes: 10, words: ['读书', '阅读', '朗读'], sentence: '我爱读书。' },
      { hanzi: '书', pinyin: 'shū', strokes: 4, words: ['书本', '读书', '书写'], sentence: '书是好朋友。' },
      { hanzi: '本', pinyin: 'běn', strokes: 5, words: ['本来', '本子', '一本'], sentence: '这是一个好本子。' },
      { hanzi: '平', pinyin: 'píng', strokes: 5, words: ['平安', '平时', '和平'], sentence: '平平安安回家。' },
    ],
  },
];

// ========== 数学题目生成器 ==========

export interface MathQuestion {
  id: string;
  type: 'addition' | 'subtraction' | 'mixed' | 'continuous' | 'money' | 'clock' | 'pattern';
  question: string;
  options: string[];
  answer: string;
  explanation?: string;
}

export function generateAdditionQuestion(): MathQuestion {
  const a = Math.floor(Math.random() * 80) + 10; // 10-89
  const b = Math.floor(Math.random() * (100 - a)) + 1; // ensure sum <= 100
  const answer = a + b;
  const options = generateOptions(answer);
  return {
    id: `add-${Date.now()}-${Math.random()}`,
    type: 'addition',
    question: `${a} + ${b} = ?`,
    options,
    answer: String(answer),
  };
}

export function generateSubtractionQuestion(): MathQuestion {
  const a = Math.floor(Math.random() * 80) + 20; // 20-99
  const b = Math.floor(Math.random() * (a - 1)) + 1; // 1 to a-1
  const answer = a - b;
  const options = generateOptions(answer);
  return {
    id: `sub-${Date.now()}-${Math.random()}`,
    type: 'subtraction',
    question: `${a} - ${b} = ?`,
    options,
    answer: String(answer),
  };
}

export function generateMixedQuestion(): MathQuestion {
  const rand = Math.random();
  if (rand < 0.33) {
    return generateAdditionQuestion();
  } else if (rand < 0.66) {
    return generateSubtractionQuestion();
  } else {
    return generateContinuousQuestion();
  }
}

export function generateContinuousQuestion(): MathQuestion {
  // Generate continuous addition/subtraction (连加连减) within 100
  const hasThreeNumbers = Math.random() > 0.5;
  
  if (hasThreeNumbers) {
    // Three-number continuous: a + b + c or a - b - c or a + b - c
    const pattern = Math.floor(Math.random() * 4);
    let a: number, b: number, c: number, answer: number, question: string;
    
    if (pattern === 0) {
      // a + b + c
      a = Math.floor(Math.random() * 40) + 10;
      b = Math.floor(Math.random() * 30) + 10;
      c = Math.floor(Math.random() * (100 - a - b)) + 1;
      answer = a + b + c;
      question = `${a} + ${b} + ${c} = ?`;
    } else if (pattern === 1) {
      // a - b - c
      a = Math.floor(Math.random() * 40) + 60;
      b = Math.floor(Math.random() * 20) + 10;
      c = Math.floor(Math.random() * (a - b - 1)) + 1;
      answer = a - b - c;
      question = `${a} - ${b} - ${c} = ?`;
    } else if (pattern === 2) {
      // a + b - c
      a = Math.floor(Math.random() * 40) + 20;
      b = Math.floor(Math.random() * 30) + 10;
      const sum = a + b;
      c = Math.floor(Math.random() * (sum - 1)) + 1;
      answer = sum - c;
      question = `${a} + ${b} - ${c} = ?`;
    } else {
      // a - b + c
      a = Math.floor(Math.random() * 40) + 50;
      b = Math.floor(Math.random() * 20) + 10;
      const diff = a - b;
      c = Math.floor(Math.random() * (100 - diff)) + 1;
      answer = diff + c;
      question = `${a} - ${b} + ${c} = ?`;
    }
    
    const options = generateOptions(answer);
    return {
      id: `cont-${Date.now()}-${Math.random()}`,
      type: 'continuous',
      question,
      options,
      answer: String(answer),
    };
  } else {
    // Two-number continuous with larger numbers
    const isAddition = Math.random() > 0.5;
    if (isAddition) {
      const a = Math.floor(Math.random() * 60) + 20;
      const b = Math.floor(Math.random() * (100 - a)) + 10;
      const answer = a + b;
      const options = generateOptions(answer);
      return {
        id: `cont-${Date.now()}-${Math.random()}`,
        type: 'continuous',
        question: `${a} + ${b} = ?`,
        options,
        answer: String(answer),
      };
    } else {
      const a = Math.floor(Math.random() * 60) + 40;
      const b = Math.floor(Math.random() * (a - 10)) + 10;
      const answer = a - b;
      const options = generateOptions(answer);
      return {
        id: `cont-${Date.now()}-${Math.random()}`,
        type: 'continuous',
        question: `${a} - ${b} = ?`,
        options,
        answer: String(answer),
      };
    }
  }
}

function generateOptions(correctAnswer: number): string[] {
  const options = new Set<string>();
  options.add(String(correctAnswer));
  while (options.size < 4) {
    const offset = Math.floor(Math.random() * 11) - 5; // -5 to +5
    const wrong = correctAnswer + offset;
    if (wrong !== correctAnswer && wrong >= 0 && wrong <= 100) {
      options.add(String(wrong));
    }
    // If we can't find nearby options, add random
    if (options.size < 4) {
      const rand = Math.floor(Math.random() * 101);
      if (rand !== correctAnswer) {
        options.add(String(rand));
      }
    }
  }
  return shuffleArray(Array.from(options));
}

export function generateMoneyQuestion(): MathQuestion {
  const scenarios = [
    { q: '1元 = ?角', a: '10', opts: ['5', '8', '10', '12'] },
    { q: '5角 + 5角 = ?元', a: '1', opts: ['1', '2', '5', '10'] },
    { q: '1元 - 3角 = ?角', a: '7', opts: ['3', '5', '7', '8'] },
    { q: '2角 + 8角 = ?元', a: '1', opts: ['1', '2', '8', '10'] },
    { q: '1元5角 = ?角', a: '15', opts: ['10', '12', '15', '16'] },
    { q: '10角 = ?元', a: '1', opts: ['1', '5', '10', '100'] },
    { q: '3角 + 7角 = ?元', a: '1', opts: ['1', '3', '7', '10'] },
    { q: '2元 = ?角', a: '20', opts: ['10', '12', '20', '22'] },
    { q: '1元 - 5角 = ?角', a: '5', opts: ['3', '5', '7', '9'] },
    { q: '4角 + 6角 = ?元', a: '1', opts: ['1', '4', '6', '10'] },
  ];
  const s = scenarios[Math.floor(Math.random() * scenarios.length)];
  return {
    id: `money-${Date.now()}-${Math.random()}`,
    type: 'money',
    question: s.q,
    options: shuffleArray(s.opts),
    answer: s.a,
    explanation: '人民币：1元=10角',
  };
}

export function generateClockQuestion(): MathQuestion {
  const hour = Math.floor(Math.random() * 12) + 1;
  const minute = [0, 30][Math.floor(Math.random() * 2)];
  const minuteStr = minute === 0 ? '整' : '半';
  const answer = `${hour}点${minuteStr}`;
  const options = new Set<string>();
  options.add(answer);
  while (options.size < 4) {
    const h = ((hour + Math.floor(Math.random() * 3) - 1 - 1 + 12) % 12) + 1;
    const m = [0, 30][Math.floor(Math.random() * 2)];
    const ms = m === 0 ? '整' : '半';
    options.add(`${h}点${ms}`);
  }
  const displayMinute = minute === 0 ? '00' : '30';
  return {
    id: `clock-${Date.now()}-${Math.random()}`,
    type: 'clock',
    question: `钟表显示 ${hour}:${displayMinute}，是几点？`,
    options: shuffleArray(Array.from(options)),
    answer,
    explanation: '看时针和分针的位置',
  };
}

export function generatePatternQuestion(): MathQuestion {
  const types = ['number', 'shape'] as const;
  const type = types[Math.floor(Math.random() * types.length)];

  if (type === 'number') {
    const start = Math.floor(Math.random() * 5) + 1;
    const step = Math.floor(Math.random() * 3) + 1;
    const seq: number[] = [];
    for (let i = 0; i < 4; i++) seq.push(start + step * i);
    const answer = String(start + step * 4);
    const options = generateOptions(Number(answer));
    return {
      id: `pattern-${Date.now()}-${Math.random()}`,
      type: 'pattern',
      question: `找规律：${seq.join(', ')}, ?`,
      options,
      answer,
      explanation: `每次加${step}`,
    };
  } else {
    const scenarios = [
      { q: '○□○□○? 下一个是什么？', a: '□', opts: ['○', '□', '△', '◇'] },
      { q: '△△□△△□ 下一个是什么？', a: '△', opts: ['○', '□', '△', '◇'] },
      { q: '★○★○★? 下一个是什么？', a: '○', opts: ['★', '○', '□', '△'] },
      { q: '◇○◇○◇? 下一个是什么？', a: '○', opts: ['◇', '○', '△', '★'] },
      { q: '□□○□□○ 下一个是什么？', a: '□', opts: ['○', '□', '△', '★'] },
    ];
    const s = scenarios[Math.floor(Math.random() * scenarios.length)];
    return {
      id: `pattern-${Date.now()}-${Math.random()}`,
      type: 'pattern',
      question: s.q,
      options: shuffleArray(s.opts),
      answer: s.a,
      explanation: '观察规律，交替出现',
    };
  }
}

export function generateMathQuestions(type: MathQuestion['type'], count: number = 10): MathQuestion[] {
  const generators: Record<string, () => MathQuestion> = {
    addition: generateAdditionQuestion,
    subtraction: generateSubtractionQuestion,
    mixed: generateMixedQuestion,
    continuous: generateContinuousQuestion,
    money: generateMoneyQuestion,
    clock: generateClockQuestion,
    pattern: generatePatternQuestion,
  };
  const gen = generators[type] || generateMixedQuestion;
  return Array.from({ length: count }, () => gen());
}

// ========== 成就系统 ==========
export interface Achievement {
  id: string;
  name: string;
  emoji: string;
  description: string;
  condition: (state: AppUserState) => boolean;
}

export const achievements: Achievement[] = [
  { id: 'streak-3', name: '三日坚持', emoji: '🔥', description: '连续学习3天', condition: (s) => s.streakDays >= 3 },
  { id: 'streak-7', name: '一周达人', emoji: '💪', description: '连续学习7天', condition: (s) => s.streakDays >= 7 },
  { id: 'streak-14', name: '两周冠军', emoji: '👑', description: '连续学习14天', condition: (s) => s.streakDays >= 14 },
  { id: 'streak-30', name: '暑假王者', emoji: '🏆', description: '连续学习30天', condition: (s) => s.streakDays >= 30 },
  { id: 'stars-10', name: '小星星', emoji: '⭐', description: '累计获得10颗星星', condition: (s) => s.totalStars >= 10 },
  { id: 'stars-50', name: '星星收藏家', emoji: '🌟', description: '累计获得50颗星星', condition: (s) => s.totalStars >= 50 },
  { id: 'stars-100', name: '超级星光', emoji: '💫', description: '累计获得100颗星星', condition: (s) => s.totalStars >= 100 },
  { id: 'chars-20', name: '识字小能手', emoji: '📚', description: '复习20个生字', condition: (s) => s.charactersReviewed >= 20 },
  { id: 'chars-50', name: '生字达人', emoji: '🎓', description: '复习50个生字', condition: (s) => s.charactersReviewed >= 50 },
  { id: 'math-20', name: '数学小能手', emoji: '🔢', description: '完成20道数学题', condition: (s) => s.mathProblemsSolved >= 20 },
  { id: 'math-50', name: '数学高手', emoji: '🧮', description: '完成50道数学题', condition: (s) => s.mathProblemsSolved >= 50 },
  { id: 'math-100', name: '数学天才', emoji: '🤓', description: '完成100道数学题', condition: (s) => s.mathProblemsSolved >= 100 },
  { id: 'reading-5', name: '小书虫', emoji: '📖', description: '阅读打卡5天', condition: (s) => s.readingDays >= 5 },
  { id: 'reading-10', name: '阅读达人', emoji: '📕', description: '阅读打卡10天', condition: (s) => s.readingDays >= 10 },
  { id: 'quiz-perfect', name: '满分闯关', emoji: '🎯', description: '一次闯关全对', condition: (s) => s.perfectQuizzes >= 1 },
];

// ========== 暑假计划模板 ==========
export const defaultSchedule: DaySchedule[] = [
  { day: '周一', slots: [{ time: '上午', tasks: ['语文生字复习'] }, { time: '下午', tasks: [] }, { time: '晚上', tasks: ['阅读打卡30分钟'] }] },
  { day: '周二', slots: [{ time: '上午', tasks: [] }, { time: '下午', tasks: ['数学口算练习'] }, { time: '晚上', tasks: ['阅读打卡30分钟'] }] },
  { day: '周三', slots: [{ time: '上午', tasks: ['语文生字复习'] }, { time: '下午', tasks: [] }, { time: '晚上', tasks: ['阅读打卡30分钟'] }] },
  { day: '周四', slots: [{ time: '上午', tasks: [] }, { time: '下午', tasks: ['数学口算练习'] }, { time: '晚上', tasks: ['阅读打卡30分钟'] }] },
  { day: '周五', slots: [{ time: '上午', tasks: ['语文生字闯关'] }, { time: '下午', tasks: [] }, { time: '晚上', tasks: ['阅读打卡30分钟'] }] },
  { day: '周六', slots: [{ time: '上午', tasks: ['趣味数学'] }, { time: '下午', tasks: [] }, { time: '晚上', tasks: ['自由阅读'] }] },
  { day: '周日', slots: [{ time: '上午', tasks: [] }, { time: '下午', tasks: [] }, { time: '晚上', tasks: ['总结与奖励'] }] },
];

// ========== 工具函数 ==========
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export type DaySlotTime = '上午' | '下午' | '晚上';

export interface DaySlot {
  time: DaySlotTime;
  tasks: string[];
}

export interface DaySchedule {
  day: string;
  slots: DaySlot[];
}

export interface ReadingRecord {
  date: string;
  bookName: string;
  duration: number;
  notes: string;
}

export interface AppUserState {
  totalStars: number;
  streakDays: number;
  lastStudyDate: string;
  todayTasksCompleted: string[];
  chineseReviewDate: string; // 最后一次语文复习日期
  mathPracticeDate: string;  // 最后一次数学练习日期
  charactersReviewed: number;
  reviewedCharacterIds: string[];
  mathProblemsSolved: number;
  correctMathProblems: number;
  readingDays: number;
  readingRecords: ReadingRecord[];
  unlockedAchievements: string[];
  perfectQuizzes: number;
  schedule: DaySchedule[];
}
