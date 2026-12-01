import { useState } from 'react';
import { CheckCircle2, XCircle, ExternalLink, BookOpen, Cpu, Compass, Trophy } from 'lucide-react';
import {
  CROSSWORD_CLUES,
  GRADES_CURRICULUM,
  INFORMATICS_REBUSES,
  type GradeLevel,
  type StudentResourceTab,
} from '../data/portalData';
import { checkInformaticsAnswer } from '../utils/portalLogic';
import { FeaturedProjectCard } from './FeaturedProjectCard';
import { Grade6AlgorithmsSandbox } from './Grade6AlgorithmsSandbox';
import { Grade7RoadPatrolTrainer } from './Grade7RoadPatrolTrainer';

interface StudentsSectionProps {
  selectedGrade: GradeLevel;
  onSelectGrade: (grade: GradeLevel) => void;
  activeSubTab: StudentResourceTab;
  onSelectSubTab: (tab: StudentResourceTab) => void;
  onOpenQa: () => void;
}

const GRADES: GradeLevel[] = [6, 7, 8, 9, 10, 11];

const RESOURCE_TABS: { id: StudentResourceTab; label: string }[] = [
  { id: 'grades', label: 'По классам (6–11)' },
  { id: 'olympiads', label: 'Олимпиады и конкурсы' },
  { id: 'scratch', label: 'Scratch' },
  { id: 'tinkercad', label: 'Tinkercad' },
  { id: 'ebooks', label: 'Электронные приложения' },
  { id: 'crosswords', label: 'Кроссворды' },
  { id: 'rebuses', label: 'Ребусы' },
];

export function StudentsSection({
  selectedGrade,
  onSelectGrade,
  activeSubTab,
  onSelectSubTab,
  onOpenQa,
}: StudentsSectionProps) {
  const [rebusInputs, setRebusInputs] = useState<Record<string, string>>({});
  const [rebusStatus, setRebusStatus] = useState<Record<string, 'correct' | 'wrong' | null>>({});

  const [cwInputs, setCwInputs] = useState<Record<string, string>>({});
  const [cwStatus, setCwStatus] = useState<Record<string, 'correct' | 'wrong' | null>>({});

  const curriculum = GRADES_CURRICULUM[selectedGrade];

  const handleCheckRebus = (id: string, accepted: string[]) => {
    const val = rebusInputs[id] ?? '';
    setRebusStatus((prev) => ({
      ...prev,
      [id]: checkInformaticsAnswer(val, accepted) ? 'correct' : 'wrong',
    }));
  };

  const handleCheckCrossword = (id: string, accepted: string[]) => {
    const val = cwInputs[id] ?? '';
    setCwStatus((prev) => ({
      ...prev,
      [id]: checkInformaticsAnswer(val, accepted) ? 'correct' : 'wrong',
    }));
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#2563EB]">Учебные материалы и практикумы</p>
        <h1 className="text-3xl font-bold text-[#0F172A] mt-1 tracking-tight">Учащимся</h1>
        <p className="text-[15px] text-[#475569] mt-2 max-w-3xl leading-relaxed">
          Выберите класс, чтобы открыть интерактивные проекты и конспекты уроков, или перейдите к дополнительным разделам подготовки: олимпиадам, Scratch, Tinkercad, кроссвордам и ребусам.
        </p>
      </div>

      {/* Sub-navigation matching informatics.guo.by/uchaschimsya */}
      <div
        role="tablist"
        aria-label="Разделы для учащихся"
        className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EEF2F7] rounded-xl"
      >
        {RESOURCE_TABS.map((tab) => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectSubTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeSubTab === 'grades' && (
        <div className="space-y-8">
          {/* Grade selector */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
            <div role="tablist" aria-label="Выбор класса" className="flex flex-wrap items-center gap-2">
              {GRADES.map((grade) => {
                const isSelected = selectedGrade === grade;
                return (
                  <button
                    key={grade}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectGrade(grade)}
                    className={`px-4 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                      isSelected
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-white border border-[#E2E8F0] text-[#334155] hover:border-[#94A3B8]'
                    }`}
                  >
                    {grade} класс
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-[#64748B] tabular-nums">{curriculum.hoursPerWeek}</span>
          </div>

          {/* Grade overview */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
            <h2 className="text-xl font-bold text-[#0F172A]">{curriculum.title}</h2>
            <p className="text-[15px] text-[#475569] mt-2 leading-relaxed max-w-3xl">
              {curriculum.overview}
            </p>
          </div>

          {/* Featured student site for Grade 6 or Grade 7 */}
          {curriculum.featuredProject && (
            <FeaturedProjectCard
              project={curriculum.featuredProject}
              accentTone={selectedGrade === 6 ? 'blue' : 'teal'}
            />
          )}

          {/* Built-in interactive companions for Grade 6 and Grade 7 */}
          {selectedGrade === 6 && <Grade6AlgorithmsSandbox />}
          {selectedGrade === 7 && <Grade7RoadPatrolTrainer />}

          {/* Curriculum topics list */}
          <div>
            <h3 className="text-lg font-bold text-[#0F172A] mb-4">
              Ключевые темы и задания · {selectedGrade} класс
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {curriculum.lessons.map((lesson) => (
                <article
                  key={lesson.id}
                  className="bg-white border border-[#E2E8F0] rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#64748B] tabular-nums">
                      <span className="font-semibold text-[#2563EB]">{lesson.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{lesson.duration}</span>
                    </div>
                    <h4 className="text-base font-bold text-[#0F172A] mt-1.5">{lesson.title}</h4>
                    <p className="text-sm text-[#475569] mt-2 leading-relaxed">{lesson.summary}</p>
                  </div>
                  <div className="pt-3 border-t border-[#F1F5F9]">
                    <p className="text-xs font-semibold text-[#334155]">Практическое задание</p>
                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                      {lesson.practiceTask}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'olympiads' && (
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0F172A]">
                Подготовка к олимпиадам и конкурсам
              </h2>
              <p className="text-sm text-[#475569] mt-1 leading-relaxed max-w-2xl">
                Пошаговая программа подготовки к школьному, районному и областному этапам олимпиады по информатике, а также к конкурсам цифровых проектов.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            {[
              {
                step: '01. Базовые алгоритмы',
                text: 'Линейные вычисления, условные операторы, циклы, обработка цифр числа и массивов на Python и C++.',
              },
              {
                step: '02. Сортировки и поиск',
                text: 'Быстрая сортировка, бинарный поиск по ответу, два указателя и оценка асимптотической сложности O(N log N).',
              },
              {
                step: '03. Графы и динамика',
                text: 'Поиск в глубину и ширину (DFS / BFS), кратчайшие пути и классические задачи динамического программирования.',
              },
            ].map((item) => (
              <div key={item.step} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5">
                <h3 className="text-sm font-bold text-[#0F172A]">{item.step}</h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#F1F5F9]">
            <p className="text-sm text-[#475569]">
              Факультатив по олимпиадному программированию: каждый четверг, 15:00 · каб. 204.
            </p>
            <button
              type="button"
              onClick={onOpenQa}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              Записаться через «Вопросы и ответы»
            </button>
          </div>
        </div>
      )}

      {activeSubTab === 'scratch' && (
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#FFFBEB] text-[#D97706] flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0F172A]">Визуальное программирование в Scratch</h2>
              <p className="text-sm text-[#475569] mt-1 leading-relaxed max-w-2xl">
                Идеальная среда для 6–7 классов: собирайте программы из цветных логических блоков, создавайте анимации, лабиринты и обучающие викторины.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl">
              <h3 className="text-sm font-bold text-[#0F172A]">Проект 1 · Лабиринт для спрайта</h3>
              <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
                Управление персонажем стрелками клавиатуры, проверка касания цвета стен и подсчёт собранных бонусов с помощью переменной.
              </p>
            </div>
            <div className="p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl">
              <h3 className="text-sm font-bold text-[#0F172A]">Проект 2 · Интерактивная открытка</h3>
              <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
                События по клику, смена костюмов и фонов, синхронизация диалогов через передачу сообщений.
              </p>
            </div>
          </div>

          <a
            href="https://scratch.mit.edu/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors whitespace-nowrap"
          >
            <span>Открыть онлайн-среду Scratch</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      )}

      {activeSubTab === 'tinkercad' && (
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center shrink-0">
              <Cpu className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0F172A]">3D-моделирование и схемотехника в Tinkercad</h2>
              <p className="text-sm text-[#475569] mt-1 leading-relaxed max-w-2xl">
                Браузерная лаборатория для создания 3D-деталей под печать на школьном 3D-принтере и моделирования электронных схем Arduino без риска сжечь детали.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl">
              <h3 className="text-sm font-bold text-[#0F172A]">Модуль 3D Design</h3>
              <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
                Объединение и вычитание геометрических тел, точное выравнивание по миллиметровой сетке, экспорт в формат STL.
              </p>
            </div>
            <div className="p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl">
              <h3 className="text-sm font-bold text-[#0F172A]">Модуль Circuits (Arduino)</h3>
              <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
                Сборка умного светофора на светодиодах и резисторах с написанием алгоритма переключения сигналов.
              </p>
            </div>
          </div>

          <a
            href="https://www.tinkercad.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-xl transition-colors whitespace-nowrap"
          >
            <span>Перейти в Tinkercad</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      )}

      {activeSubTab === 'ebooks' && (
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0F172A]">
                Электронные приложения к учебным пособиям
              </h2>
              <p className="text-sm text-[#475569] mt-1 leading-relaxed max-w-2xl">
                Подборка официальных электронных учебников, практикумов и заготовок файлов к урокам информатики для 6–11 классов.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#F1F5F9] border border-[#E2E8F0] rounded-xl overflow-hidden">
            {[
              {
                grade: '6 класс',
                title: 'Учебное пособие и практикум по алгоритмизации',
                note: 'Включает интерактивный сайт «Алгоритмы и исполнители»',
                actionGrade: 6 as GradeLevel,
              },
              {
                grade: '7 класс',
                title: 'Электронные материалы по ветвлению и безопасности',
                note: 'Включает интерактивный сайт «Дорожный патруль»',
                actionGrade: 7 as GradeLevel,
              },
              {
                grade: '8–9 классы',
                title: 'Сборник задач по массивам, таблицам и HTML/CSS',
                note: 'Файлы заготовок и проверочные тесты',
                actionGrade: 8 as GradeLevel,
              },
              {
                grade: '10–11 классы',
                title: 'Практикум по базам данных, логике и сетям',
                note: 'Материалы к выпускным проектам',
                actionGrade: 10 as GradeLevel,
              },
            ].map((row) => (
              <div
                key={row.grade}
                className="p-4 sm:p-5 bg-white flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-semibold text-[#2563EB]">{row.grade}</p>
                  <p className="text-sm font-semibold text-[#0F172A] mt-0.5">{row.title}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{row.note}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSelectGrade(row.actionGrade);
                    onSelectSubTab('grades');
                  }}
                  className="px-3.5 py-2 text-xs font-semibold text-[#1E3A8A] bg-[#EFF6FF] hover:bg-[#DBEAFE] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Открыть материалы
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === 'crosswords' && (
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-[#0F172A]">Интерактивный кроссворд по информатике</h2>
            <p className="text-sm text-[#475569] mt-1">
              Введите термины школьного курса информатики и проверьте свои знания мгновенно.
            </p>
          </div>

          <div className="space-y-4">
            {CROSSWORD_CLUES.map((clue) => {
              const status = cwStatus[clue.id];
              return (
                <div
                  key={clue.id}
                  className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-[#2563EB] tabular-nums">
                      Вопрос {clue.number} · {clue.length} букв
                    </p>
                    <p className="text-sm font-medium text-[#0F172A] mt-1">{clue.question}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <input
                      type="text"
                      value={cwInputs[clue.id] ?? ''}
                      onChange={(e) => {
                        setCwInputs((prev) => ({ ...prev, [clue.id]: e.target.value }));
                        setCwStatus((prev) => ({ ...prev, [clue.id]: null }));
                      }}
                      placeholder="Ваш ответ"
                      aria-label={`Ответ на вопрос кроссворда ${clue.number}`}
                      className="w-36 px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg focus:border-[#2563EB]"
                    />
                    <button
                      type="button"
                      onClick={() => handleCheckCrossword(clue.id, clue.acceptedAnswers)}
                      className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Проверить
                    </button>
                    {status === 'correct' && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E]">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Верно</span>
                      </span>
                    )}
                    {status === 'wrong' && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C]">
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Ещё раз</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeSubTab === 'rebuses' && (
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-[#0F172A]">Ребусы по информатике</h2>
            <p className="text-sm text-[#475569] mt-1">
              Разгадайте зашифрованные компьютерные термины и проверьте ответ.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INFORMATICS_REBUSES.map((reb) => {
              const status = rebusStatus[reb.id];
              return (
                <div
                  key={reb.id}
                  className="p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="px-4 py-3 bg-white border border-[#E2E8F0] rounded-lg font-mono text-sm font-semibold text-[#1E3A8A] text-center">
                      {reb.clueVisual}
                    </div>
                    <p className="text-xs text-[#64748B] mt-3 leading-relaxed">
                      Подсказка: {reb.hint}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={rebusInputs[reb.id] ?? ''}
                        onChange={(e) => {
                          setRebusInputs((prev) => ({ ...prev, [reb.id]: e.target.value }));
                          setRebusStatus((prev) => ({ ...prev, [reb.id]: null }));
                        }}
                        placeholder="Введите слово..."
                        aria-label={`Ответ на ребус ${reb.clueVisual}`}
                        className="flex-1 px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => handleCheckRebus(reb.id, reb.acceptedAnswers)}
                        className="px-3.5 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Проверить
                      </button>
                    </div>
                    {status === 'correct' && (
                      <p className="text-xs font-semibold text-[#0F766E] flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Верно! Это «{reb.displayAnswer}».</span>
                      </p>
                    )}
                    {status === 'wrong' && (
                      <p className="text-xs font-semibold text-[#B91C1C] flex items-center gap-1.5">
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Попробуйте ещё раз, обратите внимание на подсказку.</span>
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
