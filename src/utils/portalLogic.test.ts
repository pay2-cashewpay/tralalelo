import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addTeacherAnswer,
  checkInformaticsAnswer,
  createQaItem,
  evaluateRoadPatrolChoice,
  executeRobotCommands,
  filterQaItems,
  validateQaSubmission,
  type QaItem,
  type RoadScenario,
} from './portalLogic';

test('validateQaSubmission catches empty or too-short fields', () => {
  const invalid = validateQaSubmission({
    author: 'А',
    gradeOrRole: '',
    category: 'Уроки и ДЗ',
    question: 'Коротко',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.author);
  assert.ok(invalid.errors.gradeOrRole);
  assert.ok(invalid.errors.question);

  const valid = validateQaSubmission({
    author: 'Максим',
    gradeOrRole: '6 «А» класс',
    category: 'Проекты 6–7 класс',
    question: 'Как правильно сохранить алгоритм в тренажёре для 6 класса?',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('createQaItem, addTeacherAnswer, and filterQaItems manage Q&A state cleanly', () => {
  const created = createQaItem(
    {
      author: 'Елена',
      gradeOrRole: '7 «Б» класс',
      category: 'Проекты 6–7 класс',
      question: 'Где открыть тренажёр «Дорожный патруль» к следующему уроку?',
    },
    '2026-11-27T10:00:00.000Z'
  );
  assert.equal(created.answer, null);
  assert.equal(created.author, 'Елена');

  const list: QaItem[] = [created];
  const answered = addTeacherAnswer(
    list,
    created.id,
    'Он доступен во вкладке «7 класс» в разделах «Учащимся» и «Видеоуроки».',
    '2026-11-27T10:15:00.000Z'
  );
  assert.equal(
    answered[0].answer,
    'Он доступен во вкладке «7 класс» в разделах «Учащимся» и «Видеоуроки».'
  );

  const byCategory = filterQaItems(answered, 'Проекты 6–7 класс', '');
  assert.equal(byCategory.length, 1);

  const wrongCategory = filterQaItems(answered, 'Олимпиады', '');
  assert.equal(wrongCategory.length, 0);

  const byQuery = filterQaItems(answered, 'Все темы', 'дорожный патруль');
  assert.equal(byQuery.length, 1);
});

test('executeRobotCommands solves a 5x5 maze and detects wall collisions', () => {
  const walls = [
    { x: 1, y: 0 },
    { x: 1, y: 1 },
  ];
  const success = executeRobotCommands(
    5,
    { x: 0, y: 0 },
    walls,
    { x: 2, y: 2 },
    ['DOWN', 'DOWN', 'RIGHT', 'RIGHT']
  );
  assert.equal(success.reachedGoal, true);
  assert.equal(success.hitWall, false);
  assert.equal(success.stepsExecuted, 4);
  assert.deepEqual(success.finalPos, { x: 2, y: 2 });

  const crashed = executeRobotCommands(5, { x: 0, y: 0 }, walls, { x: 2, y: 2 }, ['RIGHT']);
  assert.equal(crashed.hitWall, true);
  assert.equal(crashed.reachedGoal, false);
  assert.deepEqual(crashed.finalPos, { x: 0, y: 0 });
});

test('evaluateRoadPatrolChoice scores correct and incorrect choices accurately', () => {
  const scenario: RoadScenario = {
    id: 's1',
    title: 'Перекрёсток со светофором',
    situation: 'Горит мигающий жёлтый, машина приближается.',
    signal: 'yellow',
    choices: [
      {
        id: 'stop',
        label: 'Остановиться и дождаться зелёного',
        conditionCode: 'если (сигнал != "зелёный") то ждать()',
        isCorrect: true,
        explanation: 'Верно! Выходить на переход можно только на уверенный зелёный сигнал.',
      },
      {
        id: 'run',
        label: 'Перебежать дорогу',
        conditionCode: 'идти_быстро()',
        isCorrect: false,
        explanation: 'Опасно! Перебегать дорогу на жёлтый сигнал запрещено.',
      },
    ],
  };

  const good = evaluateRoadPatrolChoice(scenario, 'stop');
  assert.equal(good?.isCorrect, true);
  assert.equal(good?.pointsAwarded, 10);

  const bad = evaluateRoadPatrolChoice(scenario, 'run');
  assert.equal(bad?.isCorrect, false);
  assert.equal(bad?.pointsAwarded, 0);
});

test('checkInformaticsAnswer normalizes Russian case and ё/е variations', () => {
  assert.equal(checkInformaticsAnswer('  Компьютер ', ['компьютер']), true);
  assert.equal(checkInformaticsAnswer('Алгоритм', ['алгоритм']), true);
  assert.equal(checkInformaticsAnswer('Жёсткий диск', ['жесткий диск']), true);
  assert.equal(checkInformaticsAnswer('монитор', ['клавиатура']), false);
});
