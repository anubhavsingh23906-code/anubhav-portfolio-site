import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  Code2,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import profileImage from "../images/profile-transparent.png";

const links = {
  github: "https://github.com/anubhavsingh23906-code",
  linkedin: "https://www.linkedin.com/in/anubhav-singh-0097b8372/",
  codeforces: "https://codeforces.com/profile/23anubhav_singh",
  email: "mailto:anubhavsingh23906@gmail.com",
  swasthya: "https://github.com/anubhavsingh23906-code/SwasthyaScan",
  proofpay: "https://github.com/anubhavsingh23906-code/ProofPay-AI",
  vivamate: "https://github.com/anubhavsingh23906-code/VivaMate",
  sparc: "https://github.com/anubhavsingh23906-code/SPARC-TinyFish",
  api: "https://swasthyascan-7kgi.onrender.com",
};

const skills = [
  {
    title: "Programming",
    icon: Code2,
    items: ["Python", "C++", "SQL"],
  },
  {
    title: "AI & machine learning",
    icon: BrainCircuit,
    items: [
      "Machine Learning",
      "PyTorch",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "NLP",
      "Exploratory Data Analysis",
    ],
  },
  {
    title: "Generative AI",
    icon: Sparkles,
    items: ["LLM Applications", "RAG", "Prompt Engineering"],
  },
  {
    title: "Backend & tools",
    icon: Layers3,
    items: [
      "FastAPI",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "Git",
      "GitHub",
      "Streamlit",
    ],
  },
];

const projects = [
  {
    number: "01",
    name: "SwasthyaScan",
    type: "AI · Computer vision",
    description:
      "An educational research prototype that classifies chest X-rays as NORMAL or PNEUMONIA with a custom PyTorch CNN.",
    tags: ["PyTorch", "Grad-CAM", "FastAPI", "Docker", "React"],
    visual: "scan",
    github: links.swasthya,
    live: links.api,
    disclaimer: "Educational research prototype — not clinically validated.",
  },
  {
    number: "02",
    name: "ProofPay AI",
    type: "Hackathon · Fintech",
    description:
      "An AI-powered payment-related project built for the PayPal AI Hackathon.",
    tags: [
      "FastAPI",
      "React",
      "TypeScript",
      "Tailwind",
      "SQLite / PostgreSQL",
      "Ollama",
      "PayPal Sandbox",
    ],
    visual: "proof",
    github: links.proofpay,
  },
  {
    number: "03",
    name: "VivaMate",
    type: "AI · Voice interaction",
    description:
      "An AI-powered voice viva preparation platform designed to help students practice technical interviews and receive feedback.",
    tags: ["React", "TypeScript", "FastAPI", "AI / LLM", "Voice"],
    visual: "viva",
    github: links.vivamate,
  },
  {
    number: "04",
    name: "SPARC",
    type: "Hackathon · Urban innovation",
    description:
      "A smart parking and urban resource coordination solution developed for hackathon participation with team Latent Legends.",
    tags: ["Latent Legends", "Hackathon project"],
    visual: "sparc",
    github: links.sparc,
  },
];

const navItems = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Journey", "#journey"],
  ["Contact", "#contact"],
];

function Reveal({ children, className = "", delay = 0, ...props }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, detail, number }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span className="eyebrow-line" />
          {eyebrow}
        </p>
        <h2>{title}</h2>
        {detail && <p className="section-detail">{detail}</p>}
      </div>
      {number && <span className="section-number">{number}</span>}
    </div>
  );
}

function ProjectVisual({ type }) {
  if (type === "scan") {
    return (
      <div className="project-visual scan-visual" aria-hidden="true">
        <div className="scan-grid" />
        <div className="xray-card">
          <div className="xray-lung lung-left" />
          <div className="xray-lung lung-right" />
          <div className="xray-spine" />
          <div className="scan-target" />
        </div>
        <div className="visual-caption">
          <span className="live-dot" /> MODEL EXPLANATION
        </div>
        <span className="visual-code">CAM / 02</span>
      </div>
    );
  }

  if (type === "proof") {
    return (
      <div className="project-visual proof-visual" aria-hidden="true">
        <div className="proof-orbit orbit-one" />
        <div className="proof-orbit orbit-two" />
        <div className="proof-core">
          <span className="proof-core-mark">P</span>
        </div>
        <div className="proof-node node-top">AI</div>
        <div className="proof-node node-right"><Check size={14} /></div>
        <div className="proof-node node-bottom">$</div>
        <span className="visual-code">PAYMENT / TRUST</span>
      </div>
    );
  }

  if (type === "viva") {
    return (
      <div className="project-visual viva-visual" aria-hidden="true">
        <div className="voice-panel">
          <span className="voice-label">PRACTICE SESSION</span>
          <div className="waveform">
            {[16, 28, 19, 38, 24, 48, 30, 55, 34, 46, 22, 38, 18, 30, 14].map(
              (height, index) => (
                <i key={index} style={{ height: `${height}px` }} />
              ),
            )}
          </div>
          <div className="voice-footer"><span /> Listening to your answer</div>
        </div>
        <span className="visual-code">VOICE / FEEDBACK</span>
      </div>
    );
  }

  return (
    <div className="project-visual sparc-visual" aria-hidden="true">
      <div className="city-grid">
        {Array.from({ length: 25 }, (_, index) => (
          <span key={index} className={index === 6 || index === 18 ? "occupied" : ""} />
        ))}
      </div>
      <div className="parking-pin"><span /></div>
      <span className="visual-code">URBAN / SYSTEMS</span>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={index * 0.08}>
      <motion.article
        className="project-card"
        whileHover={{ y: -5 }}
        transition={{ duration: 0.24, ease: "easeOut" }}
      >
        <ProjectVisual type={project.visual} />
        <div className="project-content">
          <div className="project-meta">
            <span>{project.type}</span>
            <span className="project-index">{project.number}</span>
          </div>
          <h3>{project.name}</h3>
          <p className="project-description">{project.description}</p>
          <div className="tag-list">
            {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
          </div>
          {project.disclaimer && (
            <p className="project-disclaimer">{project.disclaimer}</p>
          )}
          <div className="project-links">
            {project.github ? (
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github size={15} /> View on GitHub
              </a>
            ) : (
              <span className="link-pending">Source link unavailable</span>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer">
                Live API <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div
        className="site-background"
        style={{ "--background-image": `url(${profileImage})` }}
        aria-hidden="true"
      />
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#home" aria-label="Anubhav Singh home">
            <span className="wordmark-symbol">A<span>.</span></span>
            <span className="wordmark-name">ANUBHAV SINGH</span>
          </a>
          <nav className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
            {navItems.map(([label, href], index) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                style={{ "--nav-index": index }}
              >
                {label}
              </a>
            ))}
            <a className="nav-connect" href="#contact" onClick={() => setMenuOpen(false)}>
              Let&apos;s talk <ArrowUpRight size={14} />
            </a>
          </nav>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section section-wrap" id="home">
          <div className="hero-grid">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="hero-kicker">
                <span className="status-indicator" />
                AI/ML DEVELOPER
              </p>
              <h1>
                Building
                <br />
                <span className="headline-accent">intelligent</span> solutions
                <br />
                through code<span className="headline-period">.</span>
              </h1>
              <p className="hero-intro">Hi, I&apos;m Anubhav Singh.</p>
              <p className="hero-description">
                A Computer Science undergraduate passionate about Artificial
                Intelligence, Machine Learning, and building practical software
                solutions.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explore my work <ArrowDownRight size={16} />
                </a>
                <a
                  className="button button-resume"
                  href="/resume.pdf"
                  download="Anubhav-Singh-Resume.pdf"
                  aria-label="Download Anubhav Singh's resume"
                >
                  Download Resume <ArrowDown size={16} />
                </a>
              </div>
              <div className="hero-socials">
                <a href={links.github} target="_blank" rel="noopener noreferrer">
                  <Github size={17} /> GitHub <ArrowUpRight size={12} />
                </a>
                <span className="social-separator" />
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} />
                </a>
              </div>
            </motion.div>

          </div>
          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span> <ArrowDown size={14} />
          </a>
          <div className="hero-side-note">INDEPENDENTLY BUILDING · ALWAYS LEARNING</div>
        </section>

        <section className="content-section section-wrap" id="about">
          <Reveal>
            <SectionHeading
              eyebrow="A little about me"
              title={<>Curiosity, meet<br className="desktop-break" /> engineering.</>}
              number="01"
            />
            <div className="about-grid">
              <p className="about-lead">
                I&apos;m a second-year Computer Science student at{" "}
                <span>JSS Academy of Technical Education, Noida</span>, drawn to
                the space where intelligent systems meet useful software.
              </p>
              <div className="about-body">
                <p>
                  I&apos;m interested in AI/ML, Deep Learning, and Generative AI.
                  I enjoy turning ideas into working projects with Python, C++,
                  PyTorch, and FastAPI — and learning the engineering decisions
                  that make them dependable.
                </p>
                <p>
                  Outside model-building, I care about problem-solving,
                  thoughtful software engineering, and finding meaningful ways
                  to contribute to open source.
                </p>
                <a className="text-link" href="#journey">
                  More about my journey <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="content-section skills-section section-wrap" id="skills">
          <Reveal>
            <SectionHeading
              eyebrow="Tools of the trade"
              title="Things I work with."
              detail="A growing toolkit for exploring ideas and building useful things."
              number="02"
            />
          </Reveal>
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }, index) => (
              <Reveal key={title} delay={index * 0.07}>
                <article className="skill-group">
                  <div className="skill-heading">
                    <span className="skill-icon"><Icon size={17} strokeWidth={1.7} /></span>
                    <h3>{title}</h3>
                    <span className="skill-count">0{index + 1}</span>
                  </div>
                  <div className="skill-tags">
                    {items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="content-section projects-section section-wrap" id="projects">
          <Reveal>
            <SectionHeading
              eyebrow="Selected work"
              title="Built to make an impact."
              detail="Experiments, prototypes, and ideas brought to life with code."
              number="03"
            />
          </Reveal>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.name} project={project} index={index} />
            ))}
          </div>
        </section>

        <section className="content-section activity-section section-wrap" id="profiles">
          <Reveal>
            <SectionHeading
              eyebrow="Beyond the editor"
              title="Learning in public."
              detail="A few places where I practice, build, and keep showing up."
              number="04"
            />
          </Reveal>
          <div className="activity-layout">
            <Reveal className="coding-panel">
              <div className="panel-overline"><span className="panel-dot" /> CODING PROFILES</div>
              <div className="profile-row">
                <span className="profile-name">LeetCode</span>
                <span className="profile-stat">160+ <small>problems solved</small></span>
              </div>
              <div className="profile-row">
                <span className="profile-name">CodeChef</span>
                <span className="profile-stat">1-star <small>rating</small></span>
              </div>
              <a className="profile-row" href={links.codeforces} target="_blank" rel="noopener noreferrer">
                <span className="profile-name">Codeforces</span>
                <span className="profile-stat profile-handle">23anubhav_singh</span>
                <ArrowUpRight size={16} />
              </a>
            </Reveal>
            <Reveal className="journey-panel" delay={0.1} id="journey">
              <div className="panel-overline"><span className="panel-dot violet-dot" /> WHAT I&apos;M EXPLORING</div>
              <div className="journey-item">
                <span className="journey-marker"><BrainCircuit size={17} /></span>
                <div>
                  <h3>Independent AI/ML projects</h3>
                  <p>Learning by taking ideas from experiments to working prototypes.</p>
                </div>
                <span className="journey-label">ONGOING</span>
              </div>
              <div className="journey-item">
                <span className="journey-marker"><Sparkles size={17} /></span>
                <div>
                  <h3>Hackathon participation</h3>
                  <p>Collaborating with a team to build solutions under real constraints.</p>
                </div>
                <span className="journey-label">PARTICIPANT</span>
              </div>
              <div className="journey-item">
                <span className="journey-marker"><Code2 size={17} /></span>
                <div>
                  <h3>Open source & GSoC 2027</h3>
                  <p>Interested in contributing and preparing for future opportunities.</p>
                </div>
                <span className="journey-label">PREPARING</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <Reveal className="contact-card">
            <div className="contact-glow" />
            <div className="contact-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> OPEN TO GOOD CONVERSATIONS</p>
              <h2>Have an idea?<br /><span>Let&apos;s make it real.</span></h2>
              <p className="contact-description">
                Interested in AI, building something together, or just want to
                talk tech? I&apos;d love to hear from you.
              </p>
              <a className="contact-cta" href={links.email}>
                <Mail size={15} /> Email me
              </a>
            </div>
            <div className="contact-links">
              <span className="contact-link-prompt">FIND ME ELSEWHERE</span>
              <a href={links.github} target="_blank" rel="noopener noreferrer">
                <Github size={17} /> GitHub <ArrowUpRight size={15} />
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={17} /> LinkedIn <ArrowUpRight size={15} />
              </a>
            </div>
            <span className="contact-index">05 / 05</span>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="footer-mark" href="#home">AS<span>.</span></a>
        <p>Designed & built with intention.</p>
        <a className="footer-email" href={links.email}>
          <Mail size={13} /> anubhavsingh23906@gmail.com
        </a>
        <a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={13} /></a>
        <span className="copyright">© {new Date().getFullYear()} ANUBHAV SINGH</span>
      </footer>
    </>
  );
}

export default App;
