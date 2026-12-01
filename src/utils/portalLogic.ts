export type QaCategory =
  | 'Все темы'
  | 'Уроки и ДЗ'
  | 'Проекты 6–7 класс'
  | 'Программирование'
  | 'Олимпиады'
  | 'Технические вопросы';

export interface QaItem {
  id: string;
  author: string;
  gradeOrRole: string;
  category: Exclude<QaCategory, 'Все темы'>;
  question: string;
  answer: string | null;
  createdAt: string;
  answeredAt: string | null;
}

export interface QaSubmissionInput {
  author: string;
  gradeOrRole: string;
  category: Exclude<QaCategory, 'Все темы'>;
  question: string;
}

export interface QaValidationResult {
  valid: boolean;
  errors: {
    author?: string;
    gradeOrRole?: string;
    question?: string;
  };
}

export function validateQaSubmission(input: QaSubmissionInput): QaValidationResult {
  const errors: QaValidationResult['errors'] = {};
  const author = input.author.trim();
  const gradeOrRole = input.gradeOrRole.trim();
  const question = input.question.trim();

  if (author.length < 2) {
    errors.author = 'Укажите ваше имя (минимум 2 символа).';
  }
  if (gradeOrRole.length < 2) {
    errors.gradeOrRole = 'Укажите класс или роль (например: «6 «А» класс» или «Родитель»).';
  }
  if (question.length < 10) {
    errors.question = 'Опишите вопрос подробнее (минимум 10 символов).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createQaItem(input: QaSubmissionInput, nowIso: string): QaItem {
  const numericId = Math.abs(
    Array.from(nowIso + input.question).reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) | 0, 7)
  );
  return {
    id: `qa-${numericId}-${nowIso.slice(-5).replace(/[^0-9a-z]/gi, '')}`,
    author: input.author.trim(),
    gradeOrRole: input.gradeOrRole.trim(),
    category: input.category,
    question: input.question.trim(),
    answer: null,
    createdAt: nowIso,
    answeredAt: null,
  };
}

export function addTeacherAnswer(
  items: QaItem[],
  id: string,
  answerText: string,
  nowIso: string
): QaItem[] {
  const cleaned = answerText.trim();
  if (!cleaned) return items;
  return items.map((item) =>
    item.id === id
      ? {
          ...item,
          answer: cleaned,
          answeredAt: nowIso,
        }
      : item
  );
}

export function filterQaItems(
  items: QaItem[],
  category: QaCategory,
  searchQuery: string
): QaItem[] {
  const q = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'Все темы' || item.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    const haystack = [item.question, item.answer ?? '', item.author, item.gradeOrRole, item.category]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

// --- Grade 6: Robot Algorithm Executor ("Алгоритмы и исполнители") ---

export type RobotCommand = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface GridPoint {
  x: number;
  y: number;
}

export interface RobotRunResult {
  path: GridPoint[];
  finalPos: GridPoint;
  hitWall: boolean;
  outOfBounds: boolean;
  reachedGoal: boolean;
  stepsExecuted: number;
}

export function executeRobotCommands(
  gridSize: number,
  start: GridPoint,
  walls: GridPoint[],
  goal: GridPoint,
  commands: RobotCommand[]
): RobotRunResult {
  const wallSet = new Set(walls.map((w) => `${w.x},${w.y}`));
  const path: GridPoint[] = [{ ...start }];
  let current: GridPoint = { ...start };
  let hitWall = false;
  let outOfBounds = false;
  let stepsExecuted = 0;

  for (const cmd of commands) {
    let nextX = current.x;
    let nextY = current.y;

    if (cmd === 'UP') nextY -= 1;
    if (cmd === 'DOWN') nextY += 1;
    if (cmd === 'LEFT') nextX -= 1;
    if (cmd === 'RIGHT') nextX += 1;

    if (nextX < 0 || nextY < 0 || nextX >= gridSize || nextY >= gridSize) {
      outOfBounds = true;
      break;
    }

    if (wallSet.has(`${nextX},${nextY}`)) {
      hitWall = true;
      break;
    }

    current = { x: nextX, y: nextY };
    path.push(current);
    stepsExecuted += 1;

    if (current.x === goal.x && current.y === goal.y) {
      break;
    }
  }

  return {
    path,
    finalPos: current,
    hitWall,
    outOfBounds,
    reachedGoal: current.x === goal.x && current.y === goal.y,
    stepsExecuted,
  };
}

// --- Grade 7: Road Patrol Branching Trainer ("Дорожный патруль") ---

export interface RoadScenarioChoice {
  id: string;
  label: string;
  conditionCode: string;
  isCorrect: boolean;
  explanation: string;
}

export interface RoadScenario {
  id: string;
  title: string;
  situation: string;
  signal: 'green' | 'yellow' | 'red';
  choices: RoadScenarioChoice[];
}

export interface RoadEvaluation {
  isCorrect: boolean;
  explanation: string;
  pointsAwarded: number;
}

export function evaluateRoadPatrolChoice(
  scenario: RoadScenario,
  choiceId: string
): RoadEvaluation | null {
  const found = scenario.choices.find((c) => c.id === choiceId);
  if (!found) return null;
  return {
    isCorrect: found.isCorrect,
    explanation: found.explanation,
    pointsAwarded: found.isCorrect ? 10 : 0,
  };
}

// --- Informatics Rebus & Crossword Answer Checker ---

export function normalizeRussianAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/\s+/g, ' ');
}

export function checkInformaticsAnswer(userInput: string, acceptedAnswers: string[]): boolean {
  const normalized = normalizeRussianAnswer(userInput);
  if (!normalized) return false;
  return acceptedAnswers.some((ans) => normalizeRussianAnswer(ans) === normalized);
}
