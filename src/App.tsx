import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useScroll } from 'motion/react';
import {
  ArrowUp,
  Cpu,
  Flag,
  FolderGit2,
  Mail,
  Menu,
  Terminal,
  UserCheck,
  X,
} from 'lucide-react';
import { portfolioData } from './data/portfolioData';
import { CyberWallpaper } from './components/os/CyberWallpaper';
import { CyberBoot } from './components/os/CyberBoot';
import { WindowFrame } from './components/os/WindowFrame';
import { ProfileApp } from './components/os/apps/ProfileApp';
import { ProjectsApp } from './components/os/apps/ProjectsApp';
import { ArsenalApp } from './components/os/apps/ArsenalApp';
import { LabsApp } from './components/os/apps/LabsApp';
import { TerminalApp } from './components/os/apps/TerminalApp';
import { ContactApp } from './components/os/apps/ContactApp';

const NAV_ITEMS = [
  { id: 'profile', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'labs', label: 'Labs & Certs' },
  { id: 'terminal', label: 'Terminal' },
];

export default function App() {
  const [bootDone, setBootDone] = useState(false);
  const [activeSection, setActiveSection] = useState('profile');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();

  const handleBootComplete = useCallback(() => {
    setBootDone(true);
  }, []);

  const jumpToSection = useCallback((id: string) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  // Track active section cleanly as the visitor scrolls
  useEffect(() => {
    const ids = ['profile', 'projects', 'skills', 'labs', 'terminal', 'contact'];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-28% 0px -56% 0px', threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const photoUrl = portfolioData.os.profilePhoto;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-100">
        {/* Keyboard accessibility skip link */}
        <a
          href="#main-workspace"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#00ff9c] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#050912]"
        >
          Skip to main content
        </a>

        {/* Fast, skippable Pure Cyber OS boot splash */}
        {!bootDone && <CyberBoot onComplete={handleBootComplete} />}

        {/* Top emerald-to-cyan scroll progress bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#00ff9c] via-[#00e5ff] to-sky-400 pointer-events-none will-change-transform"
        />

        {/* Refined Pure Cyber OS Topographic Backdrop */}
        <CyberWallpaper />

        {/* Sticky 3-Zone Liquid Glass Cyber OS Top Navigation Bar */}
        <header className="liquid-header sticky top-0 z-50">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
            {/* Zone 1: Brand Wordmark + Portrait Mini Avatar */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => jumpToSection('profile')}
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group"
            >
              <img
                src={photoUrl}
                alt=""
                referrerPolicy="no-referrer"
                className="h-8 w-8 rounded-lg border border-[#00ff9c]/45 object-cover object-top"
              />
              <span className="font-display text-base font-bold tracking-tight text-white group-hover:text-[#00ff9c] transition-colors">
                {portfolioData.os.osName}
              </span>
            </motion.button>

            {/* Zone 2: 5 Concise Single-Line Liquid Navigation Links */}
            <nav aria-label="Primary" className="hidden md:flex items-center gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToSection(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative rounded-xl px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive ? 'text-[#00ff9c]' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cyberNavIndicator"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl border border-[#00ff9c]/35 bg-[#00ff9c]/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action CTA + Mobile Hamburger */}
            <div className="flex items-center gap-3 shrink-0">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => jumpToSection('contact')}
                className="liquid-btn hidden md:inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00ff9c] to-[#00e5ff] px-4 py-2 text-xs sm:text-sm font-bold text-[#050912] hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </motion.button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-slate-200 hover:border-[#00ff9c]/50 hover:text-[#00ff9c] md:hidden transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Slide-Down Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                aria-label="Mobile Navigation"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
                className="border-b border-white/10 bg-[#070e1c]/98 px-5 pb-5 pt-2 md:hidden"
              >
                <div className="flex flex-col gap-1">
                  {[...NAV_ITEMS, { id: 'contact', label: 'Contact' }].map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => jumpToSection(item.id)}
                        className={`rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#00ff9c]/12 text-[#00ff9c]'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        {/* Main Tiled Cyber OS Workspace — Generous Spacing, Zero Overlapping Friction */}
        <main
          id="main-workspace"
          className="mx-auto max-w-6xl space-y-8 sm:space-y-12 px-4 sm:px-8 pt-6 sm:pt-12 pb-20"
        >
          {/* 1. Hero / Operator Dossier Window */}
          <WindowFrame
            id="profile"
            title="Operator Dossier"
            filePath="~/profile.id"
            icon={<UserCheck className="h-4 w-4" aria-hidden="true" />}
            immediate
          >
            <ProfileApp photoUrl={photoUrl} onJumpTo={jumpToSection} />
          </WindowFrame>

          {/* 2. Featured Projects Window */}
          <WindowFrame
            id="projects"
            title="Deployed Projects"
            filePath="~/projects.app"
            icon={<FolderGit2 className="h-4 w-4" aria-hidden="true" />}
          >
            <ProjectsApp />
          </WindowFrame>

          {/* 3. Skills / Security Arsenal Window */}
          <WindowFrame
            id="skills"
            title="Security Arsenal"
            filePath="~/arsenal.sys"
            icon={<Cpu className="h-4 w-4" aria-hidden="true" />}
          >
            <ArsenalApp />
          </WindowFrame>

          {/* 4. TryHackMe, Learning Roadmap, Certifications & Write-ups Window */}
          <WindowFrame
            id="labs"
            title="TryHackMe, Roadmap & Credentials"
            filePath="~/labs.thm"
            icon={<Flag className="h-4 w-4" aria-hidden="true" />}
          >
            <LabsApp />
          </WindowFrame>

          {/* 5. Interactive Cyber Terminal Window */}
          <WindowFrame
            id="terminal"
            title="Interactive Cyber Terminal"
            filePath="zsh — phaneeth@cyber-os"
            icon={<Terminal className="h-4 w-4" aria-hidden="true" />}
          >
            <TerminalApp photoUrl={photoUrl} onJumpTo={jumpToSection} />
          </WindowFrame>

          {/* 6. Direct Contact Window */}
          <WindowFrame
            id="contact"
            title="Direct Communications"
            filePath="~/comms.mail"
            icon={<Mail className="h-4 w-4" aria-hidden="true" />}
          >
            <ContactApp />
          </WindowFrame>
        </main>

        {/* Quiet Editorial Cyber Footer */}
        <footer className="border-t border-white/10 py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} {portfolioData.person.name} ·{' '}
              {portfolioData.person.education.degree}, {portfolioData.person.education.university}
            </p>

            <button
              type="button"
              onClick={() => jumpToSection('profile')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-[#00ff9c]/50 hover:text-[#00ff9c] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
