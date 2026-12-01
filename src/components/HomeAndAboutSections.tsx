import { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';
import {
  ASSETS,
  FEATURED_PROJECTS,
  GALLERY_ITEMS,
  NEWS_ITEMS,
  type GradeLevel,
  type SectionId,
} from '../data/portalData';
import { SafeImage } from './SafeImage';
import { TeacherPhotoCard } from './TeacherPhotoCard';

interface HomeSectionProps {
  onNavigate: (section: SectionId) => void;
  onOpenGrade: (grade: GradeLevel) => void;
  qaCount: number;
}

export function HomeSection({ onNavigate, onOpenGrade, qaCount }: HomeSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const currentSlide = GALLERY_ITEMS[slideIdx];

  return (
    <div className="space-y-10">
      {/* Editorial Hero Split */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-semibold text-[#2563EB]">
                Образовательный портал · 6–11 классы
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mt-2.5 leading-tight tracking-tight">
                Сайт учителя информатики
              </h1>
              <p className="text-[15px] text-[#475569] mt-4 leading-relaxed">
                Современное учебное пространство для школьников, родителей и коллег: видеоуроки с 6 по 11 класс, интерактивные веб-тренажёры, подготовка к олимпиадам, робототехника и быстрая обратная связь.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenGrade(6)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Перейти к урокам</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('qa')}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#334155] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>Вопросы и ответы ({qaCount})</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative bg-[#EEF2F7] min-h-[260px]">
            <SafeImage
              src={ASSETS.heroStudio}
              alt="Светлый современный кабинет информатики"
              fallbackTitle="Кабинет информатики"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          </div>
        </div>
      </section>

      {/* Quick full-width 4-item overview strip */}
      <section aria-label="Ключевые направления портала" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Классы обучения', value: '6 – 11', sub: 'Полный курс уроков', target: 'lessons' as SectionId },
          { label: 'Интерактивные сайты', value: '2 проекта', sub: '6 и 7 классы', target: 'students' as SectionId },
          { label: 'Робототехника', value: 'РОББО и 3D', sub: 'Tinkercad и Arduino', target: 'robotics' as SectionId },
          { label: 'Обратная связь', value: `${qaCount} тем`, sub: 'Живой раздел Q&A', target: 'qa' as SectionId },
        ].map((metric) => (
          <button
            key={metric.label}
            type="button"
            onClick={() => onNavigate(metric.target)}
            className="text-left bg-white border border-[#E2E8F0] hover:border-[#BFDBFE] rounded-2xl p-5 transition-colors cursor-pointer"
          >
            <p className="text-xs text-[#64748B]">{metric.label}</p>
            <p className="text-xl font-bold text-[#0F172A] mt-1 tabular-nums">{metric.value}</p>
            <p className="text-xs text-[#2563EB] mt-1 font-medium">{metric.sub}</p>
          </button>
        ))}
      </section>

      {/* Spotlight on the user's two embedded projects (6 класс & 7 класс) */}
      <section aria-label="Интерактивные проекты 6 и 7 классов" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#2563EB]">Авторские веб-тренажёры</p>
            <h2 className="text-2xl font-bold text-[#0F172A] mt-0.5 tracking-tight">
              Интерактивные сайты для 6 и 7 классов
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('students')}
            className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <span>Все материалы для учащихся</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[FEATURED_PROJECTS[6], FEATURED_PROJECTS[7]].map((proj) => (
            <article
              key={proj.id}
              className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-[#F1F5F9] overflow-hidden">
                  <SafeImage
                    src={proj.image}
                    alt={`Превью сайта «${proj.title}»`}
                    fallbackTitle={proj.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p
                    className={`text-xs font-semibold ${
                      proj.grade === 6 ? 'text-[#2563EB]' : 'text-[#0D9488]'
                    }`}
                  >
                    {proj.formatLabel}
                  </p>
                  <h3 className="text-xl font-bold text-[#0F172A] mt-1.5">{proj.title}</h3>
                  <p className="text-sm text-[#475569] mt-2 leading-relaxed">{proj.description}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenGrade(proj.grade)}
                  className={`px-4 py-2 text-xs font-semibold text-white rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                    proj.grade === 6
                      ? 'bg-[#2563EB] hover:bg-[#1D4ED8]'
                      : 'bg-[#0D9488] hover:bg-[#0F766E]'
                  }`}
                >
                  Открыть вкладку {proj.grade} класса
                </button>
                <a
                  href={proj.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#334155] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>Перейти на сайт</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Modernized Home Carousel (echoing reference site's main photo slider + pagination) */}
      <section aria-label="События и будни кабинета" className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-semibold text-[#2563EB]">Фотолента кабинета</p>
            <h2 className="text-xl font-bold text-[#0F172A] mt-0.5">
              Жизнь учебного портала
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setSlideIdx((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
              }
              aria-label="Предыдущий слайд"
              className="p-2 text-[#475569] hover:text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`Слайд ${idx + 1}`}
                aria-current={slideIdx === idx ? 'true' : undefined}
                className={`w-8 h-8 text-xs font-semibold rounded-lg transition-colors tabular-nums cursor-pointer ${
                  slideIdx === idx
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-[#F8FAFC] text-[#475569] hover:bg-[#E2E8F0]'
                }`}
              >
                {idx + 1}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % GALLERY_ITEMS.length)}
              aria-label="Следующий слайд"
              className="p-2 text-[#475569] hover:text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 aspect-[16/10] rounded-xl overflow-hidden bg-[#F1F5F9]">
            <SafeImage
              src={currentSlide.image}
              alt={currentSlide.title}
              fallbackTitle={currentSlide.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs text-[#64748B]">
              {currentSlide.category} · {currentSlide.date}
            </p>
            <h3 className="text-xl font-bold text-[#0F172A]">{currentSlide.title}</h3>
            <p className="text-sm text-[#475569] leading-relaxed">{currentSlide.caption}</p>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] pt-2 cursor-pointer"
            >
              <span>Открыть всю галерею</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Latest news preview */}
      <section aria-label="Последние новости" className="space-y-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-xl font-bold text-[#0F172A]">Последние новости</h2>
          <button
            type="button"
            onClick={() => onNavigate('news')}
            className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer whitespace-nowrap"
          >
            Все новости
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {NEWS_ITEMS.map((item) => (
            <article key={item.id} className="bg-white border border-[#E2E8F0] rounded-2xl p-5 flex flex-col justify-between gap-3">
              <div>
                <p className="text-xs text-[#64748B]">
                  {item.category} · {item.date}
                </p>
                <h3 className="text-base font-bold text-[#0F172A] mt-1.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">{item.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('news')}
                className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] text-left cursor-pointer"
              >
                Читать подробнее
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

interface AboutSectionProps {
  photoDataUrl: string | null;
  onPhotoChange: (dataUrl: string | null) => void;
  onOpenContacts: () => void;
  onOpenQa: () => void;
}

export function AboutSection({
  photoDataUrl,
  onPhotoChange,
  onOpenContacts,
  onOpenQa,
}: AboutSectionProps) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#2563EB]">Визитная карточка педагога</p>
        <h1 className="text-3xl font-bold text-[#0F172A] mt-1 tracking-tight">Обо мне</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4">
          <TeacherPhotoCard
            photoDataUrl={photoDataUrl}
            onPhotoChange={onPhotoChange}
            onOpenContacts={onOpenContacts}
            compact
          />
        </div>

        <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-[#0F172A]">
              Учитель информатики и руководитель IT-проектов
            </h2>
            <p className="text-sm text-[#64748B] mt-1">
              Преподавание информатики в 6–11 классах · Образовательная робототехника · Веб-технологии
            </p>
          </div>

          <blockquote className="p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl font-serif italic text-base text-[#1E293B] leading-relaxed">
            «Чтобы быть хорошим преподавателем, нужно любить то, что преподаёшь, и любить тех, кому преподаёшь.»
            <footer className="not-italic font-sans text-xs text-[#64748B] mt-2">
              — Василий Ключевский · Педагогическое кредо
            </footer>
          </blockquote>

          <div className="space-y-3 text-[15px] text-[#334155] leading-relaxed">
            <p>
              Добро пожаловать на мой персональный образовательный портал! Здесь собраны современные интерактивные материалы, которые помогают сделать уроки информатики наглядными, понятными и по-настоящему увлекательными.
            </p>
            <p>
              Особое внимание в своей работе я уделяю практическому обучению: созданию собственных интерактивных тренажёров («Алгоритмы и исполнители» для 6 класса, «Дорожный патруль» для 7 класса), 3D-моделированию в Tinkercad, программированию в Scratch и Python, а также проектной деятельности.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#F1F5F9]">
            <div>
              <p className="text-xs text-[#64748B]">Специализация</p>
              <p className="text-sm font-semibold text-[#0F172A] mt-0.5">
                Алгоритмика, Web, STEM
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Возрастные группы</p>
              <p className="text-sm font-semibold text-[#0F172A] mt-0.5">6–11 классы</p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Обратная связь</p>
              <button
                type="button"
                onClick={onOpenQa}
                className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] mt-0.5 cursor-pointer"
              >
                Открыть «Вопросы и ответы»
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
