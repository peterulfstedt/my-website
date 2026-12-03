import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Server,
  Shield,
  Terminal,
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

const PUBLICATIONS = [
  {
    title: 'Limitations of Scalar Composite Benchmarks in Evaluating Autonomous AI Agents',
    date: 'December 2026',
    venue: 'Zenodo Preprint · CC BY 4.0',
    doi: '10.5281/zenodo.24786228',
    url: 'https://doi.org/10.5281/zenodo.24786228',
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
  },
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
  const [copiedDoi, setCopiedDoi] = useState<string | null>(null);
  const expSection = useInView();
  const projectSection = useInView();
  const writingSection = useInView();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyBibtex = (doi: string, bibtex: string) => {
    navigator.clipboard.writeText(bibtex);
    setCopiedDoi(doi);
    setTimeout(() => setCopiedDoi(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-300 antialiased">
      {/* NAV */}
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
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
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 px-4 py-1.5 text-xs font-medium tracking-widest text-cyan-400 uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
            Available for opportunities
          </div>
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
            I&apos;m a computer science student at Mälardalen University interested in how large language
            models are evaluated, aligned, and run locally on real hardware. Alongside my studies,
            I&apos;ve spent the past year working on AI evaluation and data quality, following earlier
            operations roles at Nordic Tech Week and in the Finnish Defence Forces. Most of my free time
            goes toward tinkering with local inference setups, Linux, and hardware repairs.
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
