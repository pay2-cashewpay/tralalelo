import { useState } from 'react';
import { Award, Calendar, Clock, Mail, MapPin, X } from 'lucide-react';
import {
  ACHIEVEMENTS_LIST,
  ASSETS,
  EDUCATIONAL_EVENTS,
  GALLERY_ITEMS,
  NAV_ITEMS,
  NEWS_ITEMS,
  ROBOTICS_PROJECTS,
  type GalleryItem,
  type GradeLevel,
  type SectionId,
} from '../data/portalData';
import { SafeImage } from './SafeImage';

export function AchievementsSection() {
  const [filter, setFilter] = useState<'Все' | 'Учащиеся' | 'Педагог' | 'Проекты'>('Все');
  const filtered =
    filter === 'Все'
      ? ACHIEVEMENTS_LIST
      : ACHIEVEMENTS_LIST.filter((a) => a.category === filter);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#2563EB]">Конкурсы, дипломы и победы</p>
        <h1 className="text-3xl font-bold text-[#0F172A] mt-1 tracking-tight">Достижения</h1>
        <p className="text-[15px] text-[#475569] mt-2 max-w-2xl leading-relaxed">
          Результаты участия учащихся и преподавателя в олимпиадах по информатике, турнирах по робототехнике и конкурсах цифровых образовательных проектов.
        </p>
      </div>

      <div role="tablist" aria-label="Категории достижений" className="inline-flex flex-wrap gap-1.5 p-1.5 bg-[#EEF2F7] rounded-xl">
        {(['Все', 'Проекты', 'Учащиеся', 'Педагог'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={filter === cat}
            onClick={() => setFilter(cat)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              filter === cat ? 'bg-white text-[#0F172A] shadow-xs' : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((item) => (
          <article key={item.id} className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] tabular-nums">
              <span className="font-semibold text-[#2563EB]">{item.category}</span>
              <span>{item.year}</span>
            </div>
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-base font-bold text-[#0F172A] leading-snug">{item.title}</h2>
                <p className="text-xs font-medium text-[#64748B] mt-1">{item.level}</p>
              </div>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Все');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = ['Все', 'Кабинет', 'Проекты', 'Робототехника', 'Олимпиады'];
  const items =
    selectedCategory === 'Все'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#2563EB]">Фотоальбом учебного пространства</p>
        <h1 className="text-3xl font-bold text-[#0F172A] mt-1 tracking-tight">Галерея</h1>
        <p className="text-[15px] text-[#475569] mt-2 max-w-2xl leading-relaxed">
          Нажмите на любую карточку, чтобы открыть увеличенный просмотр с описанием.
        </p>
      </div>

      <div role="tablist" aria-label="Категории галереи" className="inline-flex flex-wrap gap-1.5 p-1.5 bg-[#EEF2F7] rounded-xl">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              selectedCategory === cat
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxItem(item)}
            className="text-left bg-white border border-[#E2E8F0] hover:border-[#94A3B8] rounded-2xl overflow-hidden transition-colors cursor-pointer flex flex-col"
          >
            <div className="aspect-[4/3] bg-[#F1F5F9] overflow-hidden w-full">
              <SafeImage
                src={item.image}
                alt={item.title}
                fallbackTitle={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-xs text-[#64748B]">
                {item.category} · {item.date}
              </p>
              <h2 className="text-base font-bold text-[#0F172A] mt-1 leading-snug">{item.title}</h2>
              <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#0F172A]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-white border border-[#E2E8F0] rounded-2xl max-w-3xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0]">
              <div>
                <p className="text-xs text-[#64748B]">
                  {lightboxItem.category} · {lightboxItem.date}
                </p>
                <h3 className="text-base font-bold text-[#0F172A]">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Закрыть просмотр изображения"
                className="p-2 text-[#475569] hover:text-[#0F172A] bg-[#F1F5F9] rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[#F8FAFC] max-h-[65vh] overflow-hidden flex items-center justify-center">
              <SafeImage
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full max-h-[65vh] object-contain"
              />
            </div>
            <p className="px-6 py-4 text-sm text-[#475569]">{lightboxItem.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export function RoboticsSection({ onOpenQa }: { onOpenQa: () => void }) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#0D9488]">STEM-лаборатория и 3D-прототипирование</p>
        <h1 className="text-3xl font-bold text-[#0F172A] mt-1 tracking-tight">Робототехника</h1>
        <p className="text-[15px] text-[#475569] mt-2 max-w-3xl leading-relaxed">
          Программирование автономных роботов, работа с датчиками и микроконтроллерами, а также создание интерактивных 3D-моделей.
        </p>
      </div>

      <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white">
        <div className="aspect-[16/8] bg-[#F1F5F9] overflow-hidden">
          <SafeImage
            src={ASSETS.roboticsLab}
            alt="Школьная лаборатория робототехники и 3D-печати"
            fallbackTitle="Лаборатория робототехники"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ROBOTICS_PROJECTS.map((proj) => (
          <article key={proj.id} className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7 space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#0D9488]">{proj.subtitle}</p>
              <h2 className="text-xl font-bold text-[#0F172A] mt-1">{proj.title}</h2>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">{proj.description}</p>
            <ul className="space-y-2 pt-2 border-t border-[#F1F5F9] text-sm text-[#334155]">
              {proj.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <span className="text-[#0D9488] font-bold" aria-hidden="true">
                    —
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-[#0F172A]">Хотите присоединиться к кружку робототехники?</h3>
          <p className="text-sm text-[#475569] mt-0.5">
            Напишите в раздел «Вопросы и ответы», указав класс и удобный день недели.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenQa}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
        >
          Задать вопрос о кружке
        </button>
      </div>
    </div>
  );
}

export function EventsSection() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#2563EB]">Внеклассная работа и профориентация</p>
        <h1 className="text-3xl font-bold text-[#0F172A] mt-1 tracking-tight">
          Воспитательные мероприятия
        </h1>
        <p className="text-[15px] text-[#475569] mt-2 max-w-3xl leading-relaxed">
          Межпредметные проекты, уроки цифровой культуры, профориентационные квесты и памятные литературно-цифровые инициативы.
        </p>
      </div>

      <div className="space-y-4">
        {EDUCATIONAL_EVENTS.map((ev) => (
          <article key={ev.id} className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
              <span className="font-semibold text-[#2563EB]">{ev.tag}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {ev.date}
              </span>
            </div>
            <h2 className="text-xl font-bold text-[#0F172A] mt-2">{ev.title}</h2>
            <p className="text-[15px] text-[#475569] mt-2 leading-relaxed max-w-3xl">
              {ev.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function NewsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(NEWS_ITEMS[0].id);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#2563EB]">Лента объявлений</p>
        <h1 className="text-3xl font-bold text-[#0F172A] mt-1 tracking-tight">Новости</h1>
      </div>

      <div className="space-y-4">
        {NEWS_ITEMS.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <article key={item.id} className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7">
              <p className="text-xs text-[#64748B]">
                <span className="font-semibold text-[#2563EB]">{item.category}</span> · {item.date}
              </p>
              <h2 className="text-xl font-bold text-[#0F172A] mt-1.5">{item.title}</h2>
              <p className="text-[15px] text-[#475569] mt-2 leading-relaxed">{item.summary}</p>
              {isOpen && (
                <p className="text-sm text-[#334155] mt-3 pt-3 border-t border-[#F1F5F9] leading-relaxed">
                  {item.details}
                </p>
              )}
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : item.id)}
                className="mt-4 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
              >
                {isOpen ? 'Свернуть подробности' : 'Читать полностью'}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function ContactsSection({ onOpenQa }: { onOpenQa: () => void }) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold text-[#2563EB]">Связь и расписание консультаций</p>
        <h1 className="text-3xl font-bold text-[#0F172A] mt-1 tracking-tight">Контакты</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-2">
          <Mail className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#0F172A]">Электронная почта</h2>
          <p className="text-sm text-[#475569]">Для писем от учеников, родителей и коллег</p>
          <a
            href="mailto:informatics.teacher@school.edu.by"
            className="inline-block text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] pt-1"
          >
            informatics.teacher@school.edu.by
          </a>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-2">
          <MapPin className="w-5 h-5 text-[#0D9488]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#0F172A]">Кабинет информатики</h2>
          <p className="text-sm text-[#475569]">Кабинет № 204, 2 этаж</p>
          <p className="text-xs text-[#64748B] pt-1">Учебный класс и лаборатория робототехники</p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-2">
          <Clock className="w-5 h-5 text-[#D97706]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#0F172A]">Консультации</h2>
          <p className="text-sm text-[#475569] tabular-nums">Вторник и четверг: 14:30 – 16:00</p>
          <p className="text-xs text-[#64748B] pt-1">Разбор домашних заданий и олимпиадных задач</p>
        </div>
      </div>

      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#0F172A]">Нужен быстрый ответ онлайн?</h2>
          <p className="text-sm text-[#475569] mt-1">
            Оставьте обращение в разделе «Вопросы и ответы» — оно сразу отобразится в ленте обратной связи.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenQa}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
        >
          Перейти в «Вопросы и ответы»
        </button>
      </div>
    </div>
  );
}

interface SiteMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (section: SectionId) => void;
  onOpenGrade: (grade: GradeLevel) => void;
}

export function SiteMapModal({ isOpen, onClose, onNavigate, onOpenGrade }: SiteMapModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Карта сайта"
      className="fixed inset-0 z-50 bg-[#0F172A]/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E2E8F0] rounded-2xl max-w-2xl w-full p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
          <div>
            <p className="text-xs font-semibold text-[#2563EB]">Навигация по порталу</p>
            <h2 className="text-xl font-bold text-[#0F172A]">Карта сайта</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть карту сайта"
            className="p-2 text-[#475569] hover:text-[#0F172A] bg-[#F1F5F9] rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
          <div>
            <h3 className="text-xs font-semibold text-[#64748B] mb-3">Основные разделы</h3>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(item.id);
                      onClose();
                    }}
                    className="text-sm font-medium text-[#1E293B] hover:text-[#2563EB] cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#64748B] mb-3">
              Классы и интерактивные проекты
            </h3>
            <ul className="space-y-2">
              {([6, 7, 8, 9, 10, 11] as GradeLevel[]).map((g) => (
                <li key={g}>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenGrade(g);
                      onClose();
                    }}
                    className="text-sm font-medium text-[#1E293B] hover:text-[#2563EB] cursor-pointer text-left"
                  >
                    {g} класс
                    {g === 6 ? ' — сайт «Алгоритмы и исполнители»' : ''}
                    {g === 7 ? ' — сайт «Дорожный патруль»' : ''}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
