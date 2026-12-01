import { useState, type FormEvent, type RefObject } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MessageSquarePlus,
  Search,
  Send,
  Sparkles,
} from 'lucide-react';
import { INFORMATICS_FACTS, QA_CATEGORIES } from '../data/portalData';
import {
  filterQaItems,
  validateQaSubmission,
  type QaCategory,
  type QaItem,
} from '../utils/portalLogic';

interface QaSectionProps {
  items: QaItem[];
  onSubmitQuestion: (input: {
    author: string;
    gradeOrRole: string;
    category: Exclude<QaCategory, 'Все темы'>;
    question: string;
  }) => void;
  onAddAnswer: (id: string, answerText: string) => void;
  questionInputRef?: RefObject<HTMLInputElement | null>;
}

const SELECTABLE_CATEGORIES = QA_CATEGORIES.filter(
  (c): c is Exclude<QaCategory, 'Все темы'> => c !== 'Все темы'
);

function formatRussianDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function QaSection({
  items,
  onSubmitQuestion,
  onAddAnswer,
  questionInputRef,
}: QaSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<QaCategory>('Все темы');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(items[0]?.id ?? null);

  // Submission form state
  const [author, setAuthor] = useState('');
  const [gradeOrRole, setGradeOrRole] = useState('');
  const [category, setCategory] = useState<Exclude<QaCategory, 'Все темы'>>('Проекты 6–7 класс');
  const [question, setQuestion] = useState('');
  const [formErrors, setFormErrors] = useState<{
    author?: string;
    gradeOrRole?: string;
    question?: string;
  }>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  // Inline teacher answer editor
  const [replyingId, setReplyingId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');

  const filteredItems = filterQaItems(items, selectedCategory, searchQuery);
  const answeredCount = items.filter((i) => Boolean(i.answer)).length;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateQaSubmission({ author, gradeOrRole, category, question });
    if (!validation.valid) {
      setFormErrors(validation.errors);
      setSubmittedNotice(false);
      return;
    }
    onSubmitQuestion({ author, gradeOrRole, category, question });
    setAuthor('');
    setGradeOrRole('');
    setQuestion('');
    setFormErrors({});
    setSubmittedNotice(true);
    setSelectedCategory('Все темы');
    setSearchQuery('');
  };

  const handleSaveReply = (id: string) => {
    if (replyDraft.trim().length < 3) return;
    onAddAnswer(id, replyDraft);
    setReplyingId(null);
    setReplyDraft('');
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#2563EB]">Обратная связь с преподавателем</p>
          <h1 className="text-3xl font-bold text-[#0F172A] mt-1 tracking-tight">
            Вопросы и ответы
          </h1>
          <p className="text-[15px] text-[#475569] mt-2 max-w-2xl leading-relaxed">
            Напишите ваш вопрос по урокам, домашним заданиям, проектам 6–7 классов или олимпиадам — я обязательно отвечу прямо на этой странице.
          </p>
        </div>

        <div className="text-xs text-[#64748B] tabular-nums">
          <span className="font-semibold text-[#0F172A]">{items.length}</span> вопросов ·{' '}
          <span className="font-semibold text-[#0F766E]">{answeredCount}</span> с ответом
        </div>
      </div>

      {/* Main 2-column layout: Q&A list + Ask a Question form */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left: Search, Category Filters & Q&A List */}
        <div className="xl:col-span-7 space-y-5">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по вопросам и ответам..."
              aria-label="Поиск по вопросам и ответам"
              className="w-full pl-11 pr-4 py-3 text-sm bg-white border border-[#E2E8F0] rounded-xl focus:border-[#2563EB]"
            />
          </div>

          <div
            role="tablist"
            aria-label="Фильтр вопросов по темам"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EEF2F7] rounded-xl"
          >
            {QA_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {filteredItems.length === 0 ? (
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center">
              <p className="text-base font-semibold text-[#0F172A]">По вашему запросу вопросов пока нет</p>
              <p className="text-sm text-[#64748B] mt-1">
                Сбросьте фильтр или задайте свой вопрос через форму справа.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Все темы');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE] rounded-lg cursor-pointer"
              >
                Показать все вопросы
              </button>
            </div>
          ) : (
            <div className="space-y-3" data-testid="qa-list">
              {filteredItems.map((item) => {
                const isOpen = expandedId === item.id || !item.answer;
                const isReplying = replyingId === item.id;

                return (
                  <article
                    key={item.id}
                    className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B]">
                          <span className="font-semibold text-[#2563EB]">{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {item.author}, {item.gradeOrRole}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{formatRussianDate(item.createdAt)}</span>
                        </div>
                        <h2 className="text-base font-bold text-[#0F172A] leading-snug">
                          {item.question}
                        </h2>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0 mt-0.5">
                        <span
                          className={`hidden sm:inline text-xs font-semibold whitespace-nowrap ${
                            item.answer ? 'text-[#0F766E]' : 'text-[#B45309]'
                          }`}
                        >
                          {item.answer ? 'Отвечено' : 'Ожидает'}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-[#64748B] shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-[#64748B] shrink-0" aria-hidden="true" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-[#F1F5F9] space-y-4">
                        {item.answer ? (
                          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4">
                            <p className="text-xs font-semibold text-[#0F766E]">
                              Ответ учителя информатики
                            </p>
                            <p className="text-sm text-[#334155] leading-relaxed mt-1.5">
                              {item.answer}
                            </p>
                          </div>
                        ) : (
                          <p className="text-sm text-[#64748B] italic">
                            Вопрос принят и сохранён. Преподаватель опубликует подробный ответ в ближайшее время.
                          </p>
                        )}

                        {!isReplying ? (
                          <button
                            type="button"
                            onClick={() => {
                              setReplyingId(item.id);
                              setReplyDraft(item.answer ?? '');
                            }}
                            className="text-xs font-medium text-[#2563EB] hover:text-[#1D4ED8] underline underline-offset-4 cursor-pointer"
                          >
                            {item.answer ? 'Дополнить ответ (режим учителя)' : 'Ответить как учитель'}
                          </button>
                        ) : (
                          <div className="space-y-3 pt-1">
                            <label
                              htmlFor={`reply-${item.id}`}
                              className="block text-xs font-semibold text-[#334155]"
                            >
                              Текст ответа преподавателя
                            </label>
                            <textarea
                              id={`reply-${item.id}`}
                              rows={3}
                              value={replyDraft}
                              onChange={(e) => setReplyDraft(e.target.value)}
                              placeholder="Введите развёрнутый ответ для ученика..."
                              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-xl"
                            />
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleSaveReply(item.id)}
                                className="px-4 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors cursor-pointer"
                              >
                                Опубликовать ответ
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setReplyingId(null);
                                  setReplyDraft('');
                                }}
                                className="px-3.5 py-2 text-xs font-medium text-[#475569] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg cursor-pointer"
                              >
                                Отмена
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Ask a Question Form */}
        <aside className="xl:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
              <MessageSquarePlus className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">Задать свой вопрос</h2>
              <p className="text-xs text-[#64748B]">Вопрос сразу появится в списке и сохранится</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="qa-author" className="block text-xs font-semibold text-[#334155] mb-1.5">
                Ваше имя
              </label>
              <input
                ref={questionInputRef}
                id="qa-author"
                type="text"
                value={author}
                onChange={(e) => {
                  setAuthor(e.target.value);
                  setFormErrors((prev) => ({ ...prev, author: undefined }));
                }}
                placeholder="Например: Максим Иванов"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:bg-white focus:border-[#2563EB]"
              />
              {formErrors.author && (
                <p role="alert" className="text-xs text-[#B91C1C] mt-1">
                  {formErrors.author}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="qa-grade" className="block text-xs font-semibold text-[#334155] mb-1.5">
                Класс или роль
              </label>
              <input
                id="qa-grade"
                type="text"
                value={gradeOrRole}
                onChange={(e) => {
                  setGradeOrRole(e.target.value);
                  setFormErrors((prev) => ({ ...prev, gradeOrRole: undefined }));
                }}
                placeholder="Например: 6 «А» класс или Родитель"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:bg-white focus:border-[#2563EB]"
              />
              {formErrors.gradeOrRole && (
                <p role="alert" className="text-xs text-[#B91C1C] mt-1">
                  {formErrors.gradeOrRole}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="qa-category" className="block text-xs font-semibold text-[#334155] mb-1.5">
                Тема вопроса
              </label>
              <select
                id="qa-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as Exclude<QaCategory, 'Все темы'>)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:bg-white focus:border-[#2563EB]"
              >
                {SELECTABLE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="qa-question" className="block text-xs font-semibold text-[#334155] mb-1.5">
                Ваш вопрос
              </label>
              <textarea
                id="qa-question"
                rows={4}
                value={question}
                onChange={(e) => {
                  setQuestion(e.target.value);
                  setFormErrors((prev) => ({ ...prev, question: undefined }));
                }}
                placeholder="Опишите задачу, тему урока или технический вопрос..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl focus:bg-white focus:border-[#2563EB]"
              />
              {formErrors.question && (
                <p role="alert" className="text-xs text-[#B91C1C] mt-1">
                  {formErrors.question}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Отправить вопрос</span>
            </button>

            {submittedNotice && (
              <div
                role="status"
                className="p-3.5 bg-[#F0FDFA] border border-[#99F6E4] rounded-xl text-xs text-[#0F766E] flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ваш вопрос успешно добавлен в начало списка!</span>
              </div>
            )}
          </form>
        </aside>
      </div>

      {/* Fun facts section preserved from informatics.guo.by/voprosyi-i-otvetyi */}
      <section aria-label="Самые интересные факты про информатику" className="pt-2">
        <div className="flex items-center gap-2.5 mb-5">
          <Sparkles className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#0F172A]">
            Самые интересные факты об информатике
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {INFORMATICS_FACTS.map((fact, idx) => (
            <article key={fact.id} className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
              <p className="text-xs font-semibold text-[#2563EB] tabular-nums">0{idx + 1}</p>
              <h3 className="text-base font-bold text-[#0F172A] mt-1.5">{fact.title}</h3>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">{fact.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
