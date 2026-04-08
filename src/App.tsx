import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ScrollHighlightText from './components/ScrollHighlightText';
import { useInView } from './hooks/useScrollHighlight';

// ─── Navbar ───────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['about', 'experience', 'projects', 'skills', 'education', 'contact'];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 300) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-xl font-bold gradient-text tracking-tight">
          D.
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link text-sm font-medium tracking-wide ${
                activeSection === link.href.slice(1) ? 'text-white' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="mailto:drishtidesai2005@gmail.com"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-neutral-300 hover:bg-violet-500/20 hover:border-violet-500/40 hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/10"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available
        </a>
      </div>
    </motion.nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Glows */}
      <div className="hero-glow top-1/4 left-1/4 floating" />
      <div className="hero-glow bottom-1/4 right-1/4 floating" style={{ animationDelay: '3s' }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.06),transparent_70%)]" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-neutral-400"
        >
          <span className="glow-dot" />
          Computer Engineering Student
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="text-white">Drishti Abhay</span>
          <br />
          <span className="gradient-text">Desai</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-4 leading-relaxed"
        >
          Building scalable backend systems and intelligent data-driven applications.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-neutral-500 max-w-xl mx-auto mb-10"
        >
          Computer Engineering student focused on backend systems, automation, and real-world problem solving.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex items-center justify-center gap-4"
        >
          <a
            href="mailto:drishtidesai2005@gmail.com"
            className="group relative px-8 py-3 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/30 hover:-translate-y-0.5 overflow-hidden"
          >
            <span className="relative z-10">Get in Touch</span>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="https://github.com/Drishti-Desai"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-full border border-white/10 text-neutral-300 font-medium hover:bg-white/5 hover:border-white/20 hover:text-white transition-all duration-300 hover:-translate-y-0.5"
          >
            GitHub →
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-violet-400"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── Section Wrapper ──────────────────────────────────────────────
function Section({
  id,
  children,
  className = '',
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`py-24 md:py-32 ${className}`}>
      <div className="max-w-6xl mx-auto px-6">{children}</div>
    </section>
  );
}

function SectionTitle({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) {
  const { ref, isInView } = useInView(0.2);
  return (
    <div ref={ref} className="mb-16">
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2"
      >
        {children}
        <span className="gradient-text">.</span>
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-neutral-500"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: 60 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="h-1 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full mt-4"
      />
    </div>
  );
}

// ─── About Section ────────────────────────────────────────────────
function About() {
  return (
    <Section id="about">
      <SectionTitle subtitle="A quick intro about me">About</SectionTitle>
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <ScrollHighlightText
            text="Motivated third-year Computer Engineering student with strong problem-solving skills and experience building real-world applications. Passionate about clean, efficient, and user-focused systems."
            className="text-xl md:text-2xl font-light leading-relaxed"
          />
        </div>
        <div className="space-y-6">
          {[
            { icon: '🎯', title: 'Focus', desc: 'Backend systems, APIs, and automation workflows' },
            { icon: '⚡', title: 'Approach', desc: 'Clean architecture, scalable solutions, real impact' },
            { icon: '🚀', title: 'Goal', desc: 'Building technology that solves meaningful problems' },
          ].map((item, i) => (
            <FadeInCard key={i} delay={i * 0.15}>
              <div className="glass-card rounded-2xl p-6 flex items-start gap-4 transition-all duration-500 cursor-default group">
                <span className="text-2xl group-hover:scale-125 transition-transform duration-300">
                  {item.icon}
                </span>
                <div>
                  <h3 className="font-semibold text-white mb-1 group-hover:text-violet-300 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-neutral-400 text-sm">{item.desc}</p>
                </div>
              </div>
            </FadeInCard>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── FadeInCard ───────────────────────────────────────────────────
function FadeInCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, isInView } = useInView(0.15);
  return (
    <div ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// ─── Experience Section ───────────────────────────────────────────
function Experience() {
  const highlights = [
    'Built backend services using Golang & FastAPI',
    'Designed secure REST APIs for billing systems',
    'Integrated PostgreSQL, MongoDB, MariaDB',
    'Built automation workflows using LangGraph and n8n',
    'Deployed services on GCP',
  ];

  return (
    <Section id="experience">
      <SectionTitle subtitle="Where I've worked">Experience</SectionTitle>
      <FadeInCard>
        <div className="glass-card rounded-3xl p-8 md:p-10 transition-all duration-500 group relative overflow-hidden">
          {/* Hover gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-violet-200 transition-colors duration-300">
                  Jio Platforms Limited
                </h3>
                <p className="text-violet-400 font-medium">Software Engineering Intern</p>
              </div>
              <div className="mt-2 md:mt-0 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-sm text-violet-300">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                Jan 2026 – Apr 2026
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-300 group/item"
                >
                  <span className="mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-gradient-to-r from-violet-400 to-indigo-400 group-hover/item:scale-150 transition-transform duration-300" />
                  <span className="text-neutral-300 text-sm">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </FadeInCard>
    </Section>
  );
}

// ─── Projects Section ─────────────────────────────────────────────
function Projects() {
  const projects = [
    {
      title: 'AirGuard',
      desc: 'AQI prediction system using Prophet, Pandas, Scikit-learn. Achieved 99% accuracy with time-series forecasting.',
      tags: ['Python', 'Prophet', 'Pandas', 'Scikit-learn'],
      icon: '🌬️',
      accent: 'from-emerald-500/20 to-teal-500/20',
      borderAccent: 'hover:border-emerald-500/30',
    },
    {
      title: 'ParkingSmartly',
      desc: 'Smart parking system using Java & MySQL. Real-time slot tracking, role-based access control, and management dashboard.',
      tags: ['Java', 'MySQL', 'REST API'],
      icon: '🅿️',
      accent: 'from-blue-500/20 to-cyan-500/20',
      borderAccent: 'hover:border-blue-500/30',
    },
  ];

  return (
    <Section id="projects">
      <SectionTitle subtitle="Things I've built">Projects</SectionTitle>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, i) => (
          <FadeInCard key={i} delay={i * 0.2}>
            <div
              className={`glass-card rounded-3xl p-8 transition-all duration-500 group cursor-default relative overflow-hidden h-full ${project.borderAccent}`}
            >
              {/* Hover gradient background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                    {project.icon}
                  </span>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/20 group-hover:bg-white/5 transition-all duration-300">
                    <svg className="w-4 h-4 text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-200 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed mb-6">{project.desc}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-neutral-400 border border-white/5 group-hover:border-white/10 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeInCard>
        ))}
      </div>
    </Section>
  );
}

// ─── Skills Section ───────────────────────────────────────────────
function Skills() {
  const categories = [
    {
      title: 'Languages',
      icon: '💻',
      skills: ['Python', 'Java', 'C++', 'JavaScript', 'SQL', 'Golang'],
    },
    {
      title: 'Frameworks & Tools',
      icon: '🛠️',
      skills: ['FastAPI', 'React', 'Node.js', 'n8n', 'LangGraph'],
    },
    {
      title: 'Databases',
      icon: '🗄️',
      skills: ['PostgreSQL', 'MongoDB', 'MariaDB', 'MySQL'],
    },
    {
      title: 'Cloud & DevOps',
      icon: '☁️',
      skills: ['GCP', 'Docker', 'Git', 'REST APIs'],
    },
  ];

  return (
    <Section id="skills">
      <SectionTitle subtitle="Technologies I work with">Skills</SectionTitle>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <FadeInCard key={i} delay={i * 0.1}>
            <div className="glass-card rounded-2xl p-6 transition-all duration-500 group h-full">
              <span className="text-3xl mb-4 block group-hover:scale-110 transition-transform duration-300">
                {cat.icon}
              </span>
              <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-4 group-hover:text-violet-300 transition-colors duration-300">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className="skill-pill px-3 py-1.5 rounded-lg text-sm text-neutral-300 cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </FadeInCard>
        ))}
      </div>
    </Section>
  );
}

// ─── Education Section ────────────────────────────────────────────
function Education() {
  return (
    <Section id="education">
      <SectionTitle subtitle="Academic background">Education</SectionTitle>
      <FadeInCard>
        <div className="glass-card rounded-3xl p-8 md:p-10 transition-all duration-500 group relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl group-hover:scale-110 transition-transform duration-300">🎓</span>
                <h3 className="text-xl font-bold text-white group-hover:text-violet-200 transition-colors duration-300">
                  B.Tech Computer Engineering
                </h3>
              </div>
              <p className="text-neutral-400">Shah and Anchor Kutchhi Engineering College</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-center px-6 py-4 rounded-2xl bg-white/5 border border-white/10 group-hover:border-violet-500/30 transition-all duration-300">
                <p className="text-3xl font-bold gradient-text">8.016</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wider mt-1">CGPA</p>
              </div>
            </div>
          </div>
        </div>
      </FadeInCard>
    </Section>
  );
}

// ─── Scroll Text Section (Big scroll-highlight quote) ─────────────
function ScrollTextSection() {
  return (
    <Section id="philosophy" className="relative">
      <div className="max-w-3xl mx-auto text-center py-16">
        <ScrollHighlightText
          text="I believe in writing code that not only works but tells a story. Every line should have purpose, every system should scale, and every solution should make someone's life easier."
          className="text-2xl md:text-4xl font-light leading-relaxed"
        />
      </div>
    </Section>
  );
}

// ─── Contact / Footer ─────────────────────────────────────────────
function Contact() {
  const { ref, isInView } = useInView(0.2);

  return (
    <Section id="contact">
      <div ref={ref} className="text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's build something<br />
            <span className="gradient-text">together</span>
          </h2>
          <p className="text-neutral-400 mb-10 text-lg">
            Always open to new opportunities and interesting collaborations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:drishtidesai2005@gmail.com"
              className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/30 hover:-translate-y-1 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                drishtidesai2005@gmail.com
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>

            <a
              href="https://github.com/Drishti-Desai"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border border-white/10 text-neutral-300 font-medium hover:bg-white/5 hover:border-white/20 hover:text-white transition-all duration-300 hover:-translate-y-1 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-24 pt-8 border-t border-white/5 text-center">
        <p className="text-neutral-600 text-sm">
          © 2026 Drishti Abhay Desai. Crafted with passion.
        </p>
      </div>
    </Section>
  );
}

// ─── Floating Cursor Glow ──────────────────────────────────────────
function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-[100] w-[600px] h-[600px] rounded-full opacity-[0.04] hidden md:block"
      style={{
        background: 'radial-gradient(circle, rgba(139, 92, 246, 1) 0%, transparent 70%)',
        left: pos.x - 300,
        top: pos.y - 300,
        transition: 'left 0.15s ease-out, top 0.15s ease-out',
      }}
    />
  );
}

// ─── App ──────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="relative bg-[#0a0a0a] min-h-screen">
      <CursorGlow />
      <Navbar />
      <Hero />
      <div className="section-divider" />
      <About />
      <div className="section-divider" />
      <ScrollTextSection />
      <div className="section-divider" />
      <Experience />
      <div className="section-divider" />
      <Projects />
      <div className="section-divider" />
      <Skills />
      <div className="section-divider" />
      <Education />
      <div className="section-divider" />
      <Contact />
    </div>
  );
}
