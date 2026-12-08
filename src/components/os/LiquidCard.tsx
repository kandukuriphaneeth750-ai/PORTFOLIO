import { ReactNode, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface LiquidCardProps {
  children: ReactNode;
  className?: string;
  accent?: 'green' | 'cyan' | 'amber';
  delay?: number;
}

const GLOW_COLORS = {
  green: 'rgba(0, 255, 156, 0.16)',
  cyan: 'rgba(0, 229, 255, 0.16)',
  amber: 'rgba(245, 158, 11, 0.16)',
};

/**
 * Interactive Liquid Glass card with fast GPU-only scroll reveal and
 * zero-rerender pointer-following sheen on desktop hover devices.
 */
export function LiquidCard({
  children,
  className = '',
  accent = 'green',
  delay = 0,
}: LiquidCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // Skip mouse sheen calculations completely on touch devices
    if (shouldReduceMotion || e.pointerType !== 'mouse' || !cardRef.current || !sheenRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    sheenRef.current.style.opacity = '1';
    sheenRef.current.style.background = `radial-gradient(320px circle at ${x}% ${y}%, ${GLOW_COLORS[accent]}, transparent 68%)`;
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !sheenRef.current) return;
    sheenRef.current.style.opacity = '0';
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.3,
        delay: Math.min(delay, 0.18),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`cyber-card overflow-hidden rounded-2xl ${className}`}
    >
      {/* Zero-rerender liquid caustic sheen (mouse devices only) */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
