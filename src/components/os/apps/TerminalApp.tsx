import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw } from 'lucide-react';
import { portfolioData } from '../../../data/portfolioData';

interface TerminalAppProps {
  photoUrl: string;
  onJumpTo: (sectionId: string) => void;
}

interface HistoryEntry {
  id: number;
  command?: string;
  lines: { text: string; tone?: 'green' | 'cyan' | 'amber' | 'muted' | 'white' }[];
}

const QUICK_COMMANDS = [
  { cmd: 'whoami', desc: 'Bio & campus details' },
  { cmd: 'skills', desc: 'Tools & skill levels' },
  { cmd: 'projects', desc: 'Shipped apps & URLs' },
  { cmd: 'tryhackme', desc: 'Lab profile & handle' },
  { cmd: 'learning', desc: 'Active study tracks' },
  { cmd: 'contact', desc: 'Email & social links' },
  { cmd: 'help', desc: 'List all commands' },
];

export function TerminalApp({ photoUrl, onJumpTo }: TerminalAppProps) {
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const [entries, setEntries] = useState<HistoryEntry[]>([
    {
      id: 1,
      command: 'whoami',
      lines: [
        {
          text: `${portfolioData.person.name} — ${portfolioData.person.education.degree}`,
          tone: 'green',
        },
        {
          text: `${portfolioData.person.education.year} · ${portfolioData.person.education.university}, ${portfolioData.person.education.location}`,
          tone: 'cyan',
        },
        {
          text: `Target Roles: ${portfolioData.person.careerGoals.join(' | ')}`,
          tone: 'white',
        },
        {
          text: 'Click any quick command on the left or type a command below.',
          tone: 'muted',
        },
      ],
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [entries]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().slice(0, 120);
    if (!cmd) return;

    const normalized = cmd.toLowerCase();
    setCmdHistory((prev) => [cmd, ...prev.slice(0, 49)]);
    setHistoryCursor(-1);

    if (normalized === 'clear') {
      setEntries([]);
      return;
    }

    const pushLines = (lines: HistoryEntry['lines']) => {
      setEntries((prev) => [...prev.slice(-30), { id: Date.now() + Math.random(), command: cmd, lines }]);
    };

    if (normalized === 'help') {
      pushLines([
        { text: 'Supported PHANEETH OS commands:', tone: 'cyan' },
        { text: '  whoami       — Identity, university & positioning', tone: 'white' },
        { text: '  skills       — OS, Security Tools, Java & C++ levels', tone: 'white' },
        { text: '  projects     — FraudShield AI & Bioplastic live URLs', tone: 'white' },
        { text: '  tryhackme    — TryHackMe handle & lab focus', tone: 'white' },
        { text: '  learning     — SOC, Pentesting & Malware roadmap', tone: 'white' },
        { text: '  contact      — Direct email, LinkedIn & GitHub', tone: 'white' },
        { text: '  goto <sec>   — Jump to profile | projects | skills | labs | contact', tone: 'green' },
        { text: '  clear        — Clear terminal screen', tone: 'muted' },
      ]);
      return;
    }

    if (normalized === 'whoami') {
      pushLines([
        { text: `Operator  : ${portfolioData.person.name}`, tone: 'green' },
        {
          text: `Education : ${portfolioData.person.education.degree} (${portfolioData.person.education.year})`,
          tone: 'white',
        },
        {
          text: `University: ${portfolioData.person.education.university}, ${portfolioData.person.education.location}`,
          tone: 'cyan',
        },
        { text: `Tracks    : ${portfolioData.person.careerGoals.join(', ')}`, tone: 'amber' },
        { text: `Profile   : ${portfolioData.person.tagline}`, tone: 'muted' },
      ]);
      return;
    }

    if (normalized === 'skills' || normalized === 'arsenal') {
      const lines: HistoryEntry['lines'] = [];
      portfolioData.skillCategories.forEach((cat) => {
        lines.push({ text: `[${cat.title}]`, tone: 'cyan' });
        cat.items.forEach((item) => {
          lines.push({
            text: `  • ${item.name.padEnd(24, ' ')} -> ${item.level}`,
            tone: item.level === 'Comfortable' ? 'green' : 'amber',
          });
        });
      });
      pushLines(lines);
      return;
    }

    if (normalized === 'projects' || normalized === 'ls') {
      const lines: HistoryEntry['lines'] = portfolioData.projects.flatMap((p) => [
        {
          text: `${p.title}${p.securityTested ? ' [SECURITY TESTED]' : ''} — ${p.subtitle}`,
          tone: p.securityTested ? 'green' : 'cyan',
        },
        { text: `  Live: ${p.liveUrl}`, tone: 'white' },
        { text: `  Tags: ${p.tags.join(' · ')}`, tone: 'muted' },
      ]);
      pushLines(lines);
      return;
    }

    if (normalized === 'tryhackme' || normalized === 'thm') {
      const thm = portfolioData.tryHackMe;
      pushLines([
        { text: `TryHackMe Handle : @${thm.username}`, tone: 'green' },
        { text: `Profile URL      : ${thm.profileUrl}`, tone: 'cyan' },
        { text: `Rank / Badges / Rooms: ${thm.rank} | ${thm.badges} | ${thm.roomsCompleted}`, tone: 'white' },
        { text: `Current Focus    : ${thm.currentFocus}`, tone: 'muted' },
      ]);
      return;
    }

    if (normalized === 'learning' || normalized === 'roadmap') {
      pushLines(
        portfolioData.learningRoadmap.map((stage) => ({
          text: `• ${stage.title} (${stage.status}) — ${stage.focusAreas.join(', ')}`,
          tone: stage.accent === 'green' ? 'green' : stage.accent === 'cyan' ? 'cyan' : 'amber',
        }))
      );
      return;
    }

    if (normalized === 'contact') {
      const c = portfolioData.contact;
      pushLines([
        { text: `Email     : ${c.email}`, tone: 'green' },
        { text: `LinkedIn  : ${c.linkedin}`, tone: 'cyan' },
        { text: `GitHub    : ${c.github}`, tone: 'white' },
        { text: `TryHackMe : ${c.tryhackmeUrl}`, tone: 'white' },
      ]);
      return;
    }

    if (normalized.startsWith('goto ') || normalized.startsWith('open ')) {
      const target = normalized.replace(/^(goto|open)\s+/, '').trim();
      const map: Record<string, string> = {
        profile: 'profile',
        projects: 'projects',
        skills: 'skills',
        arsenal: 'skills',
        labs: 'labs',
        tryhackme: 'labs',
        contact: 'contact',
      };
      if (map[target]) {
        onJumpTo(map[target]);
        pushLines([{ text: `Jumping to section: #${map[target]}`, tone: 'green' }]);
        return;
      }
    }

    pushLines([
      { text: `zsh: command not found: ${cmd}`, tone: 'amber' },
      { text: 'Type "help" or click any quick command on the left.', tone: 'muted' },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(historyCursor + 1, cmdHistory.length - 1);
      setHistoryCursor(next);
      setInput(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInput('');
      } else {
        const next = historyCursor - 1;
        setHistoryCursor(next);
        setInput(cmdHistory[next]);
      }
    }
  };

  const toneClass = (tone?: string) => {
    switch (tone) {
      case 'green':
        return 'text-[#00ff9c]';
      case 'cyan':
        return 'text-[#00e5ff]';
      case 'amber':
        return 'text-amber-300';
      case 'muted':
        return 'text-slate-400';
      default:
        return 'text-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs text-[#00ff9c]">INTERACTIVE SHELL</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-white">
            Explore via <span className="text-cyber-gradient">Live Cyber Terminal</span>
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Click any command button or type directly to inspect skills, projects, and contact info.
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => runCommand('clear')}
          className="liquid-btn inline-flex items-center gap-1.5 self-start sm:self-auto rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 font-mono text-xs text-slate-200 hover:border-[#00ff9c]/50 hover:text-[#00ff9c] transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear Output</span>
        </motion.button>
      </div>

      {/* User-friendly 2-column split: Quick Command Palette + Interactive Console */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: 1-Click Command Menu */}
        <div className="lg:col-span-4 space-y-2.5">
          {/* Neofetch mini operator card */}
          <div className="cyber-card flex items-center gap-3 rounded-xl p-3">
            <img
              src={photoUrl}
              alt={portfolioData.person.name}
              referrerPolicy="no-referrer"
              className="h-11 w-11 shrink-0 rounded-lg border border-[#00ff9c]/45 object-cover object-top"
            />
            <div className="min-w-0 font-mono text-xs">
              <p className="font-semibold text-[#00ff9c] truncate">{portfolioData.os.hostname}</p>
              <p className="text-slate-400 truncate">Kali · Nmap · Wireshark · Burp</p>
            </div>
          </div>

          <p className="pt-1 font-mono text-[11px] text-slate-400">Quick Commands</p>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {QUICK_COMMANDS.map((item) => (
              <motion.button
                key={item.cmd}
                type="button"
                whileHover={{ x: 3, scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                onClick={() => runCommand(item.cmd)}
                className="liquid-btn group cyber-card flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-[#00e5ff] group-hover:text-[#00ff9c] transition-colors">
                    $ {item.cmd}
                  </p>
                  <p className="hidden sm:block text-[11px] text-slate-400 truncate">{item.desc}</p>
                </div>
                <Play className="h-3 w-3 shrink-0 text-slate-500 group-hover:text-[#00ff9c] transition-colors" />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Right: Clean Liquid Glass Terminal Console */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="lg:col-span-8 flex min-h-[340px] max-h-[430px] flex-col rounded-2xl border border-[#00ff9c]/25 bg-[#040811]/85 backdrop-blur-xl p-4 font-mono text-xs sm:text-[13px] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        >
          <div ref={scrollRef} className="flex-1 space-y-3.5 overflow-y-auto pr-1">
            {entries.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="space-y-1"
              >
                {entry.command && (
                  <p className="text-slate-200">
                    <span className="text-[#00ff9c]">{portfolioData.os.hostname}</span>
                    <span className="text-slate-500">:~$ </span>
                    <span className="font-semibold text-white">{entry.command}</span>
                  </p>
                )}
                <div className="space-y-1 pl-2.5">
                  {entry.lines.map((line, idx) => (
                    <p
                      key={idx}
                      className={`whitespace-pre-wrap break-words leading-relaxed ${toneClass(
                        line.tone
                      )}`}
                    >
                      {line.text}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Prompt Bar */}
          <form
            onSubmit={handleSubmit}
            className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3"
          >
            <span className="text-[#00ff9c] shrink-0">{portfolioData.os.hostname}</span>
            <span className="text-slate-500 shrink-0">:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              maxLength={120}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command (e.g. help, projects, skills)..."
              aria-label="Terminal command input"
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
