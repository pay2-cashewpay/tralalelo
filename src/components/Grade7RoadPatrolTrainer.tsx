import { useState } from 'react';
import { CheckCircle2, ShieldAlert, ArrowRight, RotateCcw } from 'lucide-react';
import { ROAD_PATROL_SCENARIOS } from '../data/portalData';
import { evaluateRoadPatrolChoice } from '../utils/portalLogic';

export function Grade7RoadPatrolTrainer() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [answeredIds, setAnsweredIds] = useState<Record<string, boolean>>({});

  const scenario = ROAD_PATROL_SCENARIOS[scenarioIdx];
  const evaluation = selectedChoiceId
    ? evaluateRoadPatrolChoice(scenario, selectedChoiceId)
    : null;

  const handleSelect = (choiceId: string) => {
    setSelectedChoiceId(choiceId);
    const result = evaluateRoadPatrolChoice(scenario, choiceId);
    if (result && !answeredIds[scenario.id]) {
      setAnsweredIds((prev) => ({ ...prev, [scenario.id]: true }));
      if (result.isCorrect) {
        setScore((s) => s + result.pointsAwarded);
      }
    }
  };

  const handleNext = () => {
    setSelectedChoiceId(null);
    setScenarioIdx((prev) => (prev + 1) % ROAD_PATROL_SCENARIOS.length);
  };

  const handleReset = () => {
    setScenarioIdx(0);
    setSelectedChoiceId(null);
    setScore(0);
    setAnsweredIds({});
  };

  const signalLabel =
    scenario.signal === 'green'
      ? 'Сигнал светофора: Зелёный'
      : scenario.signal === 'yellow'
        ? 'Сигнал светофора: Жёлтый'
        : 'Сигнал светофора: Красный';

  const signalTextClass =
    scenario.signal === 'green'
      ? 'text-[#0F766E]'
      : scenario.signal === 'yellow'
        ? 'text-[#B45309]'
        : 'text-[#B91C1C]';

  return (
    <section
      aria-label="Мини-практикум Дорожный патруль"
      className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
        <div>
          <p className="text-xs font-semibold text-[#0D9488]">Встроенный практикум · 7 класс</p>
          <h3 className="text-xl font-bold text-[#0F172A] mt-1">
            Логика ветвления «Дорожный патруль»
          </h3>
          <p className="text-sm text-[#475569] mt-1">
            Выберите корректное алгоритмическое условие для безопасного прохождения перекрёстка.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium text-[#475569] tabular-nums">
          <span>
            Ситуация {scenarioIdx + 1} из {ROAD_PATROL_SCENARIOS.length}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[#0F172A]">Баллы: {score} / 30</span>
        </div>
      </div>

      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5 mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h4 className="text-base font-semibold text-[#0F172A]">{scenario.title}</h4>
          <span className={`text-xs font-semibold ${signalTextClass}`}>{signalLabel}</span>
        </div>
        <p className="text-sm text-[#334155] leading-relaxed">{scenario.situation}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {scenario.choices.map((choice) => {
          const isSelected = selectedChoiceId === choice.id;
          return (
            <button
              key={choice.id}
              type="button"
              onClick={() => handleSelect(choice.id)}
              className={`text-left p-5 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                isSelected
                  ? choice.isCorrect
                    ? 'bg-[#F0FDFA] border-[#0D9488]'
                    : 'bg-[#FEF2F2] border-[#DC2626]'
                  : 'bg-white border-[#E2E8F0] hover:border-[#94A3B8]'
              }`}
            >
              <span className="text-sm font-semibold text-[#0F172A] leading-snug">
                {choice.label}
              </span>
              <code className="block text-xs font-mono text-[#475569] bg-[#F8FAFC] px-3 py-2 rounded-lg border border-[#E2E8F0]">
                {choice.conditionCode}
              </code>
            </button>
          );
        })}
      </div>

      {evaluation && (
        <div
          role="status"
          className={`mt-5 p-4 rounded-xl border flex flex-wrap items-center justify-between gap-4 ${
            evaluation.isCorrect
              ? 'bg-[#F0FDFA] border-[#99F6E4] text-[#0F766E]'
              : 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
          }`}
        >
          <div className="flex items-start gap-3 max-w-2xl">
            {evaluation.isCorrect ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <p className="text-sm leading-relaxed">{evaluation.explanation}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Следующая ситуация</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Сбросить тренажёр Дорожный патруль"
              className="inline-flex items-center justify-center p-2 text-[#475569] hover:text-[#0F172A] bg-white border border-[#E2E8F0] rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
