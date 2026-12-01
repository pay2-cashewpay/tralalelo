import { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Flag,
  Play,
  RotateCcw,
  Trash2,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { ROBOT_LEVEL } from '../data/portalData';
import { executeRobotCommands, type RobotCommand } from '../utils/portalLogic';

const CMD_LABELS: Record<RobotCommand, string> = {
  UP: 'вверх()',
  DOWN: 'вниз()',
  LEFT: 'влево()',
  RIGHT: 'вправо()',
};

const HINT_SOLUTION: RobotCommand[] = [
  'DOWN',
  'DOWN',
  'RIGHT',
  'RIGHT',
  'UP',
  'UP',
  'RIGHT',
  'RIGHT',
  'DOWN',
  'DOWN',
  'DOWN',
];

export function Grade6AlgorithmsSandbox() {
  const [commands, setCommands] = useState<RobotCommand[]>(['DOWN', 'DOWN', 'RIGHT', 'RIGHT']);
  const [hasExecuted, setHasExecuted] = useState(false);

  const runResult = hasExecuted
    ? executeRobotCommands(
        ROBOT_LEVEL.gridSize,
        ROBOT_LEVEL.start,
        ROBOT_LEVEL.walls,
        ROBOT_LEVEL.goal,
        commands
      )
    : null;

  const currentPos = runResult ? runResult.finalPos : ROBOT_LEVEL.start;
  const visitedSet = new Set(runResult ? runResult.path.map((p) => `${p.x},${p.y}`) : ['0,0']);
  const wallSet = new Set(ROBOT_LEVEL.walls.map((w) => `${w.x},${w.y}`));

  const addCommand = (cmd: RobotCommand) => {
    if (commands.length >= 16) return;
    setCommands((prev) => [...prev, cmd]);
    setHasExecuted(false);
  };

  const handleRun = () => {
    setHasExecuted(true);
  };

  const handleReset = () => {
    setCommands([]);
    setHasExecuted(false);
  };

  const handleLoadSolution = () => {
    setCommands(HINT_SOLUTION);
    setHasExecuted(true);
  };

  return (
    <section
      aria-label="Мини-практикум Исполнитель Робот"
      className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
        <div>
          <p className="text-xs font-semibold text-[#2563EB]">Встроенный практикум · 6 класс</p>
          <h3 className="text-xl font-bold text-[#0F172A] mt-1">
            Тренажёр «Исполнитель Робот»
          </h3>
          <p className="text-sm text-[#475569] mt-1">
            Соберите последовательность команд СКИ, чтобы провести Робота от старта до флажка, обходя препятствия.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLoadSolution}
          className="text-xs font-medium text-[#2563EB] hover:text-[#1D4ED8] underline underline-offset-4 cursor-pointer whitespace-nowrap"
        >
          Показать пример решения
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive 5x5 grid */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div
            data-testid="robot-grid"
            className="grid grid-cols-5 gap-2 p-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl w-full max-w-[300px]"
          >
            {Array.from({ length: ROBOT_LEVEL.gridSize * ROBOT_LEVEL.gridSize }).map((_, idx) => {
              const x = idx % ROBOT_LEVEL.gridSize;
              const y = Math.floor(idx / ROBOT_LEVEL.gridSize);
              const key = `${x},${y}`;
              const isWall = wallSet.has(key);
              const isRobot = currentPos.x === x && currentPos.y === y;
              const isGoal = ROBOT_LEVEL.goal.x === x && ROBOT_LEVEL.goal.y === y;
              const isVisited = visitedSet.has(key);

              return (
                <div
                  key={key}
                  aria-label={`Клетка ${x + 1}, ${y + 1}${isWall ? ', стена' : ''}${isRobot ? ', робот' : ''}${isGoal ? ', цель' : ''}`}
                  className={`aspect-square rounded-lg flex items-center justify-center text-xs font-mono transition-colors ${
                    isWall
                      ? 'bg-[#CBD5E1] text-[#475569]'
                      : isRobot
                        ? 'bg-[#2563EB] text-white font-semibold'
                        : isGoal
                          ? 'bg-[#CCFBF1] border border-[#0D9488] text-[#0F766E]'
                          : isVisited
                            ? 'bg-[#DBEAFE] text-[#1E40AF]'
                            : 'bg-white border border-[#E2E8F0] text-[#94A3B8]'
                  }`}
                >
                  {isRobot ? (
                    'R'
                  ) : isGoal ? (
                    <Flag className="w-4 h-4" aria-hidden="true" />
                  ) : isWall ? (
                    '■'
                  ) : (
                    ''
                  )}
                </div>
              );
            })}
          </div>
          <p className="text-xs text-[#64748B] mt-3 tabular-nums">
            Позиция: ({currentPos.x + 1}, {currentPos.y + 1}) · Команд: {commands.length} / 16
          </p>
          <p className="text-[11px] text-[#64748B] mt-1">
            R — Робот · Флажок — Цель · ■ — Препятствие
          </p>
        </div>

        {/* Right: Command builder */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#475569] mb-2.5">
              Система команд исполнителя (нажмите, чтобы добавить шаг)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => addCommand('UP')}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[#0F172A] bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] hover:border-[#BFDBFE] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowUp className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>Вверх</span>
              </button>
              <button
                type="button"
                onClick={() => addCommand('DOWN')}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[#0F172A] bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] hover:border-[#BFDBFE] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowDown className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>Вниз</span>
              </button>
              <button
                type="button"
                onClick={() => addCommand('LEFT')}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[#0F172A] bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] hover:border-[#BFDBFE] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>Влево</span>
              </button>
              <button
                type="button"
                onClick={() => addCommand('RIGHT')}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[#0F172A] bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] hover:border-[#BFDBFE] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowRight className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>Вправо</span>
              </button>
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 min-h-[84px]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#64748B]">Текущий алгоритм</span>
              {commands.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setCommands((prev) => prev.slice(0, -1));
                    setHasExecuted(false);
                  }}
                  className="inline-flex items-center gap-1 text-xs text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Убрать последний</span>
                </button>
              )}
            </div>
            {commands.length === 0 ? (
              <p className="text-xs text-[#94A3B8] font-mono">
                Алгоритм пуст — добавьте команды кнопками выше.
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5 font-mono text-xs text-[#1E293B]">
                {commands.map((cmd, idx) => (
                  <span
                    key={`${cmd}-${idx}`}
                    className="px-2 py-1 bg-white border border-[#E2E8F0] rounded-md tabular-nums"
                  >
                    {idx + 1}. {CMD_LABELS[cmd]}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRun}
              disabled={commands.length === 0}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#CBD5E1] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>Выполнить алгоритм</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#334155] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Сбросить</span>
            </button>
          </div>

          {runResult && (
            <div
              role="status"
              className={`p-4 rounded-xl border text-sm flex items-start gap-3 ${
                runResult.reachedGoal
                  ? 'bg-[#F0FDFA] border-[#99F6E4] text-[#0F766E]'
                  : runResult.hitWall || runResult.outOfBounds
                    ? 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                    : 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1E40AF]'
              }`}
            >
              {runResult.reachedGoal ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div>
                <p className="font-semibold">
                  {runResult.reachedGoal
                    ? `Цель достигнута за ${runResult.stepsExecuted} шагов!`
                    : runResult.hitWall
                      ? 'Исполнитель столкнулся с препятствием.'
                      : runResult.outOfBounds
                        ? 'Исполнитель вышел за границы поля.'
                        : 'Алгоритм завершён, но цель ещё не достигнута.'}
                </p>
                <p className="text-xs mt-0.5 opacity-90">
                  {runResult.reachedGoal
                    ? 'Отличная работа! Попробуйте теперь более сложные уровни на основном сайте «Алгоритмы и исполнители».'
                    : 'Скорректируйте последовательность команд и запустите проверку ещё раз.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
