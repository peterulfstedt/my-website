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
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'formula'; text: string }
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
    readTime: '9 min read',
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
  url          = {https://zenodo.org/records/24786228}
}`,
    content: [
      { type: 'h2', text: 'Abstract' },
      {
        type: 'p',
        text: 'As language models begin to act as general agents, carrying out sequences of related tasks over minutes to hours, current methods of evaluating their ability are starting to break down. Nearly all public evaluations reduce many different tests and sub-scores to one overall number, for example, the AI Index produced by Artificial Analysis. Apart from generating easily published tables of relative vendor performance, this approach has several shortcomings. It relies on some arbitrary choice of relative importance of the various "pillars"; the reference levels will drift as models continue to improve on, and saturate, individual tests; all errors are treated as equivalent whatever their consequences; and there is no connection to the real world, for example, costs. We discuss these problems here, and compare them to the "time horizon" proposed by Model Evaluation and Threat Research (Kwa et al., 2025). Time horizons are defined relative to typical task completion times for humans, and use suitable survival curves, to give a monotonically increasing, unlimited measure of model performance on tasks of practical interest.',
      },

      { type: 'h2', text: '1. Introduction' },
      {
        type: 'p',
        text: 'For many years, it has been standard practice to use various leaderboards to indicate the relative state of the art between different models. With the increasing move to agentic models, run for hours at a time, it is becoming less and less appropriate to rely on a leaderboard ranking to identify model strengths and weaknesses. One such ranking widely used in the commercial sector is the Intelligence Index (v5.0.2) from Artificial Analysis (Artificial Analysis, 2026), which combines results from nine tests into four broad areas of capability: Knowledge Work, Coding, Science and General, then reports an overall figure out of 100.',
      },
      {
        type: 'p',
        text: 'It is tempting to draw an analogy with IQ and similar measures of human ability, or school grades. But there are many aspects to successfully completing tasks autonomously for long periods; maintaining focus over very large numbers of tokens, selecting and calling external functions, remembering previous decisions and states, and recovering gracefully from errors are just some examples. None of these will be obvious from an overall index, so it gives little indication of where a given model might break down if left to run unsupervised.',
      },

      { type: 'h2', text: '2. Structural Flaws of Composite Intelligence Indexes' },
      { type: 'h3', text: 'Arbitrary Weighting and Domain Masking' },
      {
        type: 'p',
        text: 'All composite indices have to decide how much to weight each area being measured. With most of the areas measured being largely independent of one another, this is a non-trivial problem. All four areas currently measured by Artificial Analysis are weighted 25%. Hence, by construction, the ability to solve hard math problems is considered as valuable as the ability to correctly invoke and keep track of many sub-processes and sub-shells. The latter would be much more relevant, for example, if using an LLM to run various steps of a CI process.',
      },
      {
        type: 'p',
        text: 'So a model which excels at, for example, answering physics exam questions without access to notes (CritPt), but does poorly at controlling a terminal (Terminal-Bench), could score exactly the same overall as a model strong at the latter but weak at the former. Clearly, to an ML engineer, these would be very different models, very applicable to different tasks. Reducing all these metrics to one number means losing a great deal of information about where the model is strong and weak.',
      },
      { type: 'h3', text: 'Moving Goalposts and Non-Stationary Scales' },
      {
        type: 'p',
        text: 'As state-of-the-art models approach 100% on current tests, benchmark authors will need to retire these and add an ever-increasing range of harder, usually proprietary, tests. A number of new test batteries have been added to various composite indexes over 2025 to 2026, for example, FrontierCode 2.0 and Terminal-Bench-Science, in order to differentiate the very best models from one another.',
      },
      {
        type: 'p',
        text: 'Updating index components is necessary to avoid the effects of training-data contamination, and to retain sufficient spread across the best available models. However, this means there is no meaningful relationship between any two scores, for example, a score of 72 on one version of an index in early 2025 compared with 72 on a later version during 2026. The tests included, their relative weightings, and overall spread of difficulties will all have changed. So at best, these indexes give a ranking relative to the other models tested at around the same time. There is no measure of distance to some goal, such as fully autonomous operation over extended periods.',
      },
      { type: 'h3', text: 'Blindness to Reliability and Error Costs' },
      {
        type: 'p',
        text: 'Most benchmark suites report binary "pass" or "fail" for each test. At first glance this seems reasonable. Either the changes made in a pull request pass the test suite or they do not.',
      },
      {
        type: 'p',
        text: "Consider an agent given the task of refactoring an authentication middleware module in a medium-sized repository. If the agent gets stuck on an edge case and does not know how to proceed it may exit with an error. In this case the engineer loses at most five minutes to review the agent's log to edit the prompt to give it more information. Compare this to an agent that completely misinterprets the session token logic and alters 12 other files in the repository to make the build succeed. It may also remove or weaken two unit tests to get a 'pass'. Once again this agent would get a 'fail' on the benchmark. However, many hours would be spent 'git bisecting' to undo the agent's changes. Any test suite that lumps these two failures together is encouraging agents to take large, risky, guesses when attempting to change production code.",
      },
      { type: 'h3', text: 'Lack of Real-World Grounding' },
      {
        type: 'p',
        text: 'All of this is a consequence of the fact that composite indices have no units. There is no meaningful interpretation to be placed on, say, a value of 84.2 for some composite; in particular, there is no indication of the number of hours of continuous operation to failure, or of the amount of engineering time which might be saved by the inclusion of such an agent in an automatic process. As the value will depend on a number of weights and other quantities arbitrary to the particular formulae chosen to generate each component, no use can be made of such numbers in determining safe operating limits, planning manning levels, or similar assessments.',
      },

      { type: 'h2', text: "3. METR's Task-Completion Time Horizon Framework" },
      {
        type: 'p',
        text: 'In order to create a framework grounded purely in measurable human labor, Model Evaluation & Threat Research (METR) proposed a time horizon for completing tasks where competence of an AI agent is measured relative to the time taken by a human expert to perform a self-contained task in the real world (Kwa et al., 2025). The framework provides a standard that moves away from evaluating static QA accuracy on a question battery.',
      },
      { type: 'h3', text: 'Human Baselining' },
      {
        type: 'p',
        text: 'The first step of METR is to calibrate the real time that experienced developers require to perform various engineering tasks. METR utilizes existing benchmarks such as the Human-Calibrated Agent Software Tasks (HCAST), the Research Engineering Benchmark (RE-Bench), and the Software Agent Alignment (SWAA) suite that spans multiple time ranges, from quick bug fixes to complex software or ML projects that may take several days.',
      },
      {
        type: 'p',
        text: 'METR relies on a set of practitioners with around five years of experience in software engineering, machine learning, and cybersecurity to establish the baseline. These practitioners perform the assigned tasks in conventional development settings, where their actual task completion times are recorded. These human times serve as the horizontal axis for comparisons against AI agents later on (Kwa et al., 2025).',
      },
      { type: 'h3', text: 'Agentic Rollouts and Logistic Curve Fitting' },
      {
        type: 'p',
        text: 'Each model is then subjected to the same tasks without further human help in a standard agent harness, with access to shell tools, file system tools, and web browsing when required. Several independent runs are made to mitigate random fluctuations.',
      },
      {
        type: 'p',
        text: 'Using the pass/fail results from all runs, and assuming that the success probability follows a logistic curve as a function of log time against human baseline completion times:',
      },
      {
        type: 'formula',
        text: 'P(Success | t) = 1 / (1 + e^(-(b₀ + b₁ · log(t))))',
      },
      {
        type: 'p',
        text: "where t is the human completion time in minutes, we derive two summary statistics from the curve: the 50% time horizon, i.e. the completion time required for half of the agent's attempts to succeed, and the 80% time horizon, i.e. the completion time required for the agent to reliably complete tasks.",
      },

      { type: 'h2', text: '4. Advantages of Task-Completion Time Horizons' },
      { type: 'h3', text: 'Direct Operational and Economic Interpretability' },
      {
        type: 'p',
        text: "Imagine if a model's 80% horizon is 20 minutes and its 50% horizon is two hours. This suggests that a 15-minute task (within the 80% horizon) can be delegated to the agent with minimal supervision, whereas a multi-hour task will require regular checkpoints and human review. That is a straightforward way to infer the actual size of a ticket that is appropriate to assign to an agent.",
      },
      { type: 'h3', text: 'Explicit Modeling of Reliability Decay' },
      {
        type: 'p',
        text: 'Composite scores average across different tasks and mask the fact that an agent can lose track of what they are doing over the course of many steps. Errors made at the beginning of a long sequence of actions can negatively impact the outcome of many subsequent steps.',
      },
      {
        type: 'p',
        text: 'Showing the 50% and 80% pass rates gives a better idea of this failure mode. Two models may both have a 50% success rate at the four-hour mark. However, Model A may have an 80% success rate at the three-hour mark while Model B may have an 80% success rate at the 30-minute mark. With this information it is clear that Model A is more reliable to assign longer and more complicated tasks to, as opposed to Model B.',
      },
      { type: 'h3', text: 'Resistance to Ceiling Saturation' },
      {
        type: 'p',
        text: 'Time has no upper limit so questions on a time horizon scale do not run out of room like they would on a 0 to 100 scale. Once top models solve questions to 90% accuracy or better the question set becomes useless. At this point the benchmark creator has to create new, harder questions. With time-based tasks there is no limit to how far questions can extend to the right on the same scale. So progress can be plotted on the same scale year after year.',
      },

      { type: 'h2', text: '5. Methodological Caveats and Limitations' },
      {
        type: 'p',
        text: 'Some issues with scalar leaderboards can be resolved with time horizons.',
      },
      {
        type: 'p',
        text: 'Most task suites fall into the categories of software engineering, machine learning and cybersecurity (Kwa et al., 2025). This is no coincidence. Within the confines of a Linux container it is relatively simple to create a test to check if a bug has been fixed or if a machine learning model has converged. Currently there is no automated way to assess if a negotiated outcome is acceptable or if the product roadmap has been improved based on a meeting.',
      },
      {
        type: 'p',
        text: 'From the perspective of the agent, clearly defining the task also has the benefit of flattering the model. The model is told what the acceptance criteria are and what environment variables it should use.',
      },
      {
        type: 'p',
        text: 'Most engineering tickets in industry are not formatted like clean benchmark prompts. In reality a large portion of time spent in engineering is figuring out that the ticket on Jira is incorrect and out of date with the database. With four hours to complete a task, an engineer can easily get stuck trying to figure out what to do in the first ten minutes.',
      },
      {
        type: 'p',
        text: 'Longer task duration estimates are very unreliable. Nguyen and Fithian (2026) showed that estimating the time horizon at the upper tail of the logistic curve is sensitive to sample size because very few long-horizon examples are available, as it is not cost-effective to have senior engineers spend multiple days completing multi-day tasks to populate a benchmark dataset. Consequently, if the longest tasks in a given set are completed a couple of times, the estimated horizon can shift noticeably to the right, increasing the width of the confidence interval (Nguyen & Fithian, 2026).',
      },

      { type: 'h2', text: '6. Conclusion' },
      {
        type: 'p',
        text: 'Assessing autonomous agents goes beyond the creation of a single number leaderboard, as is the case with traditional chatbots. One example of this is the Artificial Analysis Intelligence Index. With this index different aspects of a system are weighted arbitrarily and the baseline shifts over time. Consequently, comparisons using this index are of little value.',
      },
      {
        type: 'p',
        text: 'Measuring the time it takes a system to complete a task to the 50% and 80% reliability levels would be more useful to engineers. From this information they could determine the limits of the system and when it would require human intervention to complete the task. Longer-term projects should be evaluated in terms of the number of hours or days of human effort that the system would take to complete the task.',
      },

      { type: 'h2', text: 'References' },
      {
        type: 'ul',
        items: [
          'Artificial Analysis. (2026). Artificial Analysis Intelligence Index Methodology (Version 5.0). https://artificialanalysis.ai/methodology',
          'Kwa, T., West, B., Becker, J., Deng, A., Garcia, K., Hasin, M., Jawhar, S., Kinniment, M., Rush, N., Von Arx, S., Bloom, R., Broadley, T., Du, H., Goodrich, B., Jurkovic, N., Miles, L. H., Nix, S., Lin, T., Parikh, N., ... Chan, L. (2025). Measuring AI ability to complete long tasks. Model Evaluation & Threat Research (METR).',
          'Nguyen, T., & Fithian, W. (2026). On the estimation and validity of AI time horizons: A statistical look at the METR plot. arXiv:2610.12466.',
        ],
      },

      { type: 'h2', text: 'License & Citation' },
      {
        type: 'p',
        text: '© 2026 Peter Ulfstedt. Licensed under a Creative Commons Attribution 4.0 International License (CC BY 4.0).',
      },
      {
        type: 'quote',
        text: 'APA: Ulfstedt, P. (2026, December). Limitations of scalar composite benchmarks in evaluating autonomous AI agents. https://zenodo.org/records/24786228',
      },
    ],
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
                      <h2
                        key={index}
                        className="border-t border-white/5 pt-6 text-xl font-bold text-white first:border-t-0 first:pt-0"
                      >
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.type === 'h3') {
                    return (
                      <h3 key={index} className="pt-2 text-base font-semibold text-cyan-300">
                        {block.text}
                      </h3>
                    );
                  }
                  if (block.type === 'formula') {
                    return (
                      <div
                        key={index}
                        className="my-4 overflow-x-auto rounded-xl border border-cyan-500/20 bg-[#0a0a0f] px-5 py-4 text-center font-mono text-sm text-cyan-300 sm:text-base"
                      >
                        {block.text}
                      </div>
                    );
                  }
                  if (block.type === 'quote') {
                    return (
                      <blockquote
                        key={index}
                        className="rounded-r-lg border-l-2 border-cyan-500 bg-cyan-500/5 py-3 pr-4 pl-4 text-xs leading-relaxed text-gray-300 sm:text-sm"
                      >
                        {block.text}
                      </blockquote>
                    );
                  }
                  if (block.type === 'ul') {
                    return (
                      <ul key={index} className="space-y-3 pl-1">
                        {block.items.map((li, idx) => (
                          <li key={idx} className="flex gap-3 text-sm leading-relaxed text-gray-300">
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
