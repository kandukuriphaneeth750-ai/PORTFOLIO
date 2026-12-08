import { FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy, Flag, Github, Linkedin, Mail, Send } from 'lucide-react';
import { portfolioData } from '../../../data/portfolioData';
import { buildSafeMailtoUrl, getSafeHttpsUrl, sanitizeMailField } from '../../../utils/safeUrl';
import { LiquidCard } from '../LiquidCard';

export function ContactApp() {
  const { contact, person } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setStatus(`Email: ${contact.email}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeMailField(name, 100);
    const cleanEmail = sanitizeMailField(senderEmail, 140);
    const cleanMsg = message.trim().slice(0, 1500);

    if (!cleanName || !cleanMsg) {
      setStatus('Please enter your name and message before sending.');
      return;
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setStatus('Please enter a valid reply email address (or leave it optional).');
      return;
    }

    const cleanSubject =
      sanitizeMailField(subject, 140) || `Cybersecurity Inquiry from ${cleanName}`;
    const body = [
      `Hi ${person.shortName},`,
      '',
      cleanMsg,
      '',
      '---',
      `From: ${cleanName}`,
      cleanEmail ? `Email: ${cleanEmail}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setStatus('Opening your email app with the pre-filled message...');
    window.location.href = buildSafeMailtoUrl({
      recipient: contact.email,
      subject: cleanSubject,
      body,
    });
  };

  const socials = [
    { label: 'LinkedIn', href: getSafeHttpsUrl(contact.linkedin), icon: Linkedin, external: true },
    { label: 'GitHub', href: getSafeHttpsUrl(contact.github), icon: Github, external: true },
    {
      label: 'TryHackMe',
      href: getSafeHttpsUrl(contact.tryhackmeUrl),
      icon: Flag,
      external: true,
    },
    { label: 'Email', href: `mailto:${encodeURIComponent(contact.email)}`, icon: Mail, external: false },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4">
        <p className="font-mono text-xs text-[#00ff9c]">DIRECT COMMUNICATIONS</p>
        <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
          Connect With <span className="text-cyber-gradient">{person.name}</span>
        </h2>
        <p className="mt-1.5 text-sm text-slate-300">{contact.availabilityNote}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Direct email & social endpoints (no phone number shown) */}
        <div className="lg:col-span-5 space-y-4">
          <LiquidCard accent="green" className="p-5">
            <p className="font-mono text-xs text-slate-400">Primary Email</p>
            <p className="mt-1.5 font-mono text-xs sm:text-sm font-semibold text-[#00ff9c] break-all">
              {contact.email}
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <motion.a
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                href={`mailto:${encodeURIComponent(contact.email)}`}
                className="liquid-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00ff9c] to-[#00e5ff] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#050912] hover:brightness-110 transition-all whitespace-nowrap"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Directly</span>
              </motion.a>

              <motion.button
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-medium text-slate-200 hover:border-[#00ff9c]/60 hover:text-[#00ff9c] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#00ff9c]" aria-hidden="true" />
                    <span className="text-[#00ff9c]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </motion.button>
            </div>
          </LiquidCard>

          <LiquidCard accent="cyan" delay={0.08} className="p-5">
            <p className="font-mono text-xs text-slate-400">Verified Profiles</p>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {socials.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.label}
                    whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-slate-200 hover:border-[#00e5ff]/60 hover:text-[#00e5ff] transition-colors"
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </motion.a>
                );
              })}
            </div>
          </LiquidCard>
        </div>

        {/* Mailto composer form with strict length & header sanitization */}
        <LiquidCard accent="green" delay={0.1} className="lg:col-span-7 p-5 sm:p-6">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="os-contact-name" className="block font-mono text-xs text-slate-300">
                  Your Name
                </label>
                <input
                  id="os-contact-name"
                  type="text"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter / Hiring Manager"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050a16]/85 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00ff9c]/70 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="os-contact-email"
                  className="block font-mono text-xs text-slate-300"
                >
                  Your Email
                </label>
                <input
                  id="os-contact-email"
                  type="email"
                  maxLength={140}
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050a16]/85 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00ff9c]/70 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="os-contact-subject"
                className="block font-mono text-xs text-slate-300"
              >
                Subject
              </label>
              <input
                id="os-contact-subject"
                type="text"
                maxLength={140}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="SOC Internship / Pentest Collaboration"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050a16]/85 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00ff9c]/70 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label htmlFor="os-contact-msg" className="block font-mono text-xs text-slate-300">
                Message
              </label>
              <textarea
                id="os-contact-msg"
                rows={4}
                required
                maxLength={1500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about a role, internship, or security project..."
                className="mt-1.5 w-full resize-y rounded-xl border border-white/15 bg-[#050a16]/85 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00ff9c]/70 focus:outline-none transition-colors"
              />
            </div>

            {status && (
              <p role="status" className="font-mono text-xs text-[#00e5ff]">
                {status}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="font-mono text-[11px] text-slate-400">
                Opens your mail app directly · Zero backend
              </span>
              <motion.button
                type="submit"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                className="liquid-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00ff9c] to-[#00e5ff] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#050912] hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Send Message</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </div>
          </form>
        </LiquidCard>
      </div>
    </div>
  );
}
