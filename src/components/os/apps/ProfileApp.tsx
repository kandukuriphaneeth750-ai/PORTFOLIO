import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Crosshair,
  FolderGit2,
  GraduationCap,
  MapPin,
  Rocket,
  Shield,
  Terminal,
} from 'lucide-react';
import { portfolioData } from '../../../data/portfolioData';
import { getSafeHttpsUrl } from '../../../utils/safeUrl';
import { AnimatedCounter } from '../../AnimatedCounter';
import { LiquidCard } from '../LiquidCard';

interface ProfileAppProps {
  photoUrl: string;
  onJumpTo: (sectionId: string) => void;
}

function CyberRoleTyper({ roles }: { roles: string[] }) {
  const shouldReduceMotion = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);
  const [chars, setChars] = useState(0);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const word = roles[roleIdx];
    let delay = erasing ? 38 : 72;
    if (!erasing && chars === word.length) delay = 1750;
    else if (erasing && chars === 0) delay = 260;

    const id = window.setTimeout(() => {
      if (!erasing && chars < word.length) setChars((c) => c + 1);
      else if (!erasing && chars === word.length) setErasing(true);
      else if (erasing && chars > 0) setChars((c) => c - 1);
      else {
        setErasing(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(id);
  }, [roles, roleIdx, chars, erasing, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return <span className="font-mono font-semibold text-[#00ff9c]">{roles.join(' · ')}</span>;
  }

  return (
    <span className="font-mono font-semibold text-[#00ff9c]">
      {roles[roleIdx].slice(0, chars)}
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-5 w-[2px] align-middle bg-[#00e5ff] animate-cursor-blink"
      />
    </span>
  );
}

const MINDSET_STYLES = {
  cyan: {
    icon: Shield,
    badge: 'text-[#00e5ff] border-[#00e5ff]/25 bg-[#00e5ff]/10',
    label: 'text-[#00e5ff]',
  },
  green: {
    icon: Crosshair,
    badge: 'text-[#00ff9c] border-[#00ff9c]/25 bg-[#00ff9c]/10',
    label: 'text-[#00ff9c]',
  },
  amber: {
    icon: Rocket,
    badge: 'text-amber-300 border-amber-400/25 bg-amber-400/10',
    label: 'text-amber-300',
  },
};

export function ProfileApp({ photoUrl, onJumpTo }: ProfileAppProps) {
  const { person, highlights, contact } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-10">
      {/* Executive Cyber Hero Split */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left: Staggered Fluid Typographic Identity & Liquid CTAs */}
        <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs sm:text-sm text-slate-300"
          >
            <span className="font-semibold text-[#00ff9c]">{person.terminalCommand}</span>
            <span aria-hidden="true" className="text-slate-600">
              /
            </span>
            <span className="text-[#00e5ff]">{person.education.degree}</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="text-slate-400">{person.education.university}</span>
          </motion.div>

          <motion.h1
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight text-white"
          >
            Kandukuri <span className="text-cyber-gradient">Phaneeth</span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="flex flex-wrap items-center gap-2 text-base sm:text-xl text-slate-300"
          >
            <span className="text-slate-400">Targeting</span>
            <CyberRoleTyper roles={person.careerGoals} />
          </motion.p>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="max-w-xl text-base leading-relaxed text-slate-300"
          >
            {person.tagline}
          </motion.p>

          {/* Education & Location Info Line */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm text-slate-300"
          >
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[#00ff9c] shrink-0" aria-hidden="true" />
              <span>
                {person.education.year} · {person.education.university}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <MapPin className="h-4 w-4 text-[#00e5ff] shrink-0" aria-hidden="true" />
              <span>{person.education.location}</span>
            </span>
          </motion.div>

          {/* Liquid Primary + Glass Secondary CTA Pair */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              onClick={() => onJumpTo('projects')}
              className="liquid-btn group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00ff9c] to-[#00e5ff] px-5 py-3 text-sm font-bold text-[#050912] hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              onClick={() => onJumpTo('terminal')}
              className="cyber-card inline-flex items-center gap-2 rounded-xl px-5 py-3 font-mono text-sm font-medium text-slate-100 hover:text-[#00ff9c] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Terminal className="h-4 w-4 text-[#00e5ff]" aria-hidden="true" />
              <span>Try Interactive Terminal</span>
            </motion.button>
          </motion.div>

          {/* Unboxed Social Links (Validated HTTPS) */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 font-mono text-xs text-slate-400">
            <a
              href={getSafeHttpsUrl(contact.github)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00ff9c] transition-colors"
            >
              GitHub
            </a>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <a
              href={getSafeHttpsUrl(contact.linkedin)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00e5ff] transition-colors"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <a
              href={getSafeHttpsUrl(contact.tryhackmeUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00ff9c] transition-colors"
            >
              TryHackMe (@{person.handle})
            </a>
          </div>
        </div>

        {/* Right: Floating Liquid Glass Portrait Frame */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
            }
            className="relative w-full max-w-[300px] sm:max-w-[310px] will-change-transform"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(0,255,156,0.22) 0%, rgba(0,229,255,0.14) 44%, transparent 72%)',
              }}
            />

            <div className="cyber-card relative overflow-hidden rounded-3xl p-2.5 border-[#00ff9c]/35">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src={photoUrl}
                  alt={`${person.name} portrait`}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t-2 border-l-2 border-[#050912]/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t-2 border-r-2 border-[#050912]/40"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 px-2 pb-1">
                <div>
                  <p className="font-display text-sm font-semibold text-white">{person.name}</p>
                  <p className="font-mono text-[11px] text-[#00e5ff]">
                    Cybersecurity Student &amp; Founder
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#00ff9c]">ID·01</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Verified Highlights Row (Liquid Glass Cards) */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 border-t border-white/10 pt-8">
        {highlights.map((item, idx) => (
          <LiquidCard
            key={item.id}
            accent={idx % 2 === 0 ? 'green' : 'cyan'}
            delay={idx * 0.06}
            className="p-4 sm:p-5"
          >
            <div className="text-2xl sm:text-3xl font-bold text-[#00ff9c]">
              <AnimatedCounter
                value={item.numericValue}
                fallback={item.displayFallback}
                suffix={item.suffix}
              />
            </div>
            <p className="mt-1.5 text-sm font-semibold text-white">{item.label}</p>
            <p className="mt-0.5 text-xs text-slate-400">{item.detail}</p>
          </LiquidCard>
        ))}
      </div>

      {/* Dual-Mindset 3-Column Liquid Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {person.dualMindset.map((item, idx) => {
          const style = MINDSET_STYLES[item.accent];
          const Icon = style.icon;
          return (
            <LiquidCard key={item.side} accent={item.accent} delay={idx * 0.08} className="p-5">
              <div className="flex items-center justify-between gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${style.badge}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className={`font-mono text-xs ${style.label}`}>{item.side}</span>
              </div>
              <h2 className="mt-4 font-display text-base font-semibold text-white">
                {item.focus}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.summary}</p>
            </LiquidCard>
          );
        })}
      </div>
    </div>
  );
}
