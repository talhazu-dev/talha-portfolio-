import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  Globe,
  Star,
  Terminal as TerminalIcon,
} from 'lucide-react';

const terminalLines = [
  { text: '$ python push_pages.py --project=structura-flow', color: 'text-emerald-300' },
  { text: '→ connecting to Sanity Studio Mutations API...', color: 'text-slate-300' },
  { text: '→ validating TypeScript schema: [PASS]', color: 'text-emerald-400' },
  { text: '→ generating FAQPage JSON-LD markup: [PASS]', color: 'text-emerald-400' },
  { text: '→ syncing B2B HealthTech & FinTech pages: [201 Created]', color: 'text-amber-300' },
  { text: '→ status: 100% automated SEO pipeline live ✓', color: 'text-emerald-400' },
];

const stats = [
  { value: '2+ yrs', label: 'SEO & Content Experience' },
  { value: '15+', label: 'Projects & Systems Built' },
  { value: '10+', label: 'Core Tech & AI Tools' },
];

const skills = {
  'Content & SEO': ['Technical Writing', 'Technical SEO', 'On-Page & Audits', 'Content Strategy', 'Keyword Research', 'B2B SaaS Copy'],
  'Headless CMS & Data': ['Sanity CMS', 'TypeScript Schemas', 'JSON-LD Markup', 'Mutations API', 'WordPress', 'Semrush'],
  'AI & Automation': ['Python', 'LangChain', 'OpenAI API', 'RAG Assistants', 'Streamlit', 'Web Scraping'],
  'Web & DevOps': ['React', 'Tailwind CSS', 'JavaScript', 'Git & GitHub', 'Vercel', 'Docker'],
};

const experience = [
  {
    role: 'Associate Technical Content Engineer',
    company: 'InvoZone · Lahore, On-site',
    period: 'Dec 2026 – Present',
    desc: 'Driving end-to-end technical content architecture, HealthTech/FinTech/AI service pages, case studies, and headless CMS workflows.',
  },
  {
    role: 'AI Chatbot Developer Intern',
    company: 'Innoviast · Remote',
    period: 'Jun 2026 – Aug 2026',
    desc: 'Built and deployed custom Python-based conversational AI chatbots integrated into client websites across Middle East markets.',
  },
  {
    role: 'Search Engine Optimization Executive',
    company: 'Devonicx · Lahore, On-site',
    period: 'Jan 2026 – Jun 2026',
    desc: 'Led organic search optimization, technical site audits, and B2B inbound pipeline growth strategies.',
  },
  {
    role: 'Web Content Writer',
    company: 'The Ranking Geeks.ai · Lahore, On-site',
    period: 'May 2024 – Dec 2024',
    desc: 'Produced SEO-friendly web content, long-form technical articles, and brand copy across client niches.',
  },
];

const projects = [
  {
    badge: 'FLAGSHIP PROJECT',
    metric: '100% Automated Schema',
    title: 'StructuraFlow — Headless CMS & JSON-LD Pipeline',
    desc: 'A Python automation pipeline integrated with Sanity Studio that validates TypeScript schemas, pushes structured B2B service pages via the Mutations API, and auto-generates FAQPage JSON-LD markup.',
    tech: ['Sanity CMS', 'Python', 'TypeScript', 'JSON-LD', 'Mutations API'],
    github: 'https://github.com/talhazu-dev/StructuraFlow',
  },
  {
    badge: 'CONVERSATIONAL AI',
    metric: 'RAG Powered',
    title: 'AI Chatbot & RAG Assistant',
    desc: 'Custom Python-based RAG assistant using LangChain, vector databases, OpenAI API, and Streamlit to answer domain-specific queries accurately with zero fluff.',
    tech: ['Python', 'LangChain', 'OpenAI API', 'Vector DB', 'Streamlit'],
    github: 'https://github.com/talhazu-dev',
  },
  {
    badge: 'WEB APP',
    metric: 'Deployed on Vercel',
    title: 'AI Prompt Craft Studio',
    desc: 'Modern React and Tailwind CSS workspace for crafting, testing, and refining high-impact prompts for SEO, content engineering, and B2B workflows.',
    tech: ['React', 'Tailwind CSS', 'OpenAI API', 'Vercel'],
    github: 'https://github.com/talhazu-dev',
  },
];

const testimonials = [
  {
    name: 'Project Manager',
    role: 'B2B Tech & SaaS Delivery',
    quote:
      'Talha combines deep technical SEO knowledge with clean execution. His Sanity CMS workflows and structured service pages consistently save our team hours of manual publishing.',
    rating: 5,
  },
  {
    name: 'Operations Lead',
    role: 'Middle East E-Commerce Client',
    quote:
      'The Python AI chatbot Talha integrated into our website handles customer queries accurately and feels natural. Professional communication and on-time delivery throughout.',
    rating: 5,
  },
  {
    name: 'Content Strategy Peer',
    role: 'HealthTech & FinTech Vertical',
    quote:
      'Whether it is auditing complex staging pages, fixing schema markup, or translating technical briefs into high-converting copy, Talha brings sharp attention to detail every time.',
    rating: 5,
  },
];

function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#10B981', '#F59E0B', '#CBD5E1'];
    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.65,
      vy: (Math.random() - 0.5) * 0.65,
      r: Math.random() * 2 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const mouse = { x: null, y: null };
    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseout', onLeave);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.7;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = '#10B981';
            ctx.globalAlpha = (1 - dist / 145) * 0.25;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = '#F59E0B';
            ctx.globalAlpha = (1 - dist / 170) * 0.5;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
}

export default function App() {
  const [visibleLines, setVisibleLines] = useState(1);

  useEffect(() => {
    if (visibleLines < terminalLines.length) {
      const timer = setTimeout(() => setVisibleLines((v) => v + 1), 900);
      return () => clearTimeout(timer);
    }
  }, [visibleLines]);

  return (
    <div className="relative min-h-screen text-slate-100 overflow-x-hidden selection:bg-emerald-500/30">
      {/* Interactive Constellation Background */}
      <ParticleBackground />

      {/* Ambient Color Glows (Emerald & Warm Gold) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[10%] h-[450px] w-[450px] rounded-full bg-emerald-500/15 blur-[130px]" />
        <div className="absolute top-[20%] right-[5%] h-[420px] w-[420px] rounded-full bg-amber-500/10 blur-[130px]" />
        <div className="absolute bottom-[-10%] left-[35%] h-[400px] w-[400px] rounded-full bg-teal-500/10 blur-[130px]" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050A08]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <a href="#" className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-emerald-500 via-teal-400 to-amber-400 p-[2px]">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#050A08] text-xs font-bold text-white">
                TZ
              </div>
            </div>
            <span className="font-script text-3xl leading-none tracking-wide text-white pr-1">
              Talha <span className="text-emerald-400">Zubair</span>
            </span>
          </a>
          <nav className="hidden sm:flex items-center gap-7 text-sm text-slate-300">
            <a href="#experience" className="hover:text-emerald-400 transition">experience</a>
            <a href="#skills" className="hover:text-emerald-400 transition">skills</a>
            <a href="#projects" className="hover:text-emerald-400 transition">projects</a>
            <a href="#testimonials" className="hover:text-emerald-400 transition">reviews</a>
            <a href="#contact" className="hover:text-amber-400 transition">contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pt-16 pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              open for freelance &amp; B2B collaborations
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl font-medium italic leading-tight text-slate-200 sm:text-5xl"
            >
              Hi, I&apos;m <br />
              <span className="font-script not-italic font-normal text-7xl sm:text-8xl leading-[1.05] bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300 bg-clip-text text-transparent pr-2">
                Talha Zubair
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-3 font-serif text-xl sm:text-2xl font-medium tracking-wide text-slate-100"
            >
              Technical Content Engineer &amp; SEO Architect
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-4 max-w-xl font-serif italic text-[17px] leading-relaxed text-slate-300/90"
            >
              I build search-ready content systems, Headless CMS pipelines (Sanity),
              automated JSON-LD workflows, and custom Python AI chatbots for B2B SaaS,
              HealthTech, and FinTech brands.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/40 hover:opacity-90 transition"
              >
                View projects <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-white hover:border-amber-400/40 hover:bg-white/10 transition"
              >
                Contact me
              </a>
            </motion.div>

            {/* Stats Bar */}
            <div className="mt-10 flex flex-wrap gap-8 border-t border-white/10 pt-6">
              {stats.map((st) => (
                <div key={st.label}>
                  <p className="font-display text-2xl font-bold text-white">{st.value}</p>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">{st.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Photo with Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative flex justify-center lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-emerald-400/20 bg-gradient-to-b from-emerald-500/25 via-transparent to-amber-500/25 p-2 backdrop-blur-md shadow-2xl shadow-emerald-950/60">
              <img
                src="/talha.jpg"
                alt="Talha Zubair"
                className="h-[340px] w-[280px] rounded-2xl object-cover object-top"
              />
              <motion.span
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-5 top-8 rounded-full border border-emerald-400/40 bg-[#08120E]/90 px-3.5 py-1 text-xs font-medium text-emerald-300 shadow-lg"
              >
                Sanity CMS
              </motion.span>
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-5 bottom-12 rounded-full border border-amber-400/40 bg-[#08120E]/90 px-3.5 py-1 text-xs font-medium text-amber-300 shadow-lg"
              >
                Python &amp; AI
              </motion.span>
              <motion.span
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute right-4 -bottom-4 rounded-full border border-teal-400/40 bg-[#08120E]/90 px-3.5 py-1 text-xs font-medium text-teal-300 shadow-lg"
              >
                Technical SEO
              </motion.span>
            </div>
          </motion.div>
        </div>

        {/* Live Animated Terminal Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-14 max-w-2xl rounded-2xl border border-emerald-500/20 bg-[#08100C]/90 p-5 font-mono text-xs sm:text-sm shadow-2xl backdrop-blur-md"
        >
          <div className="mb-3 flex items-center gap-2 border-b border-white/10 pb-3">
            <span className="h-3 w-3 rounded-full bg-rose-500/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            <span className="ml-2 flex items-center gap-1.5 text-[11px] text-slate-400">
              <TerminalIcon className="h-3.5 w-3.5" /> structura-flow — bash
            </span>
          </div>
          <div className="space-y-1.5">
            {terminalLines.slice(0, visibleLines).map((line, i) => (
              <p key={i} className={line.color}>
                {line.text}
              </p>
            ))}
            <span className="inline-block h-4 w-2 animate-pulse bg-emerald-400" />
          </div>
        </motion.div>
      </section>

      {/* Experience */}
      <section id="experience" className="relative z-10 mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl font-bold text-white">
          <span className="mr-3 text-sm font-mono text-amber-400">01</span>Experience
        </h2>
        <div className="mt-10 space-y-6">
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-2xl border border-white/10 bg-[#08100C]/70 p-6 backdrop-blur-md hover:border-emerald-500/40 transition"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-white">{exp.role}</h3>
                <span className="text-xs font-mono text-emerald-400">{exp.period}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-amber-300">{exp.company}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{exp.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills & Stack */}
      <section id="skills" className="relative z-10 mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl font-bold text-white">
          <span className="mr-3 text-sm font-mono text-emerald-400">02</span>Skills &amp; stack
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(skills).map(([group, list]) => (
            <div
              key={group}
              className="rounded-2xl border border-white/10 bg-[#08100C]/70 p-6 backdrop-blur-md"
            >
              <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                {group}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {list.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative z-10 mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl font-bold text-white">
          <span className="mr-3 text-sm font-mono text-teal-400">03</span>Projects
        </h2>
        <div className="mt-10 space-y-6">
          {projects.map((p) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-white/10 bg-[#08100C]/75 p-7 backdrop-blur-md hover:border-amber-500/40 transition"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-amber-400">
                  {p.badge}
                </span>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  {p.metric}
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-white">{p.title}</h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">{p.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 hover:text-amber-300 transition"
              >
                View source on GitHub <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials / Reviews */}
      <section id="testimonials" className="relative z-10 mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl font-bold text-white">
          <span className="mr-3 text-sm font-mono text-amber-400">04</span>Reviews &amp; Testimonials
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#08100C]/70 p-6 backdrop-blur-md hover:border-emerald-500/40 transition"
            >
              <div>
                <div className="mb-4 flex items-center gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="font-serif italic text-[15px] leading-relaxed text-slate-300">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-display text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs text-emerald-400">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Card */}
      <footer id="contact" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-[#08100C]/80 to-amber-500/10 p-10 text-center sm:p-16 backdrop-blur-xl">
          <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
            Let&apos;s build something reliable.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-slate-300">
            Open to B2B Technical SEO, Sanity CMS automation, and custom AI chatbot projects.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="https://www.linkedin.com/in/talhazubair212"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-500 px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition"
            >
              <Globe className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href="https://github.com/talhazu-dev"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-2.5 text-sm font-medium text-white hover:border-amber-400/40 hover:bg-white/10 transition"
            >
              <Code2 className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-slate-500">
          © 2026 Talha Zubair · Built with React, Tailwind CSS &amp; Framer Motion
        </p>
      </footer>
    </div>
  );
}