/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA — PHANEETH OS (KANDUKURI PHANEETH)
 * ============================================================================
 * Edit ONLY this file to update your photo, bio, links, skills, projects,
 * TryHackMe stats, learning roadmap, certifications, and CTF/lab write-ups.
 *
 * Search for "[ADD" across this file to see every placeholder ready to fill in.
 * ============================================================================
 */

import wallpaperImg from '../assets/images/cyber_os_wallpaper_1796584245479.jpg';
import fraudshieldPreviewImg from '../assets/images/project_fraudshield_preview_1796582134608.jpg';
import bioplasticPreviewImg from '../assets/images/project_bioplastic_preview_1796582135734.jpg';

const publicAsset = (relativePath: string) =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export type SkillLevel = 'Learning' | 'Comfortable' | 'Strong';

export interface SkillItem {
  id: string;
  name: string;
  level: SkillLevel;
  icon: 'terminal' | 'network' | 'radar' | 'shield-alert' | 'activity' | 'bug' | 'code';
  accent: 'green' | 'cyan' | 'amber';
  focus: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectCaseStudy {
  overview: string;
  techStack: string;
  architectureNotes: string;
  securityTesting: string;
  keyTakeaways: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  liveUrl: string;
  githubUrl: string;
  githubPlaceholderNote?: string;
  tags: string[];
  role: string;
  securityTested?: boolean;
  securitySummary?: string;
  previewImage: string;
  previewImageAlt: string;
  caseStudy: ProjectCaseStudy;
}

export interface LearningStage {
  id: string;
  title: string;
  status: string;
  focusAreas: string[];
  description: string;
  accent: 'green' | 'cyan' | 'amber';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  certificateId?: string;
  image?: string;
  credentialUrl?: string;
  badgeNote?: string;
}

export interface WriteUpItem {
  id: string;
  title: string;
  category: string;
  status: 'Drafting' | 'Planned' | 'Published';
  dateLabel: string;
  summary: string;
  topics: string[];
  outline: string[];
}

export const portfolioData = {
  // --------------------------------------------------------------------------
  // 0. OS VISUALS & PROFILE PHOTO
  // --------------------------------------------------------------------------
  os: {
    osName: 'PHANEETH OS',
    kernelLabel: 'CyberSec Desktop Environment',
    hostname: 'phaneeth@cyber-os',
    wallpaper: wallpaperImg,
    profilePhoto: publicAsset('assets/aistudio/image_aae70a11.png'),
  },

  // --------------------------------------------------------------------------
  // 1. PERSONAL PROFILE & POSITIONING
  // --------------------------------------------------------------------------
  person: {
    name: 'Kandukuri Phaneeth',
    shortName: 'Phaneeth',
    handle: 'kandukuriphaneeth750',
    terminalCommand: '$ whoami',
    headline: 'Building Real Products. Testing How They Break.',
    tagline:
      'Hands-on B.Tech Cybersecurity student and founder combining defensive SOC detection thinking with offensive penetration testing.',
    careerGoals: ['SOC Analyst', 'Penetration Tester', 'Malware Analyst'],
    education: {
      degree: 'B.Tech in Cybersecurity',
      year: '2nd Year Undergraduate',
      university: 'GD Goenka University',
      location: 'Gurugram, Haryana, India',
    },
    aboutParagraphs: [
      'I am a 2nd-year B.Tech Cybersecurity student at GD Goenka University who learns security by building real software and testing it hands-on.',
      'From launching FraudShield AI to designing and security-testing the website for my own bioplastic venture, I combine defensive thinking (SOC monitoring, packet inspection, detection) with offensive practice (reconnaissance, enumeration, and web vulnerability testing).',
    ],
    dualMindset: [
      {
        side: 'Defensive',
        focus: 'SOC & Detection',
        summary:
          'Understanding network baselines, inspecting packet captures in Wireshark, and recognizing suspicious patterns early.',
        accent: 'cyan' as const,
      },
      {
        side: 'Offensive',
        focus: 'Pentesting & Web Testing',
        summary:
          'Mapping attack surfaces with Nmap, intercepting HTTP traffic in Burp Suite, and auditing real apps I build.',
        accent: 'green' as const,
      },
      {
        side: 'Founder',
        focus: 'Real Product Execution',
        summary:
          'Designing, shipping, and hardening live web applications on Vercel from idea to deployment.',
        accent: 'amber' as const,
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 2. VERIFIED METRICS / COUNTERS (Real numbers only; placeholders labeled)
  // --------------------------------------------------------------------------
  highlights: [
    {
      id: 'projects',
      label: 'Live Projects Shipped',
      numericValue: 2,
      displayFallback: '2',
      suffix: '',
      detail: 'FraudShield AI & Bioplastic',
    },
    {
      id: 'tools',
      label: 'Core Security Tools',
      numericValue: 4,
      displayFallback: '4',
      suffix: '',
      detail: 'Nmap, Kali, Wireshark, Burp Suite',
    },
    {
      id: 'tracks',
      label: 'Target Tracks',
      numericValue: 3,
      displayFallback: '3',
      suffix: '',
      detail: 'SOC, Pentest, Malware Analysis',
    },
    {
      id: 'thm-rooms',
      label: 'TryHackMe Rooms',
      numericValue: null as number | null, // [ADD] Replace null with your real room count
      displayFallback: '[ADD]',
      suffix: '+',
      detail: 'Update in portfolioData.ts',
    },
  ],

  // --------------------------------------------------------------------------
  // 3. CONTACT & SOCIAL LINKS (Phone number intentionally omitted)
  // --------------------------------------------------------------------------
  contact: {
    email: 'kandukuriphaneeth750@gmail.com',
    linkedin: 'https://www.linkedin.com/in/phaneeth-kandukuri-472696415',
    github: 'https://github.com/kandukuriphaneeth750-ai',
    tryhackmeUrl: 'https://tryhackme.com/p/kandukuriphaneeth750',
    location: 'Gurugram, Haryana, India',
    availabilityNote:
      'Open to cybersecurity internships, SOC trainee roles, security labs, and collaborative technical projects.',
  },

  // --------------------------------------------------------------------------
  // 4. SKILLS (Honest levels: Learning | Comfortable | Strong — NO percentages)
  // --------------------------------------------------------------------------
  skillCategories: [
    {
      id: 'os-networking',
      title: 'OS & Networking',
      subtitle: 'Core systems and network-layer foundations powering both defense and offense.',
      items: [
        {
          id: 'linux',
          name: 'Linux',
          level: 'Comfortable',
          icon: 'terminal',
          accent: 'green',
          focus: 'Command line navigation, permissions, processes, and daily security lab workflows.',
        },
        {
          id: 'networking',
          name: 'Networking Fundamentals',
          level: 'Comfortable',
          icon: 'network',
          accent: 'cyan',
          focus: 'TCP/IP, OSI layers, DNS, HTTP/HTTPS, ports, and packet flow basics.',
        },
      ],
    },
    {
      id: 'security-tools',
      title: 'Security Tools',
      subtitle: 'Hands-on utilities for reconnaissance, traffic analysis, and web vulnerability testing.',
      items: [
        {
          id: 'nmap',
          name: 'Nmap',
          level: 'Comfortable',
          icon: 'radar',
          accent: 'green',
          focus: 'Host discovery, port scanning, and service enumeration in lab & authorized tests.',
        },
        {
          id: 'kali-linux',
          name: 'Kali Linux',
          level: 'Comfortable',
          icon: 'shield-alert',
          accent: 'cyan',
          focus: 'Primary security testing environment for labs, TryHackMe rooms, and assessments.',
        },
        {
          id: 'wireshark',
          name: 'Wireshark',
          level: 'Learning',
          icon: 'activity',
          accent: 'cyan',
          focus: 'Inspecting packet captures, protocol filtering, and spotting suspicious network traffic.',
        },
        {
          id: 'burp-suite',
          name: 'Burp Suite',
          level: 'Learning',
          icon: 'bug',
          accent: 'amber',
          focus: 'Intercepting HTTP requests, inspecting headers, and testing common web weaknesses.',
        },
      ],
    },
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Structured programming fundamentals for logic, code reading, and tooling.',
      items: [
        {
          id: 'java',
          name: 'Java',
          level: 'Comfortable',
          icon: 'code',
          accent: 'amber',
          focus: 'Object-oriented programming fundamentals, problem solving, and structured application code.',
        },
        {
          id: 'cpp',
          name: 'C++',
          level: 'Comfortable',
          icon: 'code',
          accent: 'green',
          focus: 'Object-Oriented Programming, Standard Template Library (STL), and advanced C++ concepts.',
        },
      ],
    },
  ] as SkillCategory[],

  // --------------------------------------------------------------------------
  // 5. FEATURED PROJECTS (No invented metrics or claims)
  // --------------------------------------------------------------------------
  projects: [
    {
      id: 'fraudshield-ai',
      title: 'FraudShield AI',
      subtitle: 'AI-Powered Fraud Detector Web App',
      description:
        'An AI-powered fraud detection web app that helps users identify suspicious or fraudulent activity. It shows how security thinking and AI can be combined to protect users from scams.',
      liveUrl: 'https://fraudshield-ai-one-psi.vercel.app/',
      // [ADD] Replace with the exact FraudShield AI repository URL when public
      githubUrl: 'https://github.com/kandukuriphaneeth750-ai',
      githubPlaceholderNote: '[ADD exact FraudShield AI GitHub repository link]',
      tags: ['AI', 'Fraud Detection', 'Web App', 'Vercel'],
      role: 'Built by Kandukuri Phaneeth · [ADD tech stack used]',
      securityTested: false,
      previewImage: fraudshieldPreviewImg,
      previewImageAlt: 'FraudShield AI fraud detection interface visual preview',
      caseStudy: {
        overview:
          'FraudShield AI demonstrates how defensive cybersecurity awareness and modern AI can work together to help users evaluate suspicious activity before falling for scams.',
        techStack: '[ADD tech stack used — e.g., frontend framework, AI API, styling, Vercel setup]',
        architectureNotes:
          '[ADD brief notes on how user inputs are analyzed and how warnings are displayed clearly]',
        securityTesting:
          '[ADD input validation, rate limiting, or safety checks implemented or planned]',
        keyTakeaways: [
          'Combining security-first thinking with clear UX helps everyday users respond faster to red flags.',
          '[ADD 1–2 specific technical lessons learned while building FraudShield AI]',
        ],
      },
    },
    {
      id: 'bioplastic-venture',
      title: 'Bioplastic',
      subtitle: "Founder's Company Website",
      description:
        'The official website for his own bioplastic venture, designed and built by him. He also performed a security test on the site, checking for common web vulnerabilities and weaknesses, to practice secure development in a real project.',
      liveUrl: 'https://bioplastic-ten.vercel.app/',
      // [ADD] Replace with the exact Bioplastic repository URL when public
      githubUrl: 'https://github.com/kandukuriphaneeth750-ai',
      githubPlaceholderNote: '[ADD exact Bioplastic GitHub repository link]',
      tags: ['Entrepreneurship', 'Web Development', 'Security Testing', 'Vercel'],
      role: 'Founder, Designer, Developer & Security Tester — Kandukuri Phaneeth',
      securityTested: true,
      securitySummary:
        '[ADD tools used, e.g. Burp Suite, Nmap, and 1–2 findings fixed during your assessment]',
      previewImage: bioplasticPreviewImg,
      previewImageAlt: 'Bioplastic sustainable venture website visual preview',
      caseStudy: {
        overview:
          'Designed and built the official website for my own bioplastic venture, then ran a hands-on security test against it to identify and address common web weaknesses in a real production project.',
        techStack: '[ADD tech stack used to build and host the Bioplastic website]',
        architectureNotes:
          '[ADD design, structure, and responsive web goals for presenting the bioplastic venture]',
        securityTesting:
          '[ADD tools used (e.g. Burp Suite, Nmap, header checks) and 1–2 specific findings fixed]',
        keyTakeaways: [
          'Testing your own production web app bridges the gap between development and real-world security.',
          '[ADD 1–2 concrete hardening improvements verified on the live deployment]',
        ],
      },
    },
  ] as ProjectItem[],

  // --------------------------------------------------------------------------
  // 6. TRYHACKME PROFILE CARD
  // --------------------------------------------------------------------------
  tryHackMe: {
    username: 'kandukuriphaneeth750',
    profileUrl: 'https://tryhackme.com/p/kandukuriphaneeth750',
    rank: '[ADD Rank]',
    badges: '[ADD Badges]',
    roomsCompleted: '[ADD Rooms]',
    currentFocus: 'Hands-on blue team, networking, Linux, and web security labs.',
  },

  // --------------------------------------------------------------------------
  // 7. CURRENTLY LEARNING ROADMAP
  // --------------------------------------------------------------------------
  learningRoadmap: [
    {
      id: 'soc-fundamentals',
      title: 'SOC Fundamentals',
      status: 'In Progress',
      focusAreas: ['Log Analysis', 'Alert Triage', 'Traffic Inspection', 'Incident Thinking'],
      description:
        'Building Security Operations Center habits: analyzing logs, inspecting packets, and separating benign noise from genuine anomalies.',
      accent: 'cyan',
    },
    {
      id: 'pentesting-methodology',
      title: 'Penetration Testing Methodology',
      status: 'In Progress',
      focusAreas: ['Reconnaissance', 'Enumeration', 'Web App Testing', 'Structured Reporting'],
      description:
        'Practicing disciplined reconnaissance with Nmap, HTTP request inspection in Burp Suite, and clear remediation write-ups.',
      accent: 'green',
    },
    {
      id: 'malware-analysis-basics',
      title: 'Malware Analysis Basics',
      status: 'Exploring',
      focusAreas: ['Safe Lab Isolation', 'Static Indicators', 'Behavioral Clues', 'File Triage'],
      description:
        'Learning isolated analysis lab setup, foundational static indicators, and how malware insights strengthen SOC detections.',
      accent: 'amber',
    },
  ] as LearningStage[],

  // --------------------------------------------------------------------------
  // 8. CERTIFICATIONS (Add earned certificates here — renders automatically)
  // --------------------------------------------------------------------------
  certifications: [
    {
      id: 'mycaptain-cpp-competency',
      title: 'C++ Programming — Certificate of Competency',
      issuer: 'MyCaptain (Guided by Aviral Kapoor)',
      date: 'June 2026',
      certificateId: '151Z8X8HIRUYY',
      image: publicAsset('assets/aistudio/image_3d457489.png'),
      badgeNote: 'OOP · Standard Template Library (STL) · Advanced C++ · Game Development with C++',
    },
    {
      id: 'mycaptain-cpp-participation',
      title: 'C++ Programming — Certificate of Participation',
      issuer: 'MyCaptain · NSDC · Skill India',
      date: 'June 2026 Batch',
      certificateId: '151Z8X8HIR',
      image: publicAsset('assets/aistudio/image_9e5638e3.png'),
      badgeNote: 'National Skill Development Corporation (NSDC) & Skill India affiliated batch',
    },
  ] as CertificationItem[],
  certificationsComingSoon: {
    title: 'Cybersecurity Certifications Next',
    description:
      'Building hands-on lab proficiency toward dedicated security certifications. New verified credentials can be added anytime in portfolioData.ts.',
    plannedTargets: '[ADD target security certifications, e.g. CompTIA Security+, eJPT, SAL1, TryHackMe paths]',
  },

  // --------------------------------------------------------------------------
  // 9. BLOG / CTF & LAB WRITE-UPS
  // --------------------------------------------------------------------------
  writeUps: [
    {
      id: 'writeup-web-security-checklist',
      title: 'Securing My Own Startup Website: First Web Assessment Notes',
      category: 'Web Security Lab',
      status: 'Drafting',
      dateLabel: 'Coming Soon',
      summary:
        'Planned write-up documenting how I tested the Bioplastic venture site for common web vulnerabilities and what I hardened.',
      topics: ['Burp Suite', 'Nmap', 'HTTP Headers', 'Secure Dev'],
      outline: [
        'Defining authorized scope on my own production web project',
        '[ADD tools and enumeration steps used]',
        '[ADD 1–2 findings checked and resolved]',
      ],
    },
    {
      id: 'writeup-thm-walkthrough',
      title: 'TryHackMe Lab Walkthrough: Networking & Packet Inspection',
      category: 'CTF & Lab Notes',
      status: 'Planned',
      dateLabel: 'Coming Soon',
      summary:
        'Upcoming step-by-step walkthrough breaking down packet captures, port discovery, and SOC-style investigative notes.',
      topics: ['TryHackMe', 'Wireshark', 'Networking'],
      outline: [
        '[ADD TryHackMe room name & objective]',
        'Key commands, filters, and observations during analysis',
        'Takeaways for SOC triage and detection',
      ],
    },
    {
      id: 'writeup-malware-lab-setup',
      title: 'First Steps Into Malware Analysis: Safe Lab Foundations',
      category: 'Malware Analysis',
      status: 'Planned',
      dateLabel: 'Coming Soon',
      summary:
        'Future study notes covering isolated VM setup, static inspection concepts, and connecting findings back to SOC defense.',
      topics: ['Malware Basics', 'Linux', 'Lab Safety'],
      outline: [
        'Why strict network isolation matters before inspecting unknown binaries',
        'Basic strings, hashing, and metadata concepts',
        '[ADD first safe lab exercise notes]',
      ],
    },
  ] as WriteUpItem[],
};
