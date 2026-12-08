import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Shield } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

interface CyberBootProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  'Initializing PHANEETH OS kernel...',
  'Mounting /home/kandukuri_phaneeth ... OK',
  'Loading SOC & Pentest modules ... OK',
  'Starting desktop workspace ... READY',
];

/**
 * Fast, authentic Cyber OS boot overlay (~1s) with instant skip and reduced-motion bypass.
 */
export function CyberBoot({ onComplete }: CyberBootProps) {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (shouldReduceMotion) return false;
    try {
      return sessionStorage.getItem('phaneeth_os_booted') !== '1';
    } catch {
      return true;
    }
  });
  const [lineCount, setLineCount] = useState(1);

  useEffect(() => {
    if (!visible || shouldReduceMotion) {
      setVisible(false);
      onComplete();
      return;
    }

    const markDone = () => {
      try {
        sessionStorage.setItem('phaneeth_os_booted', '1');
      } catch {
        // Ignore storage errors in restricted environments
      }
      setVisible(false);
      onComplete();
    };

    const t1 = window.setTimeout(() => setLineCount(2), 140);
    const t2 = window.setTimeout(() => setLineCount(3), 290);
    const t3 = window.setTimeout(() => setLineCount(4), 440);
    const t4 = window.setTimeout(markDone, 660);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [visible, shouldReduceMotion, onComplete]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem('phaneeth_os_booted', '1');
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#04070d] px-6"
        >
          <div className="cyber-window cyber-window-active w-full max-w-md rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-3 border-b border-[#00ff9c]/20 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00ff9c]/40 bg-[#00ff9c]/10 text-[#00ff9c]">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-base font-bold tracking-wide text-white">
                  {portfolioData.os.osName}
                </p>
                <p className="font-mono text-xs text-[#00e5ff]">
                  {portfolioData.os.kernelLabel}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 font-mono text-xs">
              {BOOT_LINES.slice(0, lineCount).map((line, i) => (
                <p key={i} className="text-slate-300">
                  <span className="text-[#00ff9c] mr-2">[OK]</span>
                  {line}
                </p>
              ))}
              <span className="inline-block h-3.5 w-2 bg-[#00ff9c] animate-cursor-blink" />
            </div>

            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="h-full origin-left bg-gradient-to-r from-[#00ff9c] to-[#00e5ff]"
              />
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleSkip}
                className="font-mono text-xs text-slate-400 hover:text-[#00ff9c] transition-colors cursor-pointer"
              >
                Skip boot
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
