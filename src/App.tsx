import { useEffect, useRef, useState } from 'react';
import { Menu, X, Map as MapIcon } from 'lucide-react';
import {
  INITIAL_QA_ITEMS,
  NAV_ITEMS,
  type GradeLevel,
  type SectionId,
  type StudentResourceTab,
} from './data/portalData';
import {
  addTeacherAnswer,
  createQaItem,
  type QaCategory,
  type QaItem,
} from './utils/portalLogic';
import { TeacherPhotoCard } from './components/TeacherPhotoCard';
import { HomeSection, AboutSection } from './components/HomeAndAboutSections';
import { StudentsSection } from './components/StudentsSection';
import { LessonsSection } from './components/LessonsSection';
import { QaSection } from './components/QaSection';
import {
  AchievementsSection,
  ContactsSection,
  EventsSection,
  GallerySection,
  NewsSection,
  RoboticsSection,
  SiteMapModal,
} from './components/PortalDirectorySections';

const QA_STORAGE_KEY = 'informatics_portal_qa_v1';
const PHOTO_STORAGE_KEY = 'informatics_portal_teacher_photo_v1';

function loadStoredQa(): QaItem[] {
  try {
    const raw = window.localStorage.getItem(QA_STORAGE_KEY);
    if (!raw) return INITIAL_QA_ITEMS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as QaItem[];
    }
  } catch {
    // ignore corrupted storage
  }
  return INITIAL_QA_ITEMS;
}

function loadStoredPhoto(): string | null {
  try {
    return window.localStorage.getItem(PHOTO_STORAGE_KEY);
  } catch {
    return null;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(6);
  const [studentSubTab, setStudentSubTab] = useState<StudentResourceTab>('grades');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [siteMapOpen, setSiteMapOpen] = useState(false);

  const [qaItems, setQaItems] = useState<QaItem[]>(loadStoredQa);
  const [teacherPhoto, setTeacherPhoto] = useState<string | null>(loadStoredPhoto);

  const qaInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(QA_STORAGE_KEY, JSON.stringify(qaItems));
    } catch {
      // ignore storage quota errors
    }
  }, [qaItems]);

  const handlePhotoChange = (dataUrl: string | null) => {
    setTeacherPhoto(dataUrl);
    try {
      if (dataUrl) {
        window.localStorage.setItem(PHOTO_STORAGE_KEY, dataUrl);
      } else {
        window.localStorage.removeItem(PHOTO_STORAGE_KEY);
      }
    } catch {
      // ignore storage quota errors
    }
  };

  const navigateTo = (section: SectionId) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openGradeInStudents = (grade: GradeLevel) => {
    setSelectedGrade(grade);
    setStudentSubTab('grades');
    navigateTo('students');
  };

  const openQaAndFocus = () => {
    navigateTo('qa');
    window.setTimeout(() => {
      qaInputRef.current?.focus();
    }, 180);
  };

  const handleSubmitQuestion = (input: {
    author: string;
    gradeOrRole: string;
    category: Exclude<QaCategory, 'Все темы'>;
    question: string;
  }) => {
    const newItem = createQaItem(input, new Date().toISOString());
    setQaItems((prev) => [newItem, ...prev]);
  };

  const handleAddTeacherAnswer = (id: string, answerText: string) => {
    setQaItems((prev) => addTeacherAnswer(prev, id, answerText, new Date().toISOString()));
  };

  const topNavItems = NAV_ITEMS.filter((item) => item.inTopBar);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#0F172A]">
      {/* Top Bar Contract: strictly 3 zones, single row, single-line controls */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-[#E2E8F0]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 md:gap-8">
          {/* Zone 1: Brand wordmark (single element) */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Закрыть меню разделов' : 'Открыть меню разделов'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 -ml-1.5 text-[#334155] hover:text-[#0F172A] rounded-lg cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
              className="text-base sm:text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0"
            >
              Информатика.Портал
            </a>
          </div>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Основная навигация"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]"
          >
            {topNavItems.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    isCurrent
                      ? 'text-[#0F172A] font-semibold border-[#2563EB]'
                      : 'border-transparent hover:text-[#0F172A]'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={openQaAndFocus}
              className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Задать вопрос
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over navigation drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-[#0F172A]/40"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-white w-[290px] max-w-[85vw] h-full overflow-y-auto p-5 space-y-6 border-r border-[#E2E8F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <span className="text-sm font-bold text-[#0F172A]">Все разделы сайта</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Закрыть меню"
                className="p-1.5 text-[#475569] hover:text-[#0F172A] rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Мобильное меню разделов" className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                  className={`w-full text-left px-3.5 py-2.5 text-sm font-medium rounded-xl transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? 'bg-[#EFF6FF] text-[#1D4ED8] font-semibold'
                      : 'text-[#334155] hover:bg-[#F1F5F9]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#E2E8F0] space-y-1">
              <p className="px-3.5 text-xs font-semibold text-[#64748B] mb-2">
                Быстрый переход к проектам
              </p>
              <button
                type="button"
                onClick={() => openGradeInStudents(6)}
                className="w-full text-left px-3.5 py-2 text-xs font-semibold text-[#2563EB] hover:bg-[#EFF6FF] rounded-lg cursor-pointer"
              >
                6 класс · Алгоритмы и исполнители
              </button>
              <button
                type="button"
                onClick={() => openGradeInStudents(7)}
                className="w-full text-left px-3.5 py-2 text-xs font-semibold text-[#0D9488] hover:bg-[#F0FDFA] rounded-lg cursor-pointer"
              >
                7 класс · Дорожный патруль
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main 1400px workspace container: Left Rail (all 11 reference sections + teacher card) + Main Content */}
      <div className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Rail replicating full navigation tree of informatics.guo.by */}
          <aside className="hidden lg:block lg:col-span-3 space-y-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto pr-0.5">
            <nav
              aria-label="Разделы портала"
              className="bg-white border border-[#E2E8F0] rounded-2xl p-2.5 space-y-0.5"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left px-3 py-2 text-[13.5px] rounded-xl transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-[#EFF6FF] text-[#1D4ED8] font-semibold'
                        : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0F172A] font-medium'
                    }`}
                  >
                    <span className="truncate">{item.label}</span>
                    {item.id === 'qa' && (
                      <span className="text-xs text-[#64748B] tabular-nums shrink-0">
                        {qaItems.length}
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="mt-2 pt-2.5 border-t border-[#F1F5F9] px-1.5 pb-0.5 space-y-0.5">
                <p className="px-1.5 text-[11px] font-semibold text-[#64748B]">Проекты классов</p>
                <button
                  type="button"
                  onClick={() => openGradeInStudents(6)}
                  className="w-full text-left px-1.5 py-1.5 text-xs font-semibold text-[#2563EB] hover:bg-[#EFF6FF] rounded-lg transition-colors cursor-pointer truncate"
                >
                  6 класс · Алгоритмы и исполнители
                </button>
                <button
                  type="button"
                  onClick={() => openGradeInStudents(7)}
                  className="w-full text-left px-1.5 py-1.5 text-xs font-semibold text-[#0D9488] hover:bg-[#F0FDFA] rounded-lg transition-colors cursor-pointer truncate"
                >
                  7 класс · Дорожный патруль
                </button>
              </div>
            </nav>

            <TeacherPhotoCard
              photoDataUrl={teacherPhoto}
              onPhotoChange={handlePhotoChange}
              onOpenContacts={() => navigateTo('contacts')}
              sidebarVariant
            />
          </aside>

          {/* Main View Canvas */}
          <main className="lg:col-span-9 min-w-0">
            <div key={activeSection} className="section-enter">
              {activeSection === 'home' && (
                <HomeSection
                  onNavigate={navigateTo}
                  onOpenGrade={openGradeInStudents}
                  qaCount={qaItems.length}
                />
              )}
              {activeSection === 'about' && (
                <AboutSection
                  photoDataUrl={teacherPhoto}
                  onPhotoChange={handlePhotoChange}
                  onOpenContacts={() => navigateTo('contacts')}
                  onOpenQa={openQaAndFocus}
                />
              )}
              {activeSection === 'students' && (
                <StudentsSection
                  selectedGrade={selectedGrade}
                  onSelectGrade={setSelectedGrade}
                  activeSubTab={studentSubTab}
                  onSelectSubTab={setStudentSubTab}
                  onOpenQa={openQaAndFocus}
                />
              )}
              {activeSection === 'lessons' && (
                <LessonsSection
                  selectedGrade={selectedGrade}
                  onSelectGrade={setSelectedGrade}
                  onGoToStudentsPractice={openGradeInStudents}
                />
              )}
              {activeSection === 'achievements' && <AchievementsSection />}
              {activeSection === 'gallery' && <GallerySection />}
              {activeSection === 'robotics' && <RoboticsSection onOpenQa={openQaAndFocus} />}
              {activeSection === 'events' && <EventsSection />}
              {activeSection === 'qa' && (
                <QaSection
                  items={qaItems}
                  onSubmitQuestion={handleSubmitQuestion}
                  onAddAnswer={handleAddTeacherAnswer}
                  questionInputRef={qaInputRef}
                />
              )}
              {activeSection === 'news' && <NewsSection />}
              {activeSection === 'contacts' && <ContactsSection onOpenQa={openQaAndFocus} />}
            </div>
          </main>
        </div>
      </div>

      {/* Clean Footer with «Карта сайта» matching reference */}
      <footer className="mt-12 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>© 2026 Информатика.Портал — Образовательный сайт учителя информатики</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setSiteMapOpen(true)}
              className="inline-flex items-center gap-1.5 font-semibold text-[#334155] hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Карта сайта</span>
            </button>
            <button
              type="button"
              onClick={openQaAndFocus}
              className="font-semibold text-[#334155] hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              Вопросы и ответы
            </button>
            <button
              type="button"
              onClick={() => navigateTo('contacts')}
              className="font-semibold text-[#334155] hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              Контакты
            </button>
          </div>
        </div>
      </footer>

      <SiteMapModal
        isOpen={siteMapOpen}
        onClose={() => setSiteMapOpen(false)}
        onNavigate={navigateTo}
        onOpenGrade={openGradeInStudents}
      />
    </div>
  );
}
