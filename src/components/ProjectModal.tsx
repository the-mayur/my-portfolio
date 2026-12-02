import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';
import { GitHubIcon } from './BrandIcons';

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05080B]/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#0E1A24]/15 bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#0E1A24]/10 pb-4">
              <div>
                <span className="font-mono text-xs font-bold text-[#00B4F0]">{project.tag}</span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#05080B]">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#0E1A24]/70">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#0E1A24]/15 bg-[#F4FAFF] text-[#05080B] hover:border-[#00B4F0] hover:text-[#00B4F0]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ProjectVisual type={project.visualType} />

            <div className="mt-5 space-y-4">
              <div>
                <h4 className="font-mono text-xs font-bold text-[#00B4F0]">OVERVIEW</h4>
                <p className="mt-1 text-sm leading-relaxed text-[#0E1A24]/85">{project.description}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold text-[#05080B]">KEY CONTRIBUTION</h4>
                <p className="mt-1 text-sm leading-relaxed text-[#0E1A24]/85">{project.contribution}</p>
              </div>

              <div className="space-y-2">
                {project.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2 text-xs text-[#0E1A24]/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00B4F0]" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0E1A24]/10 pt-4">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#0E1A24]/12 bg-[#F4FAFF] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0E1A24]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#00B4F0] px-4 py-2 font-display text-xs font-bold text-[#05080B] transition hover:brightness-110"
                  >
                    <span>Visit Live Site</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#0E1A24]/20 bg-[#F4FAFF] px-4 py-2 font-mono text-xs font-semibold text-[#0E1A24] transition hover:border-[#00B4F0] hover:text-[#00B4F0]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
