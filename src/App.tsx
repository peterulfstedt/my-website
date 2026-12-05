import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Clock,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Server,
  Shield,
  Terminal,
  X,
} from 'lucide-react';

const NAV_LINKS = ['About', 'Experience', 'Projects', 'Writing', 'Contact'];

const EXPERIENCE = [
  {
    role: 'Security Officer',
    company: 'Securitas Sverige AB',
    period: 'Jun 2026 - Present',
    color: 'from-indigo-500 to-cyan-500',
    bullets: [
      'Managed physical security, access control, and operational safety of client assets and infrastructure.',
      'Conducted mobile and static night patrols, serving as the first responder to security breaches and technical alarms.',
    ],
  },
  {
    role: 'AI Technical Specialist',
    company: 'Invisible Technologies',
    period: 'Apr 2026 - Present',
    color: 'from-cyan-500 to-blue-500',
    bullets: [
      'Leading technical evaluations for "Personalization" projects focusing on RLHF, model alignment, and complex reasoning tasks.',
      'Maintained 100% quality metrics using professional-grade monitoring and reporting tools.',
    ],
  },
  {
    role: 'Project Evaluator',
    company: 'Scale AI (Outlier)',
    period: 'Apr 2025 - Present',
    color: 'from-teal-500 to-green-500',
    bullets: [
      'Contributed to 8+ projects handling over 80,000 AI data items.',
      'Performed RLHF and SFT to improve model quality while maintaining 100% accuracy.',
    ],
  },
  {
    role: 'Volvo Studio Operations Lead',
    company: 'Nordic Tech Week',
    period: 'Jun 2026 - Sep 2026',
    color: 'from-purple-500 to-indigo-500',
    bullets: [
      'Operated as the right hand to the COO, managing core operations and cross-functional team coordination.',
      'Led operations for the Volvo Studios.',
    ],
  },
  {
    role: 'Language Data & Quality Reviewer',
    company: 'Uber AI Solutions',
    period: 'Mar 2026 - Aug 2026',
    color: 'from-blue-500 to-teal-500',
    bullets: [
      'Labeled and structured large volumes of raw conversational data for speech recognition model training.',
      'Transcribed complex audio files with strict verbatim accuracy across multiple languages.',
    ],
  },
  {
    role: 'Operations Supervisor',
    company: 'Finnish Defence Forces',
    period: 'Jun 2023 – Jul 2024',
    color: 'from-green-500 to-emerald-600',
    bullets: [
      'Operated a high-value military vessel with full responsibility for crew safety and system maintenance.',
      'Managed high-stakes technical systems under operational pressure.',
    ],
  },
];

type ContentBlock =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'ul'; items: string[] };

interface WritingItem {
  id: string;
  category: 'Research' | 'Essay';
  title: string;
  date: string;
  readTime: string;
  venue: string;
  doi?: string;
  externalUrl?: string;
  externalLabel?: string;
  summary: string;
  tags: string[];
  bibtex?: string;
  content: ContentBlock[];
}

const WRITINGS: WritingItem[] = [
  {
    id: 'scalar-composite-benchmarks',
    category: 'Research',
    title: 'Limitations of Scalar Composite Benchmarks in Evaluating Autonomous AI Agents',
    date: 'December 2026',
    readTime: '8 min read',
    venue: 'Zenodo Preprint · CC BY 4.0',
    doi: '10.5281/zenodo.24786228',
    externalUrl: 'https://zenodo.org/records/24786228',
    externalLabel: 'Zenodo DOI',
    summary:
      'An analysis of why single-number composite AI leaderboards break down for long-horizon autonomous agents—examining arbitrary pillar weighting, moving baselines, binary pass/fail blindness to asymmetric error costs, and unitless abstraction—compared against METR’s human-calibrated task-completion time horizon framework.',
    tags: ['AI Evaluation', 'Autonomous Agents', 'METR Time Horizons', 'Benchmarking'],
    bibtex: `@misc{ulfstedt2026limitations,
  author       = {Ulfstedt, Peter},
  title        = {Limitations of Scalar Composite Benchmarks in Evaluating Autonomous AI Agents},
  year         = {2026},
  month        = {December},
  doi          = {10.5281/zenodo.24786228},
  url          = {https://doi.org/10.5281/zenodo.24786228}
}`,
    // Replace these placeholder blocks with your full essay text
    content: [
      {
        type: 'p',
        text: 'Paste your full essay introduction here. Visitors can read the entire paper directly on your website without being redirected to Zenodo.',
      },
      {
        type: 'h2',
        text: '1. The Illusion of Single-Number Leaderboards',
      },
      {
        type: 'p',
        text: 'Scalar composite benchmarks collapse multidimensional agent behaviors—planning, tool recovery, context retention, and error handling—into a single leaderboard number. While convenient for quick model comparisons, this compression obscures failure modes that only emerge across multi-step trajectories.',
      },
      {
        type: 'quote',
        text: 'A composite score tells you how often an agent clears static hurdles on average, not whether it can survive a four-hour unscripted engineering workflow without silent state corruption.',
      },
      {
        type: 'h2',
        text: '2. Four Structural Failure Modes',
      },
      {
        type: 'ul',
        items: [
          'Arbitrary Pillar Weighting: Averaging heterogeneous sub-benchmarks implicitly assigns equal operational value to fundamentally different capabilities.',
          'Moving Baselines & Contamination: Static test suites saturate rapidly, forcing continual benchmark churn that breaks longitudinal comparisons.',
          'Asymmetric Error Costs: Binary pass/fail scoring treats a harmless formatting slip identically to an irreversible destructive action.',
          'Unitless Abstraction: A score of 74.2 carries no intuitive operational meaning for deployment teams estimating human-equivalent autonomy.',
        ],
      },
      {
        type: 'h2',
        text: '3. Human-Calibrated Task-Completion Time Horizons',
      },
      {
        type: 'p',
        text: 'By anchoring evaluation against the time a skilled human takes to complete a task end-to-end (such as METR’s time-horizon framework), capability gains become interpretable in real-world operational terms rather than arbitrary percentage points.',
      },
    ],
  },
  // Add future Substack / blog essays right here without needing a DOI or Zenodo link:
  // {
  //   id: 'local-inference-notes',
  //   category: 'Essay',
  //   title: 'Your Next Essay Title',
  //   date: 'December 2026',
  //   readTime: '6 min read',
  //   venue: 'Essay · Personal Archive',
  //   summary: 'Short overview shown on the card...',
  //   tags: ['Local LLMs', 'Systems'],
  //   content: [
  //     { type: 'p', text: 'Full essay text goes here...' },
  //   ],
  // },
];

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function SectionTitle({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-12 text-center">
      <span className="text-xs font-semibold tracking-[0.3em] text-cyan-400 uppercase">{label}</span>
      <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-cyan-500 to-blue-500" />
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'All' | 'Research' | 'Essay'>('All');
  const [selectedEssay, setSelectedEssay] = useState<WritingItem | null>(null);

  const expSection = useInView();
  const projectSection = useInView();
  const writingSection = useInView();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll and allow Escape key to close essay reader
  useEffect(() => {
    if (!selectedEssay) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEssay(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedEssay]);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyBibtex = (id: string, bibtex: string) => {
    navigator.clipboard.writeText(bibtex);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredWritings =
    activeTab === 'All' ? WRITINGS : WRITINGS.filter((item) => item.category === activeTab);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-300 antialiased">
      {/* NAV */}
      <header
        className={`fixed top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#0a0a0f]/95 backdrop-blur-md border-b border-white/5 shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-lg font-bold tracking-tight text-white">
            P<span className="text-cyan-400">.</span>U
          </span>
          <ul className="hidden gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <button
                  onClick={() => scrollTo(link)}
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
          <a
            href="https://www.linkedin.com/in/peter-j-ulfstedt-401171357"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-1.5 text-sm font-medium text-cyan-300 transition-all hover:bg-cyan-500/20 hover:border-cyan-400 md:flex"
          >
            <Linkedin size={14} />
            LinkedIn
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="about" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(6,182,212,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.6) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-600/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative z-10 max-w-3xl text-center">
          <h1 className="mb-4 text-5xl font-extrabold leading-none tracking-tight text-white sm:text-7xl">
            Peter
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Ulfstedt
            </span>
          </h1>
          <p className="mb-2 text-lg font-medium text-gray-400 sm:text-xl">
            Computer Science Student &amp; AI Technical Specialist
          </p>
          <p className="mx-auto mb-8 max-w-xl text-sm leading-relaxed text-gray-500">
            I&apos;m a computer science student at Mälardalen University interested in how large language models are evaluated, 
            aligned, and run locally on real hardware. Outside of studying, I&apos;ve spent the past year working on AI evaluation and data quality, 
            alongside operations roles in Nordic Tech Week and the Finnish Defence Forces. 
            Most of my free time goes toward tinkering with local inference setups, Linux, and hardware repairs.
          </p>

          <div className="mb-10 flex flex-wrap items-center justify-center gap-3 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-cyan-500" />
              Västerås, Sweden
            </span>
            <span className="text-gray-700">|</span>
            <span className="flex items-center gap-1.5">
              <GraduationCap size={13} className="text-cyan-500" />
              Mälardalen University
            </span>
            <span className="text-gray-700">|</span>
            <span className="flex items-center gap-1.5">
              <Mail size={13} className="text-cyan-500" />
              ulfstedtpj@gmail.com
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/peter-j-ulfstedt-401171357"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-[#0a0a0f] transition-all hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25 active:scale-95"
            >
              <Linkedin size={16} />
              Connect on LinkedIn
            </a>
            <button
              onClick={() => scrollTo('Writing')}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:border-white/20 active:scale-95"
            >
              Read Essays
            </button>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <SectionTitle label="Career" title="Experience" />
          <div
            ref={expSection.ref}
            className={`relative transition-all duration-700 ${
              expSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500/40 via-blue-500/20 to-transparent md:left-1/2 md:-translate-x-px" />
            <div className="space-y-10">
              {EXPERIENCE.map((exp, i) => (
                <div
                  key={i}
                  className={`relative flex gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="relative z-10 mt-1 flex-shrink-0 md:absolute md:left-1/2 md:top-4 md:-translate-x-1/2">
                    <div className={`h-4 w-4 rounded-full bg-gradient-to-br ${exp.color} ring-4 ring-[#0a0a0f]`} />
                  </div>
                  <div
                    className={`ml-8 w-full rounded-xl border border-white/5 bg-white/[0.03] p-6 backdrop-blur transition-all hover:border-white/10 hover:bg-white/[0.05] md:ml-0 md:w-[calc(50%-2rem)] ${
                      i % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                    }`}
                  >
                    <div className="mb-1 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-white">{exp.role}</h3>
                        <p
                          className={`text-sm bg-gradient-to-r ${exp.color} bg-clip-text text-transparent font-medium`}
                        >
                          {exp.company}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-gray-500">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1.5">
                      {exp.bullets.map((b, j) => (
                        <li key={j} className="flex gap-2 text-sm leading-relaxed text-gray-400">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-500" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="border-t border-white/5 bg-white/[0.01] py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <SectionTitle label="Work" title="Featured Project" />
          <div
            ref={projectSection.ref}
            className={`transition-all duration-700 ${
              projectSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-8 transition-all hover:border-cyan-500/20">
              <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-cyan-600/10 blur-3xl" />
              <div className="relative z-10">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10">
                    <Server size={20} className="text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      Private AI Inference Server &amp; Local Cluster
                    </h3>
                    <p className="text-xs text-gray-500">On-premise LLM infrastructure</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      icon: <Terminal size={14} />,
                      label: 'Architecture',
                      text: 'High-performance on-premise AI ecosystem using Ollama and Open WebUI for cloud-independent LLM inference.',
                    },
                    {
                      icon: <Cpu size={14} />,
                      label: 'Hardware',
                      text: 'NVIDIA GPU/CUDA acceleration with specialized VRAM allocation and hardware-level tuning for RAG workloads.',
                    },
                    {
                      icon: <Shield size={14} />,
                      label: 'Security',
                      text: 'Air-gapped data strategy for processing sensitive legal and financial documents with zero external data leakage.',
                    },
                    {
                      icon: <Database size={14} />,
                      label: 'Deployment',
                      text: 'Containerized via CasaOS on Linux (Pop!_OS) with Open WebUI providing a production-grade chat interface.',
                    },
                  ].map((item, i) => (
                    <div key={i} className="rounded-lg border border-white/5 bg-white/[0.03] p-4">
                      <div className="mb-1.5 flex items-center gap-1.5 text-cyan-400">
                        {item.icon}
                        <span className="text-xs font-semibold uppercase tracking-wider">{item.label}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-gray-400">{item.text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {['Ollama', 'CUDA', 'RAG', 'CasaOS', 'Linux', 'Open WebUI', 'LLM'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-cyan-500/20 bg-cyan-500/5 px-3 py-1 text-xs font-medium text-cyan-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WRITING & ESSAYS */}
      <section id="writing" className="border-t border-white/5 py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <SectionTitle label="Research & Essays" title="Writing" />

          {/* Category Filter Tabs (automatically useful once you add more essays) */}
          {WRITINGS.length > 1 && (
            <div className="mb-8 flex justify-center gap-2">
              {(['All', 'Research', 'Essay'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                    activeTab === tab
                      ? 'bg-cyan-500 text-[#0a0a0f]'
                      : 'border border-white/10 bg-white/5 text-gray-400 hover:text-white'
                  }`}
                >
                  {tab === 'Essay' ? 'Essays' : tab}
                </button>
              ))}
            </div>
          )}

          <div
            ref={writingSection.ref}
            className={`space-y-6 transition-all duration-700 ${
              writingSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {filteredWritings.map((item) => (
              <article
                key={item.id}
                className="relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-8 transition-all hover:border-cyan-500/20"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400">
                      {item.category === 'Research' ? <BookOpen size={18} /> : <FileText size={18} />}
                    </span>
                    <div>
                      <p className="text-xs font-medium text-cyan-400">{item.venue}</p>
                      {item.doi && <p className="text-xs text-gray-500">DOI: {item.doi}</p>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
                      <Clock size={12} className="text-cyan-400" />
                      {item.readTime}
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
                      {item.date}
                    </span>
                  </div>
                </div>

                <h3 className="mb-3 text-xl font-bold leading-snug text-white">
                  <button
                    onClick={() => setSelectedEssay(item)}
                    className="text-left transition-colors hover:text-cyan-400"
                  >
                    {item.title}
                  </button>
                </h3>

                <p className="mb-5 text-sm leading-relaxed text-gray-400">{item.summary}</p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/8 bg-white/5 px-2.5 py-0.5 text-xs text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="relative z-10 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setSelectedEssay(item)}
                    className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-2 text-xs font-semibold text-[#0a0a0f] transition-all hover:bg-cyan-400 active:scale-95"
                  >
                    <BookOpen size={13} />
                    Read Essay
                  </button>

                  {item.externalUrl && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-gray-300 transition-all hover:border-white/20 hover:bg-white/10 active:scale-95"
                    >
                      {item.externalLabel || 'External Link'}
                      <ExternalLink size={13} />
                    </a>
                  )}

                  {item.bibtex && (
                    <button
                      onClick={() => handleCopyBibtex(item.id, item.bibtex!)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-gray-300 transition-all hover:border-white/20 hover:bg-white/10 active:scale-95"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check size={13} className="text-emerald-400" />
                          Copied BibTeX
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          Copy BibTeX
                        </>
                      )}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* IN-PAGE ESSAY READER MODAL */}
      {selectedEssay && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedEssay(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0e0e16] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0a0a0f]/90 px-6 py-4">
              <div className="flex items-center gap-2 text-xs text-cyan-400">
                <BookOpen size={14} />
                <span>{selectedEssay.venue}</span>
                <span className="text-gray-600">·</span>
                <span className="text-gray-400">{selectedEssay.readTime}</span>
              </div>
              <button
                onClick={() => setSelectedEssay(null)}
                aria-label="Close reader"
                className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {/* Essay Body */}
            <div className="overflow-y-auto px-6 py-8 sm:px-10">
              <div className="mb-3 text-xs text-gray-500">
                By Peter Ulfstedt · {selectedEssay.date}
                {selectedEssay.doi && ` · DOI: ${selectedEssay.doi}`}
              </div>

              <h1 className="mb-6 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                {selectedEssay.title}
              </h1>

              <div className="mb-8 flex flex-wrap gap-2 border-b border-white/10 pb-6">
                {selectedEssay.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-cyan-500/20 bg-cyan-500/5 px-2.5 py-0.5 text-xs text-cyan-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="space-y-5 text-base leading-relaxed text-gray-300">
                {selectedEssay.content.map((block, index) => {
                  if (block.type === 'h2') {
                    return (
                      <h2 key={index} className="pt-4 text-xl font-bold text-white">
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.type === 'quote') {
                    return (
                      <blockquote
                        key={index}
                        className="border-l-2 border-cyan-500 bg-cyan-500/5 py-3 pr-4 pl-4 text-sm italic text-gray-200 rounded-r-lg"
                      >
                        {block.text}
                      </blockquote>
                    );
                  }
                  if (block.type === 'ul') {
                    return (
                      <ul key={index} className="space-y-2.5 pl-1">
                        {block.items.map((li, idx) => (
                          <li key={idx} className="flex gap-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                            <span>{li}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={index} className="text-sm leading-7 text-gray-300 sm:text-base">
                      {block.text}
                    </p>
                  );
                })}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0a0a0f]/90 px-6 py-4">
              <div className="flex flex-wrap items-center gap-3">
                {selectedEssay.bibtex && (
                  <button
                    onClick={() => handleCopyBibtex(selectedEssay.id, selectedEssay.bibtex!)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-gray-300 transition-all hover:border-white/20 hover:bg-white/10"
                  >
                    {copiedId === selectedEssay.id ? (
                      <>
                        <Check size={13} className="text-emerald-400" />
                        Copied BibTeX
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        Copy BibTeX
                      </>
                    )}
                  </button>
                )}
                {selectedEssay.externalUrl && (
                  <a
                    href={selectedEssay.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-gray-300 transition-all hover:border-white/20 hover:bg-white/10"
                  >
                    View Archival Record ({selectedEssay.externalLabel || 'Zenodo'})
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
              <button
                onClick={() => setSelectedEssay(null)}
                className="rounded-full bg-cyan-500 px-5 py-1.5 text-xs font-semibold text-[#0a0a0f] transition-all hover:bg-cyan-400"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONTACT */}
      <section id="contact" className="border-t border-white/5 bg-white/[0.01] py-24 px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTitle label="Get in Touch" title="Contact" />
          <p className="mb-8 text-sm leading-relaxed text-gray-500">
            Feel free to reach out via LinkedIn or email.
          </p>
          <div className="mb-10 flex flex-wrap justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/peter-j-ulfstedt-401171357"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-[#0a0a0f] transition-all hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25 active:scale-95"
            >
              <Linkedin size={16} />
              Connect on LinkedIn
            </a>
            <a
              href="mailto:ulfstedtpj@gmail.com"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:border-white/20 active:scale-95"
            >
              <Mail size={16} />
              Send an Email
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} />
              Västerås, Sweden
            </span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-6 text-center text-xs text-gray-700">
        &copy; {new Date().getFullYear()} Peter Ulfstedt. All rights reserved.
      </footer>
    </div>
  );
}
