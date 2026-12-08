import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Award,
  BookMarked,
  ExternalLink,
  Flag,
  Layers,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';
import { CertificationItem, portfolioData, WriteUpItem } from '../../../data/portfolioData';
import { getSafeHttpsUrl } from '../../../utils/safeUrl';
import { LiquidCard } from '../LiquidCard';

const STAGE_STYLES = {
  cyan: { node: 'bg-[#00e5ff] shadow-[0_0_14px_rgba(0,229,255,0.9)]', status: 'text-[#00e5ff]' },
  green: { node: 'bg-[#00ff9c] shadow-[0_0_14px_rgba(0,255,156,0.9)]', status: 'text-[#00ff9c]' },
  amber: { node: 'bg-amber-400 shadow-[0_0_14px_rgba(245,158,11,0.9)]', status: 'text-amber-300' },
};

export function LabsApp() {
  const { tryHackMe, learningRoadmap, certifications, certificationsComingSoon, writeUps } =
    portfolioData;
  const shouldReduceMotion = useReducedMotion();
  const [selectedPost, setSelectedPost] = useState<WriteUpItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedPost && !selectedCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPost(null);
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPost, selectedCert]);

  const portalRoot = typeof document !== 'undefined' ? document.body : null;

  return (
    <div className="space-y-10">
      <div className="border-b border-white/10 pb-4">
        <p className="font-mono text-xs text-[#00ff9c]">LABS, ROADMAP &amp; CREDENTIALS</p>
        <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
          TryHackMe, <span className="text-cyber-gradient">Certifications &amp; Write-ups</span>
        </h2>
      </div>

      {/* TryHackMe + Currently Learning Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* TryHackMe Card */}
        <div className="lg:col-span-5">
          <LiquidCard accent="green" className="h-full p-6">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00ff9c]/40 bg-[#00ff9c]/10 text-[#00ff9c]">
                    <Flag className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-[#00ff9c]">PRACTICE LABS</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white">TryHackMe</h3>
                <p className="mt-0.5 font-mono text-xs text-[#00e5ff]">@{tryHackMe.username}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {tryHackMe.currentFocus}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-2 border-y border-white/10 py-3.5 text-center">
                  <div>
                    <p className="font-mono text-xs sm:text-sm font-bold text-white tabular-nums">
                      {tryHackMe.rank}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">Rank</p>
                  </div>
                  <div className="border-x border-white/10">
                    <p className="font-mono text-xs sm:text-sm font-bold text-white tabular-nums">
                      {tryHackMe.badges}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">Badges</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs sm:text-sm font-bold text-white tabular-nums">
                      {tryHackMe.roomsCompleted}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">Rooms</p>
                  </div>
                </div>
              </div>

              <motion.a
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                href={getSafeHttpsUrl(tryHackMe.profileUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-btn mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00ff9c] to-[#00e5ff] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#050912] hover:brightness-110 transition-all"
              >
                <span>Open TryHackMe Profile</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </div>
          </LiquidCard>
        </div>

        {/* Currently Learning Animated Timeline */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#00e5ff]" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-white">Currently Learning</h3>
          </div>

          <div className="relative pl-6">
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-[7px] top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#00e5ff] via-[#00ff9c] to-amber-400"
            />
            <div className="space-y-4">
              {learningRoadmap.map((stage, idx) => {
                const st = STAGE_STYLES[stage.accent];
                return (
                  <div key={stage.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[22px] top-5 h-3 w-3 rounded-full border-2 border-[#090f1c] ${st.node}`}
                    />
                    <LiquidCard accent={stage.accent} delay={idx * 0.08} className="p-4 sm:p-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-white">
                          {stage.title}
                        </h4>
                        <span className={`font-mono text-xs ${st.status}`}>{stage.status}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {stage.description}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-slate-400">
                        {stage.focusAreas.join(' · ')}
                      </p>
                    </LiquidCard>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Certifications Grid with Real Certificate Previews + Portal Lightbox Viewer */}
      <div>
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
          <h3 className="font-display text-xl font-semibold text-white">Certifications</h3>
          <span className="font-mono text-xs text-slate-400">
            Click any certificate to inspect full resolution
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <LiquidCard key={cert.id} accent="cyan" delay={idx * 0.08} className="p-4">
              <div className="group flex h-full flex-col">
                {cert.image && (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`View full certificate: ${cert.title}`}
                    className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/15 bg-white cursor-pointer"
                  >
                    <img
                      src={cert.image}
                      alt={`${cert.title} — ${cert.issuer}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg border border-[#00ff9c]/45 bg-[#050912]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-[#00ff9c] backdrop-blur-md">
                      <ZoomIn className="h-3 w-3" aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  </button>
                )}

                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#00ff9c]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Verified</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">{cert.date}</span>
                </div>

                <h4 className="mt-2.5 font-display text-base font-semibold leading-snug text-white">
                  {cert.title}
                </h4>
                <p className="mt-1 text-xs font-medium text-[#00e5ff]">{cert.issuer}</p>

                {cert.badgeNote && (
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-300">
                    {cert.badgeNote}
                  </p>
                )}

                {cert.certificateId && (
                  <p className="mt-3 border-t border-white/10 pt-2.5 font-mono text-[11px] text-slate-400">
                    ID: <span className="text-slate-200">{cert.certificateId}</span>
                  </p>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {cert.image && (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#00ff9c] hover:underline cursor-pointer"
                    >
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Full Certificate</span>
                    </button>
                  )}
                  {cert.credentialUrl && (
                    <a
                      href={getSafeHttpsUrl(cert.credentialUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#00e5ff] hover:underline"
                    >
                      <span>Verify Online</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </LiquidCard>
          ))}

          {/* Glowing "Coming Soon" Cybersecurity Certs Card */}
          <LiquidCard
            accent="green"
            delay={certifications.length * 0.08}
            className={`p-5 ${certifications.length === 0 ? 'md:col-span-2 lg:col-span-3' : ''}`}
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00ff9c]/40 bg-[#00ff9c]/10 text-[#00ff9c] shadow-[0_0_20px_rgba(0,255,156,0.2)]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-xs font-semibold text-[#00ff9c]">COMING SOON</p>
                <h4 className="mt-1 font-display text-lg font-bold text-white">
                  {certificationsComingSoon.title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                  {certificationsComingSoon.description}
                </p>
              </div>
              <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-[#00e5ff]">
                {certificationsComingSoon.plannedTargets}
              </p>
            </div>
          </LiquidCard>
        </div>
      </div>

      {/* Blog / CTF Write-ups */}
      <div>
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
          <h3 className="font-display text-xl font-semibold text-white">
            Blog &amp; CTF Write-ups
          </h3>
          <span className="font-mono text-xs text-slate-400">
            Upcoming walkthroughs &amp; assessment logs
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {writeUps.map((post, idx) => (
            <LiquidCard key={post.id} accent="cyan" delay={idx * 0.07} className="p-5">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-[#00e5ff]">{post.category}</span>
                  <span className="text-slate-400">{post.dateLabel}</span>
                </div>
                <h4 className="mt-2.5 font-display text-base font-semibold leading-snug text-white">
                  {post.title}
                </h4>
                <p className="mt-2 flex-1 text-xs sm:text-sm leading-relaxed text-slate-300">
                  {post.summary}
                </p>
                <p className="mt-3 font-mono text-[11px] text-slate-400">
                  {post.topics.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedPost(post)}
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#00ff9c] hover:underline self-start cursor-pointer"
                >
                  <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview Outline</span>
                </button>
              </div>
            </LiquidCard>
          ))}
        </div>
      </div>

      {/* Fullscreen Certificate Lightbox Modal rendered via Portal ABOVE the top taskbar */}
      {portalRoot &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="cert-lightbox-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={() => setSelectedCert(null)}
                className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#02050a]/90 p-3 sm:p-8 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="cyber-window cyber-window-active flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl sm:rounded-3xl p-4 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3.5 sm:pb-4 shrink-0">
                    <div>
                      <p className="font-mono text-xs text-[#00ff9c]">
                        {selectedCert.issuer} · {selectedCert.date}
                      </p>
                      <h4
                        id="cert-lightbox-title"
                        className="mt-1 font-display text-base sm:text-xl font-bold text-white"
                      >
                        {selectedCert.title}
                      </h4>
                      {selectedCert.certificateId && (
                        <p className="mt-1 font-mono text-xs text-[#00e5ff]">
                          Certificate ID: {selectedCert.certificateId}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCert(null)}
                      aria-label="Close certificate viewer"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:border-[#00ff9c]/60 hover:text-[#00ff9c] transition-colors cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="modal-scroll mt-3.5 sm:mt-4 flex-1 overflow-y-auto">
                    {selectedCert.image && (
                      <div className="overflow-hidden rounded-2xl border border-white/15 bg-white p-1.5">
                        <img
                          src={selectedCert.image}
                          alt={`${selectedCert.title} full certificate`}
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="mx-auto max-h-[64dvh] w-full object-contain rounded-xl"
                        />
                      </div>
                    )}

                    {selectedCert.badgeNote && (
                      <p className="mt-3.5 sm:mt-4 text-xs sm:text-sm text-slate-300">
                        {selectedCert.badgeNote}
                      </p>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          portalRoot
        )}

      {/* Write-up Preview Modal rendered via Portal ABOVE the top taskbar */}
      {portalRoot &&
        createPortal(
          <AnimatePresence>
            {selectedPost && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="writeup-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={() => setSelectedPost(null)}
                className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#02050a]/90 p-3 sm:p-8 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="cyber-window cyber-window-active modal-scroll max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-2xl sm:rounded-3xl p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
                    <div>
                      <p className="font-mono text-xs text-[#00ff9c]">
                        {selectedPost.category} · {selectedPost.status}
                      </p>
                      <h4
                        id="writeup-title"
                        className="mt-1 font-display text-lg font-bold text-white"
                      >
                        {selectedPost.title}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedPost(null)}
                      aria-label="Close write-up preview"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:text-white cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-3 text-sm text-slate-300">{selectedPost.summary}</p>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-xs sm:text-sm text-slate-300">
                    {selectedPost.outline.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <p className="mt-4 font-mono text-xs text-[#00e5ff]">
                    Topics: {selectedPost.topics.join(' · ')}
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          portalRoot
        )}
    </div>
  );
}
