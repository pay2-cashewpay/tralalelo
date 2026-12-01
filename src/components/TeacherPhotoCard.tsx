import { useRef, type ChangeEvent } from 'react';
import { Camera, Mail, RotateCcw, UserRound } from 'lucide-react';

interface TeacherPhotoCardProps {
  photoDataUrl: string | null;
  onPhotoChange: (dataUrl: string | null) => void;
  onOpenContacts: () => void;
  compact?: boolean;
  sidebarVariant?: boolean;
}

export function TeacherPhotoCard({
  photoDataUrl,
  onPhotoChange,
  onOpenContacts,
  compact = false,
  sidebarVariant = false,
}: TeacherPhotoCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onPhotoChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-5">
      <div
        className={`relative overflow-hidden rounded-xl bg-gradient-to-b from-[#EFF6FF] to-[#F1F5F9] border border-[#E2E8F0] flex flex-col items-center justify-center text-center ${
          sidebarVariant ? 'aspect-[16/10]' : 'aspect-[4/5]'
        }`}
      >
        {photoDataUrl ? (
          <img
            src={photoDataUrl}
            alt="Фотография преподавателя информатики"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center justify-center px-3 py-4">
            <div
              className={`${
                sidebarVariant ? 'w-11 h-11 mb-2' : 'w-16 h-16 mb-3'
              } rounded-full bg-white border border-[#DBEAFE] flex items-center justify-center text-[#2563EB]`}
            >
              <UserRound
                className={sidebarVariant ? 'w-5 h-5' : 'w-8 h-8'}
                aria-hidden="true"
              />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#0F172A]">Место для вашего фото</p>
            {!sidebarVariant && (
              <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                Пришлите фото позже или загрузите его прямо сейчас для предпросмотра
              </p>
            )}
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        aria-label="Загрузить фото преподавателя"
        className="hidden"
      />

      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-[#1E3A8A] bg-[#EFF6FF] hover:bg-[#DBEAFE] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
        >
          <Camera className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{photoDataUrl ? 'Сменить фото' : 'Загрузить фото'}</span>
        </button>
        {photoDataUrl && (
          <button
            type="button"
            onClick={() => onPhotoChange(null)}
            aria-label="Сбросить фотографию"
            className="inline-flex items-center justify-center p-2 text-[#64748B] hover:text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-[#F1F5F9]">
        <p className="text-sm font-semibold text-[#0F172A]">Учитель информатики</p>
        <p className="text-xs text-[#64748B] mt-0.5">
          Учебный портал · 6–11 классы
        </p>

        {!compact && (
          <div className="mt-3 space-y-2">
            <a
              href="mailto:informatics.teacher@school.edu.by"
              className="flex items-center gap-2 text-xs text-[#334155] hover:text-[#2563EB] transition-colors break-all"
            >
              <Mail className="w-3.5 h-3.5 text-[#64748B] shrink-0" aria-hidden="true" />
              <span>informatics.teacher@school.edu.by</span>
            </a>
            <button
              type="button"
              onClick={onOpenContacts}
              className="text-xs font-medium text-[#2563EB] hover:text-[#1D4ED8] underline underline-offset-4 cursor-pointer"
            >
              Открыть контакты
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
