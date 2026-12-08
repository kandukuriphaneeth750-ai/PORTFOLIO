import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BookOpen, ExternalLink, Github, Globe, Lock, ShieldCheck } from 'lucide-react';
import { portfolioData, ProjectItem } from '../../../data/portfolioData';
import { getSafeHttpsUrl } from '../../../utils/safeUrl';
import { CaseStudyModal } from '../../CaseStudyModal';
import { LiquidCard } from '../LiquidCard';

function CyberBrowserMockup({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);
  const host = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div className="overflow-hidden rounded-xl border border-white/15 bg-[#040812]">
      <div className="flex items-center gap-2.5 border-b border-white/10 bg-white/[0.04] px-3 py-2">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#00ff9c]/80" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-white/10 bg-[#050912]/80 px-2.5 py-1 font-mono text-[11px] text-slate-400">
          <Lock className="h-3 w-3 shrink-0 text-[#00ff9c]" aria-hidden="true" />
          <span className="truncate">{host}</span>
        </div>
      </div>

      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#04070d]">
        {!imgError ? (
          <img
            src={project.previewImage}
            alt={project.previewImageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <Globe className="h-10 w-10 text-[#00e5ff]" aria-hidden="true" />
            <p className="mt-2 font-display text-sm font-semibold text-white">{project.title}</p>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070d]/70 via-transparent to-transparent"
        />
      </div>
    </div>
  );
}

export function ProjectsApp() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4">
        <p className="font-mono text-xs text-[#00ff9c]">DEPLOYED SYSTEMS</p>
        <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
          Featured <span className="text-cyber-gradient">Projects &amp; Security Practice</span>
        </h2>
        <p className="mt-1.5 text-sm text-slate-400">
          Live applications deployed on Vercel — combining practical product building with hands-on web security testing.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {portfolioData.projects.map((project, idx) => (
          <LiquidCard
            key={project.id}
            accent={project.securityTested ? 'green' : 'cyan'}
            delay={idx * 0.1}
            className="p-5 sm:p-6"
          >
            <article className="group flex h-full flex-col">
              <CyberBrowserMockup project={project} />

              <div className="mt-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">{project.title}</h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-[#00e5ff]">{project.subtitle}</p>
                </div>

                {project.securityTested && (
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#00ff9c]/45 bg-[#00ff9c]/12 px-3 py-1 font-mono text-xs font-semibold text-[#00ff9c] shadow-[0_0_20px_rgba(0,255,156,0.22)] whitespace-nowrap shrink-0">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Security Tested</span>
                  </span>
                )}
              </div>

              <p className="mt-2.5 font-mono text-xs text-slate-400">
                {project.tags.join(' · ')}
              </p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                {project.description}
              </p>

              <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5 text-xs">
                <p className="text-slate-300">
                  <span className="font-mono text-slate-400">Role: </span>
                  {project.role}
                </p>
                {project.securitySummary && (
                  <p className="text-[#00ff9c]/90">
                    <span className="font-mono text-[#00ff9c]">Security Test: </span>
                    {project.securitySummary}
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-1">
                <motion.a
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  href={getSafeHttpsUrl(project.liveUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-btn inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00ff9c] to-[#00e5ff] px-4 py-2 text-xs font-bold text-[#050912] hover:brightness-110 transition-all whitespace-nowrap"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.a>

                <motion.a
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  href={getSafeHttpsUrl(project.githubUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={project.githubPlaceholderNote ?? 'GitHub'}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-[#00e5ff]/60 hover:text-white transition-colors whitespace-nowrap"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </motion.a>

                <motion.button
                  type="button"
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#00ff9c]/35 bg-[#00ff9c]/10 px-3.5 py-2 text-xs font-medium text-[#00ff9c] hover:bg-[#00ff9c]/20 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Case Study</span>
                </motion.button>
              </div>
            </article>
          </LiquidCard>
        ))}
      </div>

      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
