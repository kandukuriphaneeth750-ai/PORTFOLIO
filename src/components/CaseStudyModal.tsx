import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, Github, ShieldCheck, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { getSafeHttpsUrl } from '../utils/safeUrl';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Liquid Glass Case Study modal rendered via React Portal directly on document.body
 * so it ALWAYS sits above the sticky top taskbar across all viewport sizes.
 */
export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#02050a]/90 p-3 sm:p-8 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="cyber-window cyber-window-active modal-scroll relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl sm:rounded-3xl p-5 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs text-[#00ff9c]">CASE STUDY REPORT</p>
                <h3
                  id="case-study-title"
                  className="mt-1 font-display text-2xl font-bold text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#00e5ff]">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:border-[#00ff9c]/60 hover:text-[#00ff9c] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {project.securityTested && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#00ff9c]/45 bg-[#00ff9c]/10 px-3 py-1.5 font-mono text-xs font-semibold text-[#00ff9c]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Security Tested — Hands-on web assessment performed</span>
              </div>
            )}

            <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-300">
              <div>
                <h4 className="font-display text-sm font-semibold text-white">Overview</h4>
                <p className="mt-1.5">{project.caseStudy.overview}</p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h4 className="font-display text-sm font-semibold text-white">
                  Tech Stack &amp; Architecture
                </h4>
                <p className="mt-1.5 font-mono text-xs text-[#00e5ff]">
                  {project.caseStudy.techStack}
                </p>
                <p className="mt-2">{project.caseStudy.architectureNotes}</p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h4 className="font-display text-sm font-semibold text-white">
                  Security Testing &amp; Hardening
                </h4>
                <p className="mt-1.5">{project.caseStudy.securityTesting}</p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h4 className="font-display text-sm font-semibold text-white">Key Takeaways</h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  {project.caseStudy.keyTakeaways.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={getSafeHttpsUrl(project.liveUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00ff9c] to-[#00e5ff] px-4 py-2 text-xs sm:text-sm font-bold text-[#050912] hover:brightness-110 transition-all whitespace-nowrap"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={getSafeHttpsUrl(project.githubUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:border-[#00e5ff]/60 hover:text-white transition-colors whitespace-nowrap"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-lg px-3 py-1.5 font-mono text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                Close [ESC]
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
