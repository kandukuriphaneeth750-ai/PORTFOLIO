import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  Bug,
  Code2,
  Network,
  Radar,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import { portfolioData, SkillItem, SkillLevel } from '../../../data/portfolioData';
import { LiquidCard } from '../LiquidCard';

const ICON_MAP = {
  terminal: Terminal,
  network: Network,
  radar: Radar,
  'shield-alert': ShieldAlert,
  activity: Activity,
  bug: Bug,
  code: Code2,
};

const ACCENT_STYLE = {
  green: {
    icon: 'border-[#00ff9c]/35 bg-[#00ff9c]/10 text-[#00ff9c]',
    bar: 'bg-[#00ff9c]',
    label: 'text-[#00ff9c]',
  },
  cyan: {
    icon: 'border-[#00e5ff]/35 bg-[#00e5ff]/10 text-[#00e5ff]',
    bar: 'bg-[#00e5ff]',
    label: 'text-[#00e5ff]',
  },
  amber: {
    icon: 'border-amber-400/35 bg-amber-400/10 text-amber-300',
    bar: 'bg-amber-400',
    label: 'text-amber-300',
  },
};

const LEVEL_SEGMENTS: Record<SkillLevel, number> = {
  Learning: 1,
  Comfortable: 2,
  Strong: 3,
};

function CyberSkillCard({ skill, index }: { skill: SkillItem; index: number }) {
  const Icon = ICON_MAP[skill.icon];
  const style = ACCENT_STYLE[skill.accent];
  const activeSteps = LEVEL_SEGMENTS[skill.level];

  return (
    <LiquidCard accent={skill.accent} delay={index * 0.05} className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${style.icon}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>

        {/* Honest qualitative proficiency level (Learning / Comfortable / Strong) — no fake % */}
        <div className="text-right">
          <span className={`font-mono text-xs font-semibold ${style.label}`}>{skill.level}</span>
          <div
            className="mt-1.5 flex items-center justify-end gap-1"
            aria-label={`Level: ${skill.level}`}
          >
            {[1, 2, 3].map((step) => (
              <span
                key={step}
                className={`h-1.5 w-4 rounded-full ${
                  step <= activeSteps ? style.bar : 'bg-white/10'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <h3 className="mt-4 font-display text-base font-semibold text-white">{skill.name}</h3>
      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300">{skill.focus}</p>
    </LiquidCard>
  );
}

export function ArsenalApp() {
  const [filter, setFilter] = useState<string>('all');
  const categories = portfolioData.skillCategories;
  const visible = filter === 'all' ? categories : categories.filter((c) => c.id === filter);

  const tabs = [
    { id: 'all', title: 'All' },
    ...categories.map((cat) => ({ id: cat.id, title: cat.title })),
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs text-[#00ff9c]">TECHNICAL ARSENAL</p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
            Tools &amp; <span className="text-cyber-gradient">Core Foundations</span>
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            Honest skill levels from real labs &amp; projects — Learning, Comfortable, or Strong.
          </p>
        </div>

        {/* Liquid spring segmented filter tabs */}
        <div
          role="tablist"
          aria-label="Filter security skills"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/15 bg-white/[0.04] p-1 backdrop-blur-md self-start sm:self-auto"
        >
          {tabs.map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setFilter(tab.id)}
                className={`relative rounded-lg px-3 py-1.5 font-mono text-xs whitespace-nowrap transition-colors cursor-pointer ${
                  isSelected ? 'font-bold text-[#050912]' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skillsLiquidPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00ff9c] to-[#00e5ff] shadow-[0_4px_16px_rgba(0,255,156,0.3)]"
                  />
                )}
                <span className="relative z-10">{tab.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-7">
        {visible.map((cat) => (
          <div key={cat.id}>
            <div className="mb-3 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-lg font-semibold text-white">{cat.title}</h3>
              <p className="text-xs text-slate-400">{cat.subtitle}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((skill, idx) => (
                <CyberSkillCard key={skill.id} skill={skill} index={idx} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
