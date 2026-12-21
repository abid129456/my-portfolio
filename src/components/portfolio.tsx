// "use client";

// import { useRef, useState, type FormEvent } from "react";
// import {
//   ArrowDown,
//   ArrowDownRight,
//   ArrowRight,
//   ArrowUpRight,
//   Asterisk,
//   Check,
//   Code2,
//   Github,
//   GraduationCap,
//   Instagram,
//   Linkedin,
//   Menu,
//   MoveUpRight,
//   X,
// } from "lucide-react";
// import { navigation, projects, technologies } from "@/lib/portfolio-data";

// import Image from "../../public/images/profile.webp";

// const socials = [
//   { name: "GitHub", icon: Github, href: "https://github.com/abid129456" },
//   { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/abidhasan11/" },
//   { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/abidabid3075/?hl=en" },
// ];

// function SectionEyebrow({ number, children }: { number: string; children: React.ReactNode }) {
//   return (
//     <p className="section-eyebrow"><span>{number}</span><span className="eyebrow-line" aria-hidden="true" />{children}</p>
//   );
// }

// function Header() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   return (
//     <header className="site-header">
//       <div className="header-inner">
//         <a className="wordmark" href="#home" aria-label="Md Abid Hasan, home">abid<span>.</span></a>
//         <nav id="main-navigation" aria-label="Main navigation" className={menuOpen ? "main-nav is-open" : "main-nav"}>
//           {navigation.map((item, index) => (
//             <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
//               <span className="nav-index">0{index + 1}</span>{item.label}
//             </a>
//           ))}
//         </nav>
//         <a className="header-cta" href="#contact">Letas talk <ArrowUpRight size={15} aria-hidden="true" /></a>
//         <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="main-navigation">
//           {menuOpen ? <X size={22} /> : <Menu size={22} />}
//         </button>
//       </div>
//     </header>
//   );
// }

// function ContactForm() {
//   const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
//   const [statusMessage, setStatusMessage] = useState("");
//   const [fieldErrors, setFieldErrors] = useState<Partial<Record<"name" | "email" | "message", string>>>({});
//   const inFlight = useRef(false);

//   async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();
//     const form = event.currentTarget;
//     if (inFlight.current || !form.reportValidity()) return;

//     inFlight.current = true;
//     setState("sending");
//     setStatusMessage("");
//     setFieldErrors({});
//     const payload = Object.fromEntries(new FormData(form).entries());

//     try {
//       const response = await fetch("/api/contact", {
//         method: "POST",
//         headers: { "Content-Type": "application/json", Accept: "application/json" },
//         body: JSON.stringify(payload),
//       });
//       const result: {
//         ok?: boolean;
//         data?: { saved?: boolean; notificationSent?: boolean };
//         message?: string;
//         error?: { message?: string; fields?: Record<string, string[] | undefined> };
//       } = await response.json();

//       if (!response.ok || !result.ok || !result.data?.saved) {
//         const errors = result.error?.fields ?? {};
//         setFieldErrors({
//           name: errors.name?.[0],
//           email: errors.email?.[0],
//           message: errors.message?.[0],
//         });
//         throw new Error(result.error?.message ?? "Your message could not be sent. Please try again.");
//       }

//       form.reset();
//       setState("success");
//       setStatusMessage(result.data.notificationSent
//         ? "Your message has been saved and sent. Thanks for reaching out."
//         : result.message ?? "Your message was saved. Email notification is temporarily unavailable.");
//     } catch (error) {
//       setState("error");
//       setStatusMessage(error instanceof Error ? error.message : "Something went wrong. Please try again shortly.");
//     } finally {
//       inFlight.current = false;
//     }
//   }
//   return (
//     <form className="contact-form" onSubmit={handleSubmit} noValidate>
//       <div className="form-grid">
//         <label className="field"><span>Your name <i>*</i></span><input name="name" autoComplete="name" placeholder="Jane Smith" required minLength={2} maxLength={80} aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? "contact-name-error" : undefined} onChange={() => setFieldErrors((current) => ({ ...current, name: undefined }))} />{fieldErrors.name && <span className="field-error" id="contact-name-error">{fieldErrors.name}</span>}</label>
//         <label className="field"><span>Email address <i>*</i></span><input name="email" type="email" autoComplete="email" placeholder="jane@example.com" required maxLength={254} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "contact-email-error" : undefined} onChange={() => setFieldErrors((current) => ({ ...current, email: undefined }))} />{fieldErrors.email && <span className="field-error" id="contact-email-error">{fieldErrors.email}</span>}</label>
//       </div>
//       <label className="field"><span>Your message <i>*</i></span><textarea name="message" rows={5} placeholder="Tell me a little about your idea..." required minLength={10} maxLength={3000} aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? "contact-message-error" : undefined} onChange={() => setFieldErrors((current) => ({ ...current, message: undefined }))} />{fieldErrors.message && <span className="field-error" id="contact-message-error">{fieldErrors.message}</span>}</label>
//       <div className="form-footer">
//         <p className="form-note">Fields marked <i>*</i> are required.</p>
//         <button className="button button-primary submit-button" type="submit" disabled={state === "sending"}>
//           {state === "sending" ? <>Sending...</> : state === "success" ? <>Message sent <Check size={17} /></> : <>Send a message <ArrowUpRight size={17} /></>}
//         </button>
//       </div>
//       <p className={state === "error" ? "form-status form-error" : "form-status form-success"} role={state === "error" ? "alert" : "status"} aria-live="polite">{statusMessage}</p>
//     </form>
//   );
// }

// export default function Portfolio() {
//   return (
//     <>
//       <Header />
//       <main>
//         <section className="hero section-wrap" id="home" aria-labelledby="hero-heading">
//           <div className="hero-orb" aria-hidden="true" />
//           <div className="hero-copy">
//             <p className="hero-kicker"><span className="status-dot" /> Full-stack web developer</p>
//             <h1 id="hero-heading">Building digital<br />things with <span>purpose.</span></h1>
//             <p className="hero-description">Hello, I am <strong>Md Abid Hasan</strong>, a full-stack web developer building responsive interfaces, server-side features, and data-backed web experiences.</p>
//             <div className="hero-actions">
//               <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17} aria-hidden="true" /></a>
//               <a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={16} aria-hidden="true" /></a>
//             </div>
//             <div className="hero-socials" aria-label="Social media links">
//               {socials.map(({ name, icon: Icon, href }) => <a className="social-placeholder" key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} profile (opens in a new tab)`}><Icon size={17} aria-hidden="true" /><span>{name}</span></a>)}
//             </div>
//           </div>

//           <div className="hero-visual" aria-label="Portrait image placeholder">
//             <div className="portrait-frame"><div className="portrait-art"><div className="portrait-cross" aria-hidden="true">+</div><div className="portrait-initials">AH<span>.</span></div><div className="portrait-label"><span>PROFILE IMAGE</span><span>TO BE ADDED</span></div><div className="portrait-coordinate">26A 15A 41.58a N<br />89A 14a 48.53a E</div><div className="portrait-index">01 / 05</div></div></div>
//             <div className="visual-caption"><span>Rangpur, Bangladesh</span><span className="caption-mark"><Asterisk size={17} /> Based in</span></div>
//             {/* <div className="hero-side-note">DESIGN Â· DEVELOP Â· REFINE</div> */}
//           </div>
//           <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} aria-hidden="true" /></a>
//           {/* <div className="hero-index" aria-hidden="true">PORTFOLIO 2025a26</div> */}
//         </section>

//         {/* <section className="about-section section-wrap" id="about" aria-labelledby="about-heading">
//           <SectionEyebrow > about me</SectionEyebrow>
//           <div className="about-grid">
//             <h2 id="about-heading">Curious by nature.<br /><span>Developer by craft.</span></h2>
//             <div className="about-copy"><p>I am a full-stack web developer who enjoys making the web feel a little more useful, intuitive, and human. I like the blend of creative problem-solving and careful engineering that goes into building a great digital experience.</p><p>Currently studying at Rangpur Ideal Institute of Technology, Iam growing my skills one thoughtful project at a time a learning, experimenting, and finding new ways to bring ideas to life.</p></div>
//           </div>
//           <div className="about-facts">
//             <div className="fact-item"><span className="fact-label">CURRENTLY</span><span className="fact-value"><span className="fact-dot" /> Learning & building</span></div>
//             <div className="fact-item"><span className="fact-label">EDUCATION</span><span className="fact-value"><GraduationCap size={17} /> Rangpur Ideal Institute of Technology</span></div>
//             <div className="fact-item"><span className="fact-label">OFF THE SCREEN</span><span className="fact-value">Football A Cricket A· Reading</span></div>
//           </div>
//         </section> */}


//         <section
//           className="about-section section-wrap"
//           id="about"
//           aria-labelledby="about-heading"
//         >
//           <span className="about-eyebrow">ABOUT ME</span>

//           <div className="about-grid">
//             <h2 id="about-heading">
//               Curious by nature.
//               <br />
//               <span>Developer by craft.</span>
//             </h2>

//             <div className="about-copy">
//               <p>
//                 I am a full-stack web developer who enjoys making the web feel a
//                 little more useful, intuitive, and human. I like the blend of
//                 creative problem-solving and careful engineering that goes into
//                 building a great digital experience.
//               </p>

//               <p>
//                 Currently studying at Rangpur Ideal Institute of Technology, I am
//                 growing my skills one thoughtful project at a time — learning,
//                 experimenting, and finding new ways to bring ideas to life.
//               </p>
//             </div>
//           </div>

//           <div className="about-facts">
//             <div className="fact-item">
//               <span className="fact-label">CURRENTLY</span>
//               <span className="fact-value">
//                 <span className="fact-dot" />
//                 Learning &amp; building
//               </span>
//             </div>

//             <div className="fact-item">
//               <span className="fact-label">EDUCATION</span>
//               <span className="fact-value">
//                 <GraduationCap size={17} />
//                 Rangpur Ideal Institute of Technology
//               </span>
//             </div>

//             <div className="fact-item">
//               <span className="fact-label">OFF THE SCREEN</span>
//               <span className="fact-value">
//                 Football · Cricket · Reading
//               </span>
//             </div>
//           </div>
//         </section>


//         <section className="skills-section section-wrap" id="skills" aria-labelledby="skills-heading">
//           <div className="section-heading-row"><div><h2 className="section-title" id="skills-heading">My  <span>Skills</span></h2></div></div>
//           <div className="skills-grid" aria-label="Technologies and tools">{technologies.map(({ name, icon: Icon }, index) => <article className="technology-card" key={name}><span className="technology-index">{String(index + 1).padStart(2, "0")}</span><span className="technology-icon"><Icon size={23} strokeWidth={1.65} aria-hidden="true" /></span><h3>{name}</h3><span className="technology-accent" aria-hidden="true" /></article>)}</div>
//           {/* <div className="skills-footnote"><span>15 TECHNOLOGIES Â· ALWAYS IN PROGRESS</span><span>Built with curiosity <Asterisk size={15} /></span></div> */}
//         </section>

//         <section className="projects-section section-wrap" id="projects" aria-labelledby="projects-heading">
//           <div className="section-heading-row"><div><h2 className="section-title" id="projects-heading">My <span>Projects</span></h2></div></div>
//           <div className="projects-grid">{projects.map((project) => <article className="project-card" key={project.number}><div className="project-preview"><div className="preview-corner">PROJECT / {project.number}</div><div className="preview-symbol" aria-hidden="true"><span /><span /><span /></div><div className="preview-label">DETAILS TO BE ADDED</div><span className="preview-index">{project.number}</span></div><div className="project-meta"><span>{project.category}</span><span>PROJECT 0{project.number}</span></div><h3>{project.name}</h3><p>{project.description}</p><ul className="project-stack">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul><div className="project-links"><a className="unavailable-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Demo <MoveUpRight size={15} aria-hidden="true" /><span className="sr-only">opens in a new tab</span></a><a className="unavailable-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={15} aria-hidden="true" />GitHub Repo<span className="sr-only">opens in a new tab</span></a></div></article>)}</div>
//           {/* <div className="projects-note"><span className="note-spark"><Asterisk size={20} /></span><p>Each card is an editable placeholder for one of your Next.js + Prisma projects. Add its real name, architecture, features, and URLs when ready.</p><span className="note-index">NEXT.JS + PRISMA</span></div> */}
//         </section>

//         <section className="journey-section section-wrap" id="journey" aria-labelledby="journey-heading">
//           {/* <SectionEyebrow number="04">The journey so far</SectionEyebrow> */}
//           <div className="journey-grid"><div><h2 className="section-title" id="journey-heading">Learning is<br /><span>part of the work.</span></h2><p className="journey-intro">Every good build starts with curiosity. Hereas where mine is taking me.</p></div><div className="timeline"><article className="timeline-entry"><span className="timeline-marker" /><span className="timeline-kicker">EDUCATION A· ONGOING</span><h3>Rangpur Ideal Institute of Technology</h3><p>Continuing my education while developing a practical foundation in web development and software.</p><span className="timeline-meta">RANGPUR, BANGLADESH</span></article><article className="timeline-entry"><span className="timeline-marker" /><span className="timeline-kicker">DEVELOPMENT A· SELF-DIRECTED</span><h3>Building my full-stack practice</h3><p>Exploring modern frontend and backend technologies through hands-on learning and personal projects.</p><span className="timeline-meta">ALWAYS IN PROGRESS</span></article></div></div>
//         </section>

//         <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-heading">
//           {/* <SectionEyebrow number="05">The next step</SectionEyebrow> */}
//           <div className="contact-heading"><div><h2 id="contact-heading">Got a good<br /><span>feeling about this?</span></h2><p>Have a project idea, a question, or just want to say hello? Drop a note and let&#39;s see where the conversation goes.</p></div><div className="contact-stamp"><span>OPEN TO<br />GOOD IDEAS</span><ArrowDownRight size={24} aria-hidden="true" /></div></div>
//           <div className="contact-layout"><div className="contact-aside"><span className="fact-label">A GOOD PLACE TO START</span><p>Tell me what youare thinking. A little context goes a long way.</p><div className="contact-social-list"><span className="fact-label">FIND ME AROUND THE WEB</span>{socials.map(({ name, icon: Icon, href }) => <a className="contact-social-placeholder" key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} profile (opens in a new tab)`}><Icon size={17} aria-hidden="true" />{name}</a>)}</div></div><ContactForm /></div>
//         </section>

//         <section className="closing-section section-wrap" aria-label="Closing thought"><span className="closing-mark"><Code2 size={24} /></span><p>Thanks for making it this far.<br /><span>Thereas more to come.</span></p><a href="#home" aria-label="Back to top"><ArrowRight size={19} /></a></section>
//       </main>
//       <footer className="site-footer"><div className="footer-main section-wrap"><a className="wordmark" href="#home">abid<span>.</span></a><p>Thoughtful work, built one idea at a time.</p><div className="footer-nav">{navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}</div><div className="footer-socials">{socials.map(({ name, icon: Icon, href }) => <a className="footer-social-placeholder" key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} profile (opens in a new tab)`}><Icon size={17} aria-hidden="true" /></a>)}</div></div><div className="footer-bottom section-wrap"><span>A {new Date().getFullYear()} Md Abid Hasan</span><span>MADE WITH CARE <Asterisk size={13} /></span><a href="#home">BACK TO TOP â†‘</a></div></footer>
//     </>
//   );
// }



"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Download,
  Github,
  GraduationCap,
  Instagram,
  Linkedin,
  Menu,
  MoveUpRight,
  X,
} from "lucide-react";

import { navigation, projects, technologies } from "@/lib/portfolio-data";

const socials = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/abid129456",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/abidhasan11/",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/abidabid3075/?hl=en",
  },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.15, 0.4, 0.7] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header  ">
      <div className="header-inner">
        <a
          className="wordmark"
          href="#home"
          aria-label="Md Abid Hasan, home"
        >
          Abid<span></span>
        </a>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={menuOpen ? "main-nav is-open" : "main-nav"}
        >
          {navigation.map((item, ) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                setActiveHref(item.href);
                setMenuOpen(false);
                document.querySelector(item.href)?.scrollIntoView({
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                  block: "start",
                });
                window.history.replaceState(null, "", item.href);
              }}
            >
              <span className="nav-index"></span>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-cta" href="#contact">
          Let&apos;s talk
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>
      </div>
    </header>
  );
}

function ContactForm() {
  const [state, setState] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const [statusMessage, setStatusMessage] = useState("");

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<"name" | "email" | "message", string>>
  >({});

  const inFlight = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (inFlight.current || !form.reportValidity()) {
      return;
    }

    inFlight.current = true;
    setState("sending");
    setStatusMessage("");
    setFieldErrors({});

    const payload = Object.fromEntries(
      new FormData(form).entries()
    );

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result: {
        ok?: boolean;
        data?: {
          saved?: boolean;
          notificationSent?: boolean;
        };
        message?: string;
        error?: {
          message?: string;
          fields?: Record<string, string[] | undefined>;
        };
      } = await response.json();

      if (!response.ok || !result.ok || !result.data?.saved) {
        const errors = result.error?.fields ?? {};

        setFieldErrors({
          name: errors.name?.[0],
          email: errors.email?.[0],
          message: errors.message?.[0],
        });

        throw new Error(
          result.error?.message ??
            "Your message could not be sent. Please try again."
        );
      }

      form.reset();
      setState("success");

      setStatusMessage(
        result.data.notificationSent
          ? "Your message has been saved and sent. Thanks for reaching out."
          : result.message ??
              "Your message was saved. Email notification is temporarily unavailable."
      );
    } catch (error) {
      setState("error");

      setStatusMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again shortly."
      );
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="form-grid">
        <label className="field">
          <span>
            Your name
          </span>

          <input
            name="name"
            autoComplete="name"
            placeholder="your name"
            required
            minLength={2}
            maxLength={80}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={
              fieldErrors.name ? "contact-name-error" : undefined
            }
            onChange={() =>
              setFieldErrors((current) => ({
                ...current,
                name: undefined,
              }))
            }
          />

          {fieldErrors.name && (
            <span className="field-error" id="contact-name-error">
              {fieldErrors.name}
            </span>
          )}
        </label>

        <label className="field">
          <span>
            Email address
          </span>

          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="your email"
            required
            maxLength={254}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={
              fieldErrors.email ? "contact-email-error" : undefined
            }
            onChange={() =>
              setFieldErrors((current) => ({
                ...current,
                email: undefined,
              }))
            }
          />

          {fieldErrors.email && (
            <span className="field-error" id="contact-email-error">
              {fieldErrors.email}
            </span>
          )}
        </label>
      </div>

      <label className="field">
        <span>
          Your message
        </span>

        <textarea
          name="message"
          rows={5}
          placeholder="Tell me a little about your idea..."
          required
          minLength={10}
          maxLength={3000}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? "contact-message-error" : undefined
          }
          onChange={() =>
            setFieldErrors((current) => ({
              ...current,
              message: undefined,
            }))
          }
        />

        {fieldErrors.message && (
          <span className="field-error" id="contact-message-error">
            {fieldErrors.message}
          </span>
        )}
      </label>

      <div className="form-footer">
        {/* <p className="form-note">
          All fields are required.
        </p> */}

        <button
          className="button button-primary submit-button"
          type="submit"
          disabled={state === "sending"}
        >
          {state === "sending" ? (
            <>Sending...</>
          ) : state === "success" ? (
            <>
              Message sent <Check size={17} />
            </>
          ) : (
            <>
              Send a message <ArrowUpRight size={17} />
            </>
          )}
        </button>
      </div>

      <p
        className={
          state === "error"
            ? "form-status form-error"
            : "form-status form-success"
        }
        role={state === "error" ? "alert" : "status"}
        aria-live="polite"
      >
        {statusMessage}
      </p>
    </form>
  );
}

export default function Portfolio() {
  return (
    <>
      <Header />

      <main>
        {/* HERO SECTION */}
        <section
          className="hero section-wrap"
          id="home"
          aria-labelledby="hero-heading"
        >
          <div className="hero-orb" aria-hidden="true" />

          <div className="hero-copy">
            <p className="hero-kicker">
              <span className="status-dot" />
              Full-stack web developer
            </p>

            <h1 id="hero-heading">
              Building digital
              <br />
              things with <span>purpose.</span>
            </h1>

            <p className="hero-description">
              Hello, I am <strong>Md Abid Hasan</strong>, a full-stack
              web developer building responsive interfaces,
              server-side features, and data-backed web experiences.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>

              <a className="button button-quiet" href="#contact">
                Get in touch
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="button button-quiet" href="/files/resume.pdf" download>
                Download Resume
                <Download size={16} aria-hidden="true" />
              </a>
            </div>

            <div
              className="hero-socials"
              aria-label="Social media links"
            >
              {socials.map(({ name, icon: Icon, href }) => (
                <a
                  className="social-placeholder"
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} profile (opens in a new tab)`}
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* PROFILE IMAGE */}
          <div className="hero-visual" aria-label="Profile portrait">
            <div className="portrait-frame">
              <div className="portrait-art">
                <Image
                  src="/images/profile.webp"
                  alt="Md Abid Hasan - Full-stack Web Developer"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="profile-image"
                />

                {/* <div className="portrait-coordinate">
                  26° 15&apos; 41.58&quot; N
                  <br />
                  89° 14&apos; 48.53&quot; E
                </div> */}

                {/* <div className="portrait-index">01 / 05</div> */}
              </div>
            </div>

            <div className="visual-caption">
              <span className="font-bold">Rangpur, Bangladesh</span>

              {/* <span className="caption-mark">
                <Asterisk size={17} />
                Based in
              </span> */}
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </section>

        {/* ABOUT SECTION */}
        <section
          className="about-section section-wrap"
          id="about"
          aria-labelledby="about-heading"
        >
          <span className="about-eyebrow">ABOUT ME</span>

          <div className="about-grid">
            <h2 id="about-heading">
              Curious by nature.
              <br />
              <span>Developer by craft.</span>
            </h2>

            <div className="about-copy">
              <p>
                I am a full-stack web developer who enjoys making the
                web feel a little more useful, intuitive, and human.
                I like the blend of creative problem-solving and
                careful engineering that goes into building a great
                digital experience.
              </p>

              <p>
                Currently studying at Rangpur Ideal Institute of
                Technology, I am growing my skills one thoughtful
                project at a time — learning, experimenting, and
                finding new ways to bring ideas to life.
              </p>
            </div>
          </div>

          <div className="about-facts">
            <div className="fact-item">
              <span className="fact-label">CURRENTLY</span>

              <span className="fact-value">
                <span className="fact-dot" />
                Learning &amp; building
              </span>
            </div>

            <div className="fact-item">
              <span className="fact-label">EDUCATION</span>

              <span className="fact-value">
                <GraduationCap size={17} />
                Rangpur Ideal Institute of Technology
              </span>
            </div>

            <div className="fact-item">
              <span className="fact-label">OFF THE SCREEN</span>

              <span className="fact-value">
                Football · Cricket · Reading
              </span>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section
          className="skills-section section-wrap"
          id="skills"
          aria-labelledby="skills-heading"
        >
          <div className="section-heading-row">
            <div>
              <h2 className="section-title" id="skills-heading">
                My <span>Skills</span>
              </h2>
            </div>
          </div>

          <div
            className="skills-grid"
            aria-label="Technologies and tools"
          >
            {technologies.map(({ name, icon: Icon }, index) => (
              <article className="technology-card" key={name}>
                <span className="technology-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="technology-icon">
                  <Icon
                    size={23}
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                </span>

                <h3>{name}</h3>

                <span
                  className="technology-accent"
                  aria-hidden="true"
                />
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section
          className="projects-section section-wrap"
          id="projects"
          aria-labelledby="projects-heading"
        >
          <div className="section-heading-row">
            <div>
              <h2 className="section-title" id="projects-heading">
                My <span>Projects</span>
              </h2>
            </div>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className="project-card"
                key={project.number}
              >
                <div className="project-preview">
                  <Image
                    src={`/images/${project.image}`}
                    alt={`${project.name} project screenshot`}
                    fill
                    sizes="(max-width: 680px) 100vw, (max-width: 960px) 50vw, 33vw"
                    className="project-preview-image"
                    onError={(event) => { event.currentTarget.style.visibility = "hidden"; }}
                  />
                  <div className="project-preview-overlay" aria-hidden="true" />
                  {/* <div className="preview-corner">
                    PROJECT / {project.number}
                  </div> */}

                  <div className="preview-label">
                    DETAILS TO BE ADDED
                  </div>

                  {/* <span className="preview-index">
                    {project.number}
                  </span> */}
                </div>

                {/* <div className="project-meta">
                  <span>{project.category}</span>
                  <span>PROJECT 0{project.number}</span>
                </div> */}

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <ul className="project-stack">
                  {project.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="project-links">
                  <a
                    className="unavailable-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                    <MoveUpRight
                      size={15}
                      aria-hidden="true"
                    />
                    <span className="sr-only">
                      opens in a new tab
                    </span>
                  </a>

                  <a
                    className="unavailable-link"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={15} aria-hidden="true" />
                    GitHub Repo
                    <span className="sr-only">
                      opens in a new tab
                    </span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* JOURNEY SECTION */}
        <section
          className="journey-section section-wrap"
          id="journey"
          aria-labelledby="journey-heading"
        >
          <div className="journey-grid">
            <div>
              <h2
                className="section-title"
                id="journey-heading"
              >
                Learning is
                <br />
                <span>part of the work.</span>
              </h2>

              <p className="journey-intro">
                Every good build starts with curiosity. Here&apos;s
                where mine is taking me.
              </p>
            </div>

            <div className="timeline">
              <article className="timeline-entry">
                <span className="timeline-marker" />

                <span className="timeline-kicker">
                  EDUCATION · ONGOING
                </span>

                <h3>Rangpur Ideal Institute of Technology</h3>

                <p>
                  Continuing my education while developing a
                  practical foundation in web development and
                  software.
                </p>

                <span className="timeline-meta">
                  RANGPUR, BANGLADESH
                </span>
              </article>

              <article className="timeline-entry">
                <span className="timeline-marker" />

                <span className="timeline-kicker">
                  DEVELOPMENT · SELF-DIRECTED
                </span>

                <h3>Building my full-stack practice</h3>

                <p>
                  Exploring modern frontend and backend technologies
                  through hands-on learning and personal projects.
                </p>

                <span className="timeline-meta">
                  ALWAYS IN PROGRESS
                </span>
              </article>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          className="contact-section section-wrap"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <div className="contact-heading">
            <div>
              <h2 id="contact-heading">
                Got a good
                <br />
                <span>feeling about this?</span>
              </h2>

              <p>
                Have a project idea, a question, or just want to say
                hello? Drop a note and let&apos;s see where the
                conversation goes.
              </p>
            </div>

            <div className="contact-stamp">
              <span>
                OPEN TO
                <br />
                GOOD IDEAS
              </span>

              <ArrowDownRight size={24} aria-hidden="true" />
            </div>
          </div>

          <div className="contact-layout">
            <div className="contact-aside">
              <span className="fact-label">
                A GOOD PLACE TO START
              </span>

              <p>
                Tell me what you&apos;re thinking. A little context
                goes a long way.
              </p>

              <div className="contact-social-list">
                <span className="fact-label">
                  FIND ME AROUND THE WEB
                </span>

                {socials.map(({ name, icon: Icon, href }) => (
                  <a
                    className="contact-social-placeholder"
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} profile (opens in a new tab)`}
                  >
                    <Icon size={17} aria-hidden="true" />
                    {name}
                  </a>
                ))}
              </div>
            </div>

            <ContactForm />
          </div>
        </section>

        {/* CLOSING SECTION */}
        <section
          className="closing-section section-wrap"
          aria-label="Closing thought"
        >
          <span className="closing-mark">
            <Code2 size={24} />
          </span>

          <p>
            Thanks for making it this far.
            <br />
            <span>There&apos;s more to come.</span>
          </p>

          <a href="#home" aria-label="Back to top">
            <ArrowRight size={19} />
          </a>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer font-bold text-2xl">
        <div className="footer-main section-wrap">
          <a className="wordmark" href="#home">
            Abid<span></span>
          </a>

          <p>Thoughtful work, built one idea at a time.</p>

          <div className="footer-nav">
            {navigation.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="footer-socials">
            {socials.map(({ name, icon: Icon, href }) => (
              <a
                className="footer-social-placeholder"
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} profile (opens in a new tab)`}
              >
                <Icon size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom section-wrap font-bold text-2xl">
          <span>
            © {new Date().getFullYear()} Md Abid Hasan
          </span>

          <span>
            {/* MADE WITH CARE */}
            ahabid515@gmail.com
          </span>

          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}
