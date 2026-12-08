import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface WindowFrameProps {
  id: string;
  title: string;
  filePath: string;
  icon: ReactNode;
  rightSlot?: ReactNode;
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}

/**
 * Liquid Glass Cyber OS Window Frame with fast, mobile-friendly GPU entrance.
 */
export function WindowFrame({
  id,
  title,
  filePath,
  icon,
  rightSlot,
  children,
  className = '',
  immediate = false,
}: WindowFrameProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      aria-label={title}
      initial={shouldReduceMotion || immediate ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
      className={`cyber-window scroll-mt-20 sm:scroll-mt-24 overflow-hidden rounded-2xl sm:rounded-3xl ${className}`}
    >
      {/* Liquid Glass OS Window Titlebar */}
      <div className="relative flex items-center justify-between gap-4 border-b border-white/10 bg-gradient-to-r from-white/[0.06] via-white/[0.02] to-transparent px-4 sm:px-5 py-3 sm:py-3.5">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00e5ff]/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00ff9c]/85" />
          </div>

          <span className="text-[#00ff9c] shrink-0">{icon}</span>
          <span className="font-display text-sm font-semibold text-white truncate">{title}</span>
          <span className="hidden md:inline font-mono text-xs text-slate-400 truncate">
            {filePath}
          </span>
        </div>

        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>

      {/* Generous breathable content area */}
      <div className="p-5 sm:p-8 lg:p-10">{children}</div>
    </motion.section>
  );
}
