import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

const projects = [
  {
    number: "01",
    name: "Luke Luxe Fabrics",
    type: "FABRICS · BRAND WEBSITE",
    description:
      "A fabric brand website showcasing the latest collection and connecting visitors with the Luke Luxe brand.",
    stack: ["Brand Website", "Collection Showcase", "Netlify"],
    visual: "lukeluxe",
    href: "https://lukeluxefabrics.netlify.app/",
  },
  {
    number: "02",
    name: "Vitram Loans",
    type: "FINANCE · LOAN WEBSITE",
    description:
      "A finance website for personal, business, home, and loan-against-property options, with WhatsApp enquiries.",
    stack: ["Finance", "Loan Enquiries", "Netlify"],
    visual: "vitram",
    href: "https://vitramloans.netlify.app/",
  },
  
];

const technologies = [
  "MongoDB",
  "Express",
  "React",
  "Node.js",
  "JavaScript",
  "Tailwind CSS",
  "REST APIs",
  "Git",
  "SQL",
  "POSTGRESQL",
  "CHAT GPT ",
  "COPILOT",
  "CLAUDE CODE",
  "ANTIVRAVITY",
  "RENDER",
  "VERCEL",
  "NETLIFY"
  
];

function Reveal({ children, className = "", delay = 0, ...props }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.18, y: reduceMotion ? 0 : 30, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduceMotion ? 0.35 : 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function ProjectPreview({ type }) {
  if (type === "lukeluxe") {
    return (
      <div className="preview-window live-site-window fabric-site-window">
        <div className="live-site-nav">
          <strong>LUKE LUXE <span>FABRICS</span></strong>
          <span>COLLECTION&nbsp;&nbsp; ABOUT&nbsp;&nbsp; CONTACT</span>
        </div>
        <div className="live-site-hero fabric-site-hero">
          <span>THE LATEST COLLECTION</span>
          <strong>Explore the<br />beauty of fabric.</strong>
          <span>Elegance and style, in motion.</span>
          <b>DISCOVER THE COLLECTION&nbsp; ↗</b>
        </div>
      </div>
    );
  }

  if (type === "vitram") {
    return (
      <div className="preview-window live-site-window vitram-site-window">
        <div className="live-site-nav">
          <strong>VITRAM <span>LOANS</span></strong>
          <span>PERSONAL&nbsp;&nbsp; BUSINESS&nbsp;&nbsp; HOME</span>
        </div>
        <div className="live-site-hero vitram-site-hero">
          <span>FINANCE SIMPLIFIED</span>
          <strong>Find the loan<br />that fits your needs.</strong>
          <span>Personal · Business · Home · Property</span>
          <b>EXPLORE LOAN OPTIONS&nbsp; ↗</b>
        </div>
      </div>
    );
  }

  

  return (
    <div className="preview-window relay-window">
      <div className="relay-sidebar">
        <div className="relay-brand">r<span>.</span></div>
        <div className="relay-user">M</div>
        <div className="relay-room active">#</div>
        <div className="relay-room">✉</div>
        <div className="relay-room">＋</div>
      </div>
      <div className="relay-main">
        <div className="relay-heading"><strong># launch-room</strong><span>12 members · 3 online</span></div>
        <div className="chat-message"><i className="chat-avatar avatar-blue">J</i><span><b>Jordan <small>9:38 AM</small></b><em>Morning! The new build is ready for a final look.</em></span></div>
        <div className="chat-message"><i className="chat-avatar avatar-lilac">A</i><span><b>Alex <small>9:40 AM</small></b><em>Just checked it — everything looks good ✨</em></span></div>
        <div className="chat-message own-message"><i className="chat-avatar avatar-navy">M</i><span><b>Mohit <small>9:41 AM</small></b><em>Awesome. Shipping it now 🚀</em></span></div>
        <div className="chat-input">Message # launch-room <span>＋ &nbsp; ↗</span></div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.48, 1], reduceMotion ? [1, 1, 1] : [0.96, 1, 0.985]);
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [18, -14]);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], reduceMotion ? [0, 0, 0] : [1, 0, -0.65]);
  const borderRadius = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduceMotion ? ["13px", "13px", "13px"] : ["22px", "13px", "22px"],
  );

  return (
    <motion.article
      ref={cardRef}
      className={`project-card project-${project.visual}${project.href ? " project-card-linked" : ""}`}
      initial={reduceMotion ? false : { opacity: 0, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduceMotion ? 0 : 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ scale, y, rotate, borderRadius }}
    >
      {project.href && (
        <a
          className="project-card-link"
          href={project.href}
          aria-label={`Visit ${project.name} website`}
        />
      )}
      <div className="project-preview">
        <ProjectPreview type={project.visual} />
        <span className="preview-number">{project.number}</span>
      </div>
      <div className="project-description">
        <div className="project-title-line">
          <div><span className="project-type">{project.type}</span><h3>{project.name}</h3></div>
          <span className="project-open-indicator" aria-hidden="true">
            Visit site <i>↗</i>
          </span>
        </div>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
    </motion.article>
  );
}

function App() {
  const heroRef = useRef(null);
  const contactRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const heroInView = useInView(heroRef, { amount: 0.1 });
  const contactInView = useInView(contactRef, { amount: 0.2 });
  const [activeVerb, setActiveVerb] = useState(0);
  const verbs = ["build", "design", "develop", "create", "make it happen"];
  const { scrollYProgress } = useScroll();
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const skyY = useTransform(scrollYProgress, [0, 0.55], [0, reduceMotion ? 0 : 145]);
  const heroFade = useTransform(scrollYProgress, [0, 0.32], [1, 0]);

  useEffect(() => {
    if (!contactInView) return undefined;
    const timer = window.setInterval(() => {
      setActiveVerb((current) => (current + 1) % verbs.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [contactInView, verbs.length]);

  return (
    <div className="portfolio">
      <motion.div className="page-progress" style={{ scaleX: progressScale }} />

      <header className="floating-nav">
        <a className="nav-identity" href="#home" aria-label="Mohit Pratap Singh, home">
          <span className="nav-avatar">M</span>
          <span>MOHIT</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home" ref={heroRef}>
          <motion.div className="hero-sky" style={{ y: skyY }} aria-hidden="true">
            <div className="sky-glow" />
            <div className="cloud cloud-back" />
            <div className="cloud cloud-left" />
            <div className="cloud cloud-right" />
            <div className="cloud cloud-low" />
            <div className="sky-grain" />
          </motion.div>

          <motion.div className="hero-content" style={{ opacity: heroFade }}>
            <div className="hero-copy">
              <motion.p
                className="hero-greeting"
                initial={reduceMotion ? false : { opacity: 0.2, y: 14, filter: "blur(9px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.65, delay: 0.25 }}
              >
                <span className="wave">✦</span> Hey, I’m <strong>Mohit</strong>
              </motion.p>
              <motion.h1
                initial={reduceMotion ? false : { opacity: 0.2, y: 35, filter: "blur(9px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="hero-title-main">full stack</span>
                <span className="hero-title-script">developer</span>
              </motion.h1>
              <motion.p
                className="hero-subtitle"
                initial={reduceMotion ? false : { opacity: 0.2, y: 14, filter: "blur(9px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: 0.65 }}
              >
                I build thoughtful web experiences, from the first pixel to the
                last API response.
              </motion.p>
              <motion.a
                className="hero-cta"
                href="#work"
                initial={reduceMotion ? false : { opacity: 0.2, y: 12, filter: "blur(9px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.6, delay: 0.85 }}
              >
                Explore my work <span>↘</span>
              </motion.a>
            </div>

            <motion.div
              className="dev-art"
              aria-label="Floating code editor illustration"
              initial={reduceMotion ? false : { opacity: 0, y: 25, rotate: 3 }}
              animate={{
                opacity: 1,
                y: heroInView && !reduceMotion ? [0, -10, 0] : 0,
              }}
              transition={{
                opacity: { duration: 1, delay: 0.45 },
                y: { duration: 6.5, delay: 1.2, repeat: heroInView && !reduceMotion ? Infinity : 0, ease: "easeInOut" },
              }}
            >
              <div className="art-orbit orbit-a" />
              <div className="art-orbit orbit-b" />
              <div className="float-chip chip-react">⚛ <span>React</span></div>
              <div className="float-chip chip-node"><span className="node-mark">N</span> Node.js</div>
              {/* <div className="code-card">
                <div className="code-card-top">
                  <span className="window-dots"><i /><i /><i /></span>
                  <span>portfolio.jsx</span>
                  <span className="code-top-icon">⌘</span>
                </div>
                <div className="code-content">
                  <div className="code-line"><i>1</i><span><b>const</b> <strong>developer</strong> = {"{"}</span></div>
                  <div className="code-line"><i>2</i><span>&nbsp;&nbsp;name: <em>"Mohit"</em>,</span></div>
                  <div className="code-line"><i>3</i><span>&nbsp;&nbsp;stack: [</span></div>
                  <div className="code-line"><i>4</i><span>&nbsp;&nbsp;&nbsp;&nbsp;<em>"MongoDB"</em>, <em>"Express"</em>,</span></div>
                  <div className="code-line"><i>5</i><span>&nbsp;&nbsp;&nbsp;&nbsp;<em>"React"</em>, <em>"Node.js"</em></span></div>
                  <div className="code-line"><i>6</i><span>&nbsp;&nbsp;],</span></div>
                  <div className="code-line"><i>7</i><span>&nbsp;&nbsp;build: <b>async</b> () <span className="code-arrow">=&gt;</span> <em>"ideas"</em></span></div>
                  <div className="code-line"><i>8</i><span>{"}"}</span></div>
                  <div className="code-cursor" />
                </div>
                <div className="code-card-foot"><span><i /> All systems operational</span><span>main&nbsp; ⌄</span></div>
              </div> */}
              <div className="float-chip chip-mongo"><span className="mongo-leaf">◒</span> MongoDB</div>
              <div className="art-sparkle sparkle-one">✳</div>
              <div className="art-sparkle sparkle-two">✦</div>
            </motion.div>
          </motion.div>

          <div className="hero-bottom">
            <span className="hero-location"><i>⌖</i> FULL STACK WEB DEVELOPER <b>·</b> MERN STACK</span>
            <a href="#what-i-do" className="scroll-cue"><span>SCROLL TO EXPLORE</span><i>↓</i></a>
          </div>
        </section>

        <section className="intro-section" id="what-i-do">
          <Reveal className="section-label"><span className="label-spark">✦</span> WHAT I DO</Reveal>
          <div className="intro-main">
            <Reveal>
              <h2>
                I turn messy, real-world problems into products people actually{" "}
                <span className="blue-script">understand</span> — interfaces
                that feel obvious, systems that scale, and details that quietly
                do the work.
              </h2>
            </Reveal>
            <div className="intro-facts">
              <Reveal className="fact-card" delay={0.08}>
                <strong>MERN<span>·</span></strong>
                <h3>One stack, end to end</h3>
                <p>From responsive interfaces to APIs, data models, and deployment.</p>
              </Reveal>
              <Reveal className="fact-card" delay={0.18}>
                <strong>∞</strong>
                <h3>Curious by default</h3>
                <p>Learning, iterating, and finding a better way to solve the problem.</p>
              </Reveal>
            </div>
          </div>
          <div className="section-crosshair"><span>+</span></div>
        </section>

        <section className="work-section" id="work">
          <div className="section-topline">
            <Reveal className="section-label"><span className="label-spark">✦</span> SELECTED WORK</Reveal>
            <Reveal className="work-heading" delay={0.06}>
              <h2>Ideas made <span>interactive.</span></h2>
              <p>Live products and full-stack concepts I’ve designed and built.</p>
            </Reveal>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard project={project} index={index} key={project.number} />
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <Reveal className="section-label"><span className="label-spark">✦</span> ABOUT ME</Reveal>
          <div className="about-layout">
            <Reveal className="portrait-frame">
              <img
                src="/WhatsApp%20Image%202026-12-01%20at%201.13.38%20PM.jpeg"
                alt="Mohit Pratap Singh standing beside a car at night"
              />
              <div className="portrait-frame-foot"><span>MOHIT PRATAP SINGH</span><span>✳</span></div>
            </Reveal>
            <Reveal className="about-copy" delay={0.12}>
              <h2>A little about <span>me.</span></h2>
              <p>
                I’m Mohit Pratap Singh, a full stack web developer who enjoys
                bringing useful ideas to life on the web. I work across the
                MERN stack — shaping clear interfaces, building dependable
                server-side logic, and connecting it all to real data.
              </p>
              <p>
                I care about the whole experience: how it looks, how it works,
                and how it feels to use. I’m always up for a good problem and a
                thoughtful team to solve it with.
              </p>
              <div className="signature">Mohit<span>.</span></div>
            </Reveal>
          </div>
        </section>

        <section className="stack-section" id="stack">
          <div className="stack-intro">
            <Reveal className="section-label"><span className="label-spark">✦</span> MY TOOLKIT</Reveal>
            <Reveal delay={0.08}><h2>The tools behind<br />the <span>craft.</span></h2></Reveal>
          </div>
          <Reveal className="stack-panel" delay={0.12}>
            <p>TECH I LIKE TO BUILD WITH</p>
            <div className="stack-chips">
              {technologies.map((technology, index) => (
                <motion.span
                  key={technology}
                  whileHover={reduceMotion ? undefined : { y: -4, rotate: index % 2 === 0 ? -2 : 2 }}
                  transition={{ type: "spring", stiffness: 360, damping: 16 }}
                >
                  <i>{String(index + 1).padStart(2, "0")}</i>{technology}
                </motion.span>
              ))}
            </div>
            <div className="stack-note"><span>↳</span> Always learning something new.</div>
          </Reveal>
        </section>

        <section className="contact-section" id="contact" ref={contactRef}>
          <div className="contact-orb" aria-hidden="true" />
          <Reveal className="section-label"><span className="label-spark">✦</span> HAVE A PROJECT IN MIND?</Reveal>
          <Reveal className="contact-content" delay={0.1}>
            <h2 aria-label={`Let’s ${verbs[activeVerb]}${activeVerb === verbs.length - 1 ? "." : " something meaningful."}`}>
              Let’s <span className="changing-verb" aria-hidden="true">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={verbs[activeVerb]}
                    initial={reduceMotion ? false : { opacity: 0, y: 12, filter: "blur(5px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -10, filter: "blur(5px)" }}
                    transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {verbs[activeVerb]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <br />
              {activeVerb === verbs.length - 1 ? "" : "something meaningful."}
            </h2>
            <p>Have an idea, an interesting challenge, or just want to say hello?</p>
            <div className="contact-actions">
              <a className="contact-button" href="mailto:mohitpratap5712@gmail.com">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 6h16v12H4z" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
                Get in touch <span>↗</span>
              </a>
              <a
                className="contact-instagram"
                href="https://www.instagram.com/op_mohit_7773/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Mohit's Instagram profile (opens in a new tab)"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle className="instagram-flash" cx="18" cy="6" r="1" />
                </svg>
                Instagram
              </a>
            </div>
          </Reveal>
          <div className="contact-footer">
            <a className="footer-name" href="#home"><span className="nav-avatar">M</span> MOHIT PRATAP SINGH</a>
            <span>DESIGNED WITH CURIOSITY <i>✳</i></span>
            <a href="#home">BACK TO TOP ↑</a>
            <span>© 2026</span>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
