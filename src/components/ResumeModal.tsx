import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { lockBodyScroll, unlockBodyScroll } from '../lib/scrollLock';
import { ResumeCase, ResumeKvRow } from '../types';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function KvTable({ rows }: { rows: ResumeKvRow[] }) {
  return (
    <div className="space-y-1.5">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-[7.5rem_1fr] sm:grid-cols-[9.5rem_1fr] gap-x-3 text-[12px] sm:text-[13px] leading-relaxed">
          <div className="font-semibold text-[#1F4E79]">{row.label}</div>
          <div className="text-[#222222]">
            {Array.isArray(row.value) ? (
              row.value.map((line) => <div key={line}>{line}</div>)
            ) : (
              row.value
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function CaseBlock({ item }: { item: ResumeCase; key?: string }) {
  return (
    <div className="space-y-1.5 pt-1">
      <div className="text-[12px] sm:text-[13px] leading-snug">
        <span className="font-bold text-[#111111]">{item.title}</span>
        {item.subtitle && <span className="text-[#555555]"> · {item.subtitle}</span>}
      </div>
      <div className="space-y-1">
        {item.rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[4.6rem_1fr] sm:grid-cols-[5.4rem_1fr] gap-x-3 text-[12px] sm:text-[13px] leading-relaxed">
            <div className="text-[#8A8F98]">{row.label}</div>
            <div className="text-[#222222]">
              {row.lines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const resume = portfolioData.resume;
  const pdfHref = `${import.meta.env.BASE_URL}${portfolioData.personal.resumePdf}`;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.classList.add('resume-modal-open');
      lockBodyScroll();
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.classList.remove('resume-modal-open');
      if (isOpen) unlockBodyScroll();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    document.documentElement.classList.add('printing-resume');
    const restore = () => {
      document.documentElement.classList.remove('printing-resume');
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    window.print();
  };

  return (
    <AnimatePresence>
      <div
        id="resume-modal-backdrop"
        className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-slate-950/75 backdrop-blur-md print:static print:p-0 print:overflow-visible print:bg-transparent print:block"
        onClick={onClose}
      >
        <motion.div
          id="resume-modal-card"
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-white text-[#111111] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] print:max-h-none print:overflow-visible print:rounded-none print:shadow-none"
        >
          <div className="no-print p-3 sm:p-5 bg-slate-900 text-white flex items-center justify-between gap-2 shrink-0 border-b border-slate-800">
            <div className="min-w-0">
              <span className="font-bold text-sm sm:text-base block truncate">Резюме</span>
              <span className="text-[11px] text-slate-400 truncate block">Фуллстек-разработчик</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={pdfHref}
                download={portfolioData.personal.resumeDownloadName}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-slate-900 text-xs font-semibold hover:bg-slate-100 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden xs:inline sm:inline">Скачать PDF</span>
                <span className="sm:hidden">PDF</span>
              </a>
              <button
                id="print-resume-btn"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Печать</span>
              </button>
              <button
                onClick={onClose}
                aria-label="Закрыть окно"
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            id="resume-sheet"
            className="px-5 py-6 sm:px-10 sm:py-9 overflow-y-auto bg-white text-[#111111] print:overflow-visible print:p-0 print:max-h-none"
            style={{ fontFamily: 'Calibri, "Segoe UI", Arial, sans-serif' }}
          >
            <header className="pb-3 border-b border-[#c5d4e8] flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div>
                <h1 className="text-[22px] sm:text-[26px] font-bold leading-tight tracking-tight text-[#111111]">
                  {resume.fullName}
                </h1>
                <p className="mt-1 text-[11px] sm:text-[12px] font-semibold tracking-[0.08em] sm:tracking-[0.22em] text-[#1F4E79] break-words">
                  {resume.title}
                </p>
              </div>
              <div className="text-[11px] sm:text-[12px] text-[#555555] leading-relaxed sm:text-right">
                <div>{resume.email}</div>
                <div>
                  {resume.phone} · {resume.telegram}
                </div>
                <a
                  href={portfolioData.personal.githubUrl}
                  className="text-[#1155CC] underline-offset-2 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {resume.github}
                </a>
                <div>{resume.location}</div>
              </div>
            </header>

            <section className="pt-4 space-y-1.5">
              <h2 className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1F4E79] border-b border-[#c5d4e8] pb-1">
                Профиль
              </h2>
              {resume.profile.map((paragraph) => (
                <p key={paragraph} className="text-[12px] sm:text-[13px] leading-relaxed text-[#222222]">
                  {paragraph}
                </p>
              ))}
            </section>

            <section className="pt-4 space-y-2">
              <h2 className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1F4E79] border-b border-[#c5d4e8] pb-1">
                Технологии
              </h2>
              <KvTable rows={resume.technologies} />
            </section>

            <section className="pt-4 space-y-2">
              <h2 className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1F4E79] border-b border-[#c5d4e8] pb-1">
                Нейросети и автоматизация
              </h2>
              <KvTable rows={resume.ai} />
            </section>

            <section className="pt-4 space-y-4">
              <h2 className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1F4E79] border-b border-[#c5d4e8] pb-1">
                Опыт работы
              </h2>
              {resume.jobs.map((job) => (
                <div key={job.title} className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <div className="text-[13px] leading-snug">
                      <span className="font-bold text-[#111111]">{job.title}</span>
                      {job.role && <span className="text-[#555555]"> · {job.role}</span>}
                    </div>
                    <div className="text-[11px] sm:text-[12px] text-[#555555]">{job.period}</div>
                  </div>
                  {job.intro && (
                    <p className="text-[12px] sm:text-[13px] leading-relaxed text-[#222222]">{job.intro}</p>
                  )}
                  {job.bullets && (
                    <ul className="list-disc pl-5 space-y-0.5 text-[12px] sm:text-[13px] leading-relaxed text-[#222222]">
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {job.projects.map((project) => (
                    <CaseBlock key={project.title} item={project} />
                  ))}
                </div>
              ))}
            </section>

            <section className="pt-4 space-y-2">
              <h2 className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1F4E79] border-b border-[#c5d4e8] pb-1">
                Пет-проекты
              </h2>
              {resume.pets.map((pet) => (
                <CaseBlock key={pet.title} item={pet} />
              ))}
            </section>

            <section className="pt-4 space-y-2">
              <h2 className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1F4E79] border-b border-[#c5d4e8] pb-1">
                Образование и языки
              </h2>
              <KvTable rows={resume.education} />
            </section>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
