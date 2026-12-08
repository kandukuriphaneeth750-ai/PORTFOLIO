import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

interface AnimatedCounterProps {
  value: number | null;
  fallback: string;
  suffix?: string;
}

/**
 * Counts smoothly from 0 to a real numeric value once scrolled into view.
 * If value is null (an [ADD] placeholder), renders the placeholder string honestly
 * without inventing metrics.
 */
export function AnimatedCounter({ value, fallback, suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value ?? 0);

  useEffect(() => {
    if (value === null) return;
    if (!isInView) return;
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }

    let frameId = 0;
    const duration = 700;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic curve
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, isInView, shouldReduceMotion]);

  if (value === null) {
    return (
      <span ref={ref} className="font-mono tabular-nums text-cyan-300/90">
        {fallback}
      </span>
    );
  }

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}
