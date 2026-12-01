import { useState } from 'react';
import { ChevronDown, ChevronUp, PlayCircle } from 'lucide-react';
import { GRADES_CURRICULUM, type GradeLevel } from '../data/portalData';
import { FeaturedProjectCard } from './FeaturedProjectCard';

interface LessonsSectionProps {
  selectedGrade: GradeLevel;
  onSelectGrade: (grade: GradeLevel) => void;
  onGoToStudentsPractice: (grade: GradeLevel) => void;
}

const GRADES: GradeLevel[] = [6, 7, 8, 9, 10, 11];

export function LessonsSection({
  selectedGrade,
  onSelectGrade,
  onGoToStudentsPractice,
}: LessonsSectionProps) {
  const [expandedLessonId, setExpandedLessonId] = useState<string | null>('g6-2');
  const curriculum = GRADES_CURRICULUM[selectedGrade];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#2563EB]">Видеоуроки и конспекты · 6–11 классы</p>
        <h1 className="text-3xl font-bold text-[#0F172A] mt-1 tracking-tight">Видеоуроки</h1>
        <p className="text-[15px] text-[#475569] mt-2 max-w-3xl leading-relaxed">
          Структурированные учебные модули по программе информатики для каждого класса. В 6 и 7 классах к урокам подключены авторские интерактивные сайты-тренажёры.
        </p>
      </div>

      {/* Grade Tabs matching reference site (Видеоуроки 6 класс ... 11 класс) */}
      <div
        role="tablist"
        aria-label="Видеоуроки по классам"
        className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EEF2F7] rounded-xl"
      >
        {GRADES.map((grade) => {
          const isActive = selectedGrade === grade;
          return (
            <button
              key={grade}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                onSelectGrade(grade);
                setExpandedLessonId(GRADES_CURRICULUM[grade].lessons[0]?.id ?? null);
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                isActive
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Видеоуроки {grade} класс
            </button>
          );
        })}
      </div>

      {/* Prominent interactive website inside Grade 6 & Grade 7 video lesson tabs */}
      {curriculum.featuredProject && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Интерактивный сайт к урокам {selectedGrade} класса
            </h2>
            <button
              type="button"
              onClick={() => onGoToStudentsPractice(selectedGrade)}
              className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Открыть встроенный тренажёр в «Учащимся»
            </button>
          </div>
          <FeaturedProjectCard
            project={curriculum.featuredProject}
            accentTone={selectedGrade === 6 ? 'blue' : 'teal'}
          />
        </div>
      )}

      {/* Lesson modules list */}
      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold text-[#0F172A]">
            Программа уроков · {selectedGrade} класс
          </h2>
          <span className="text-xs text-[#64748B] tabular-nums">{curriculum.hoursPerWeek}</span>
        </div>

        <div className="space-y-3">
          {curriculum.lessons.map((lesson) => {
            const isExpanded = expandedLessonId === lesson.id;
            return (
              <article
                key={lesson.id}
                className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedLessonId(isExpanded ? null : lesson.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <PlayCircle className="w-5 h-5 text-[#2563EB] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-[#64748B] tabular-nums">
                        <span className="font-semibold text-[#2563EB]">{lesson.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>{lesson.duration}</span>
                      </div>
                      <h3 className="text-base font-semibold text-[#0F172A] mt-0.5 truncate sm:whitespace-normal">
                        {lesson.title}
                      </h3>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-[#64748B] shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#64748B] shrink-0" aria-hidden="true" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-6 pb-6 pt-2 border-t border-[#F1F5F9] space-y-4">
                    <p className="text-sm text-[#334155] leading-relaxed">{lesson.summary}</p>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#0F172A]">Ключевые понятия:</span>
                      {lesson.keyConcepts.map((concept, idx) => (
                        <span key={concept} className="inline-flex items-center gap-2">
                          <span>{concept}</span>
                          {idx < lesson.keyConcepts.length - 1 && <span aria-hidden="true">·</span>}
                        </span>
                      ))}
                    </div>
                    <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl">
                      <p className="text-xs font-semibold text-[#0F172A]">Задание для закрепления</p>
                      <p className="text-sm text-[#475569] mt-1">{lesson.practiceTask}</p>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
