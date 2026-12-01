import { useState } from 'react';
import { ExternalLink, MonitorPlay, ChevronUp, ChevronDown } from 'lucide-react';
import type { FeaturedStudentProject } from '../data/portalData';
import { SafeImage } from './SafeImage';

interface FeaturedProjectCardProps {
  project: FeaturedStudentProject;
  accentTone: 'blue' | 'teal';
}

export function FeaturedProjectCard({ project, accentTone }: FeaturedProjectCardProps) {
  const [showEmbed, setShowEmbed] = useState(false);

  const primaryBtnClass =
    accentTone === 'blue'
      ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
      : 'bg-[#0D9488] hover:bg-[#0F766E] text-white';

  const kickerColor = accentTone === 'blue' ? 'text-[#2563EB]' : 'text-[#0D9488]';

  return (
    <article className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 relative bg-[#F1F5F9] min-h-[220px]">
          <SafeImage
            src={project.image}
            alt={`Иллюстрация проекта «${project.title}»`}
            fallbackTitle={project.title}
            className="w-full h-full object-cover lg:absolute lg:inset-0"
          />
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className={`text-xs font-semibold ${kickerColor}`}>{project.formatLabel}</p>
            <h3 className="text-2xl font-bold text-[#0F172A] mt-2 tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-[#475569] mt-1">{project.subtitle}</p>
            <p className="text-[15px] text-[#334155] leading-relaxed mt-3">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B]">
              {project.topics.map((topic, idx) => (
                <span key={topic} className="inline-flex items-center gap-2">
                  <span>{topic}</span>
                  {idx < project.topics.length - 1 && <span aria-hidden="true">·</span>}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${primaryBtnClass}`}
            >
              <span>Открыть сайт проекта</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setShowEmbed((prev) => !prev)}
              aria-expanded={showEmbed}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#334155] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MonitorPlay className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{showEmbed ? 'Скрыть окно предпросмотра' : 'Встроенный предпросмотр'}</span>
              {showEmbed ? (
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {showEmbed && (
        <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <p className="text-xs text-[#475569]">
              Окно предпросмотра проекта «{project.title}». Если браузер ограничивает встраивание внешнего ресурса, откройте сайт напрямую в новой вкладке.
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>Открыть на весь экран</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="rounded-xl overflow-hidden border border-[#E2E8F0] bg-white h-[460px]">
            <iframe
              src={project.url}
              title={`Интерактивный проект ${project.title}`}
              className="w-full h-full border-0"
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        </div>
      )}
    </article>
  );
}
