import { useState, useEffect, useRef } from "react";

const colors = {
  bg: "#05050a",
  surface: "#0d0d16",
  card: "#0f0f1a",
  border: "#1a1a2e",
  accent: "#00f5c4",
  accent2: "#ff6b35",
  accent3: "#a855f7",
  text: "#f0f0fa",
  muted: "#5a5a7a",
};

const skills = [
  { name: "Java", level: 90, color: "#ff6b35" },
  { name: "OOP & JDBC", level: 88, color: "#00f5c4" },
  { name: "PL/SQL", level: 85, color: "#a855f7" },
  { name: "Oracle SQL", level: 85, color: "#ff6b35" },
  { name: "Spring Boot", level: 75, color: "#00f5c4" },
  { name: "JavaScript", level: 72, color: "#a855f7" },
  { name: "HTML5/CSS3", level: 80, color: "#ff6b35" },
  { name: "Python", level: 70, color: "#00f5c4" },
  { name: "Git", level: 78, color: "#a855f7" },
  { name: "Power BI", level: 65, color: "#ff6b35" },
];

const experiences = [
  {
    company: "Internshala",
    role: "Python Development Intern",
    period: "Aug 2025 – Oct 2025",
    location: "Remote",
    color: "#a855f7",
    points: [
      "Developed Python automation scripts for backend & data-processing tasks",
      "Optimized workflows reducing manual effort and improving system efficiency",
    ],
  },
  {
    company: "Octanet Services Pvt. Ltd.",
    role: "Java Development Intern",
    period: "May 2024 – Jul 2024",
    location: "Bhubaneswar, India",
    color: "#00f5c4",
    points: [
      "Built Java applications using OOP principles with reusable class design",
      "Performed unit testing, debugging, and sprint-based collaborative development",
      "Optimized logic for performance and long-term maintainability",
    ],
  },
  {
    company: "Oasis InfoByte",
    role: "Web Development Intern",
    period: "May 2024 – Jul 2024",
    location: "New Delhi, India",
    color: "#ff6b35",
    points: [
      "Developed responsive pages with HTML5, CSS3, and JavaScript",
      "Improved usability, loading speed, and cross-browser compatibility",
    ],
  },
];

const projects = [
  {
    num: "01",
    title: "Enterprise Employee Management & Payroll System",
    tags: ["Core Java", "JDBC", "Oracle SQL", "PL/SQL"],
    period: "Oct 2025",
    desc: "Enterprise-level payroll application following full SDLC. Implemented PL/SQL stored procedures, functions, triggers, and sequences for payroll processing, tax calculation, and salary generation. Integrated with Java via JDBC Callable Statement.",
    accent: "#00f5c4",
    icon: "💼",
  },
  {
    num: "02",
    title: "Automated Issue Tracking & Reporting System",
    tags: ["Java", "SQL", "PL/SQL"],
    period: "Nov 2025",
    desc: "Automated issue logging, tracking and resolution system with PL/SQL escalation procedures. Generated daily/weekly status reports for defects, fixes, and quality risks.",
    accent: "#ff6b35",
    icon: "🐛",
  },
  {
    num: "03",
    title: "Banking Transaction & Account Management System",
    tags: ["Java", "Oracle SQL", "PL/SQL"],
    period: "Dec 2025",
    desc: "PL/SQL-driven banking system with account creation, deposits, withdrawals, and balance validation. Includes exception handling, database triggers for audit logging, and MIS report generation.",
    accent: "#a855f7",
    icon: "🏦",
  },
];

const achievements = [
  { icon: "🏅", title: "HackerRank Gold Badge", desc: "Solved 250+ problems in Java, SQL & programming" },
  { icon: "🚀", title: "Coding Ninjas Advanced Backend", desc: "Completed Advanced Backend & Data Structures program" },
  { icon: "🎓", title: "Microsoft Learn Certification", desc: "Active student ambassador with certifications" },
];

// ── Animated counter ──────────────────────────────────────────────────────────
function Counter({ end, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = end / 60;
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);
  return <span ref={ref}>{count}{suffix}</span>;
}

// ── Reveal wrapper ────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "translateY(0)" : "translateY(40px)",
      transition: `opacity 0.7s ${delay}s ease, transform 0.7s ${delay}s ease`,
      ...style,
    }}>{children}</div>
  );
}

// ── Skill bar ─────────────────────────────────────────────────────────────────
function SkillBar({ name, level, color, delay }) {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setTimeout(() => setW(level), delay * 1000);
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [level, delay]);
  return (
    <div ref={ref} style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 13, color: colors.text, fontFamily: "'DM Mono', monospace", letterSpacing: "0.03em" }}>{name}</span>
        <span style={{ fontSize: 12, color: color, fontFamily: "'DM Mono', monospace" }}>{level}%</span>
      </div>
      <div style={{ height: 3, background: colors.border, borderRadius: 2, overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${w}%`, background: `linear-gradient(90deg, ${color}, ${color}88)`,
          borderRadius: 2, transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)",
          boxShadow: `0 0 12px ${color}66`,
        }} />
      </div>
    </div>
  );
}

// ── Floating particles ────────────────────────────────────────────────────────
function Particles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    dur: Math.random() * 10 + 8,
    delay: Math.random() * 5,
    color: [colors.accent, colors.accent2, colors.accent3][i % 3],
  }));
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: "absolute",
          left: `${p.x}%`, top: `${p.y}%`,
          width: p.size, height: p.size,
          borderRadius: "50%",
          background: p.color,
          opacity: 0.4,
          boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          animation: `float ${p.dur}s ${p.delay}s ease-in-out infinite alternate`,
        }} />
      ))}
      <style>{`@keyframes float { from { transform: translateY(0px) translateX(0px); } to { transform: translateY(-30px) translateX(15px); } }`}</style>
    </div>
  );
}

// ── Main Portfolio ────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoverCard, setHoverCard] = useState(null);

  useEffect(() => {
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const navItems = ["Home", "About", "Experience", "Projects", "Achievements", "Contact"];

  const gFontLink = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;1,400&display=swap";

  return (
    <>
      <style>{`
        @import url('${gFontLink}');
        * { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior: smooth; }
        body { background:${colors.bg}; }
        ::-webkit-scrollbar { width:3px; }
        ::-webkit-scrollbar-track { background:${colors.bg}; }
        ::-webkit-scrollbar-thumb { background:${colors.accent}33; border-radius:2px; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.85)} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        @keyframes slideIn { from{transform:translateX(-100%)} to{transform:translateX(0)} }
        @keyframes glow { 0%,100%{box-shadow:0 0 20px ${colors.accent}33} 50%{box-shadow:0 0 40px ${colors.accent}66} }
      `}</style>

      {/* Spotlight */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0,245,196,0.04), transparent 60%)`,
        transition: "background 0.1s",
      }} />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "20px 60px",
        background: "rgba(5,5,10,0.85)",
        backdropFilter: "blur(24px)",
        borderBottom: `1px solid ${colors.border}`,
      }}>
        <div style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 28, letterSpacing: "0.1em",
          background: `linear-gradient(135deg, ${colors.accent}, ${colors.accent3})`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>JN</div>
        <div style={{ display: "flex", gap: 40 }}>
          {navItems.map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{
              color: colors.muted, textDecoration: "none",
              fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase",
              fontFamily: "'DM Mono', monospace",
              transition: "color 0.2s",
              paddingBottom: 2,
              borderBottom: activeSection === item.toLowerCase() ? `1px solid ${colors.accent}` : "1px solid transparent",
            }}
              onMouseEnter={e => e.target.style.color = colors.accent}
              onMouseLeave={e => e.target.style.color = colors.muted}
            >{item}</a>
          ))}
        </div>
        <div style={{
          width: 8, height: 8, borderRadius: "50%",
          background: colors.accent,
          animation: "pulse 2s infinite",
          boxShadow: `0 0 10px ${colors.accent}`,
        }} />
      </nav>

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section id="home" style={{
        minHeight: "100vh",
        display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "120px 60px 60px",
        position: "relative", overflow: "hidden",
      }}>
        <Particles />

        {/* Grid bg */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: `linear-gradient(${colors.border} 1px, transparent 1px), linear-gradient(90deg, ${colors.border} 1px, transparent 1px)`,
          backgroundSize: "80px 80px", opacity: 0.3,
        }} />

        {/* Big bg text */}
        <div style={{
          position: "absolute", right: -20, top: "50%", transform: "translateY(-50%)",
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(120px, 18vw, 220px)",
          color: "transparent",
          WebkitTextStroke: `1px ${colors.border}`,
          userSelect: "none", pointerEvents: "none",
          letterSpacing: "-0.02em", lineHeight: 0.9,
          opacity: 0.6,
        }}>JAVA<br/>DEV</div>

        <div style={{ position: "relative", zIndex: 1, maxWidth: 700 }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            background: `${colors.accent}10`,
            border: `1px solid ${colors.accent}30`,
            color: colors.accent,
            padding: "8px 20px", borderRadius: 100,
            fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase",
            fontFamily: "'DM Mono', monospace",
            marginBottom: 32,
            animation: "fadeUp 0.6s ease both",
          }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: colors.accent, animation: "pulse 2s infinite", flexShrink: 0 }} />
            Open to Opportunities · Hyderabad, India
          </div>

          <h1 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(56px, 9vw, 110px)",
            letterSpacing: "0.02em", lineHeight: 0.88,
            marginBottom: 6,
          }}>
            <span style={{ color: colors.text }}>JAGABANDHU</span><br />
            <span style={{
              background: `linear-gradient(135deg, ${colors.accent} 0%, ${colors.accent3} 100%)`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>NAYAK</span>
          </h1>

          <p style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: "clamp(16px, 2.5vw, 24px)",
            color: colors.muted,
            marginBottom: 32, marginTop: 16,
          }}>Java Developer · Backend Engineer · Problem Solver</p>

          <p style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 13, color: colors.muted, lineHeight: 1.9,
            maxWidth: 480, marginBottom: 48,
          }}>
            B.Tech CSE graduate passionate about building robust backend systems.
            Specializing in Java, Spring Boot, Oracle SQL & enterprise application development.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 80 }}>
            <a href="#contact" style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              background: colors.accent, color: "#000",
              padding: "14px 32px", textDecoration: "none",
              fontFamily: "'DM Mono', monospace", fontWeight: 500,
              fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translate(-3px,-3px)"; e.currentTarget.style.boxShadow = `6px 6px 0 ${colors.accent}44`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
              Hire Me
            </a>
            <a href="#projects" style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              border: `1px solid ${colors.border}`, color: colors.text,
              padding: "14px 32px", textDecoration: "none",
              fontFamily: "'DM Mono', monospace",
              fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase",
              transition: "border-color 0.2s, color 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = colors.accent; e.currentTarget.style.color = colors.accent; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = colors.border; e.currentTarget.style.color = colors.text; }}
            >
              View Projects →
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 60 }}>
            {[
              { num: 250, suffix: "+", label: "Problems Solved" },
              { num: 3, suffix: "", label: "Internships" },
              { num: 3, suffix: "", label: "Projects Built" },
            ].map(s => (
              <div key={s.label}>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: 48,
                  color: colors.accent, lineHeight: 1,
                  textShadow: `0 0 30px ${colors.accent}66`,
                }}>
                  <Counter end={s.num} suffix={s.suffix} />
                </div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: colors.muted, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: colors.muted, letterSpacing: "0.15em", textTransform: "uppercase" }}>Scroll</span>
          <div style={{ width: 1, height: 50, background: `linear-gradient(${colors.accent}, transparent)`, animation: "shimmer 1.5s infinite" }} />
        </div>
      </section>

      {/* ── ABOUT / SKILLS ─────────────────────────────────────────────── */}
      <section id="about" style={{ padding: "100px 60px", background: colors.surface, borderTop: `1px solid ${colors.border}` }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 64 }}>
            <div style={{ width: 48, height: 1, background: colors.accent }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.accent, letterSpacing: "0.18em", textTransform: "uppercase" }}>01 — About Me</span>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          <Reveal delay={0.1}>
            <h2 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(36px, 5vw, 60px)",
              letterSpacing: "0.02em", lineHeight: 1,
              marginBottom: 32,
            }}>
              <span style={{ color: colors.text }}>Crafting Code</span><br />
              <span style={{
                background: `linear-gradient(135deg, ${colors.accent2}, ${colors.accent3})`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>With Purpose</span>
            </h2>

            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: colors.muted, lineHeight: 1.9 }}>
              <p>I'm a <span style={{ color: colors.text }}>final year CSE graduate</span> from GIET University with hands-on experience in Java development, backend engineering, and enterprise database design.</p>
              <p style={{ marginTop: 16 }}>My internships at <span style={{ color: colors.accent }}>Octanet Services</span> and <span style={{ color: colors.accent2 }}>Oasis InfoByte</span> sharpened my OOP skills, front-end sensibility, and understanding of real-world software delivery cycles.</p>
              <p style={{ marginTop: 16 }}>I've built systems that handle <span style={{ color: colors.accent3 }}>payroll processing, banking transactions, and issue tracking</span> — all engineered with clean architecture and data integrity in mind.</p>
              <p style={{ marginTop: 16 }}>📍 Hyderabad, Telangana · 📞 +91-7205514818</p>
            </div>

            <div style={{ display: "flex", gap: 12, marginTop: 32 }}>
              {[
                { label: "LinkedIn", color: colors.accent, href: "https://linkedin.com" },
                { label: "GitHub", color: colors.accent2, href: "https://github.com" },
                { label: "Email", color: colors.accent3, href: "mailto:njaga6161@gmail.com" },
              ].map(link => (
                <a key={link.label} href={link.href} style={{
                  padding: "8px 20px",
                  border: `1px solid ${link.color}44`,
                  color: link.color,
                  textDecoration: "none",
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase",
                  transition: "background 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = `${link.color}15`}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >{link.label}</a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.muted, letterSpacing: "0.12em", textTransform: "uppercase" }}>Technical Skills</span>
              <div style={{ flex: 1, height: 1, background: colors.border }} />
            </div>
            {skills.map((s, i) => <SkillBar key={s.name} {...s} delay={i * 0.08} />)}
          </Reveal>
        </div>
      </section>

      {/* ── EXPERIENCE ─────────────────────────────────────────────────── */}
      <section id="experience" style={{ padding: "100px 60px", borderTop: `1px solid ${colors.border}` }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 64 }}>
            <div style={{ width: 48, height: 1, background: colors.accent2 }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.accent2, letterSpacing: "0.18em", textTransform: "uppercase" }}>02 — Experience</span>
          </div>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 5vw, 60px)", letterSpacing: "0.02em", color: colors.text, marginBottom: 60 }}>Work History</h2>
        </Reveal>

        {experiences.map((exp, i) => (
          <Reveal key={exp.company} delay={i * 0.1}>
            <div style={{
              display: "grid", gridTemplateColumns: "240px 1fr",
              gap: 48, padding: "48px 0",
              borderTop: `1px solid ${colors.border}`,
              position: "relative",
            }}>
              {/* Left accent line */}
              <div style={{
                position: "absolute", left: 0, top: 48, bottom: 0,
                width: 1,
                background: `linear-gradient(${exp.color}, transparent)`,
                opacity: 0,
              }} />

              <div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.muted, letterSpacing: "0.08em", marginBottom: 10 }}>{exp.period}</div>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: 22,
                  color: exp.color, letterSpacing: "0.05em", marginBottom: 4,
                  textShadow: `0 0 20px ${exp.color}44`,
                }}>{exp.company}</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: colors.muted, textTransform: "uppercase", letterSpacing: "0.1em" }}>{exp.location}</div>
              </div>

              <div>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(18px, 2vw, 26px)",
                  color: colors.text, marginBottom: 20,
                }}>{exp.role}</div>
                <ul style={{ listStyle: "none" }}>
                  {exp.points.map((pt, j) => (
                    <li key={j} style={{
                      fontFamily: "'DM Mono', monospace", fontSize: 13,
                      color: colors.muted, lineHeight: 1.7,
                      padding: "6px 0 6px 20px", position: "relative",
                    }}>
                      <span style={{ position: "absolute", left: 0, color: exp.color }}>▸</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
        <div style={{ borderTop: `1px solid ${colors.border}` }} />
      </section>

      {/* ── PROJECTS ───────────────────────────────────────────────────── */}
      <section id="projects" style={{ padding: "100px 60px", background: colors.surface, borderTop: `1px solid ${colors.border}` }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 64 }}>
            <div style={{ width: 48, height: 1, background: colors.accent3 }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.accent3, letterSpacing: "0.18em", textTransform: "uppercase" }}>03 — Projects</span>
          </div>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 5vw, 60px)", letterSpacing: "0.02em", color: colors.text, marginBottom: 60 }}>What I've Built</h2>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 2 }}>
          {projects.map((proj, i) => (
            <Reveal key={proj.num} delay={i * 0.1}>
              <div
                onMouseEnter={() => setHoverCard(proj.num)}
                onMouseLeave={() => setHoverCard(null)}
                style={{
                  background: hoverCard === proj.num ? `${proj.accent}08` : colors.card,
                  border: `1px solid ${hoverCard === proj.num ? proj.accent + "44" : colors.border}`,
                  padding: 40,
                  cursor: "default",
                  transition: "all 0.3s ease",
                  transform: hoverCard === proj.num ? "translateY(-6px)" : "none",
                  position: "relative", overflow: "hidden",
                }}
              >
                {/* Top bar */}
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 2,
                  background: proj.accent,
                  transform: hoverCard === proj.num ? "scaleX(1)" : "scaleX(0)",
                  transformOrigin: "left",
                  transition: "transform 0.3s ease",
                }} />

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif", fontSize: 60,
                    color: hoverCard === proj.num ? `${proj.accent}30` : colors.border,
                    lineHeight: 1, transition: "color 0.3s",
                  }}>{proj.num}</div>
                  <div style={{ fontSize: 28 }}>{proj.icon}</div>
                </div>

                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 18, color: colors.text,
                  marginBottom: 16, lineHeight: 1.4,
                }}>{proj.title}</h3>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                  {proj.tags.map(tag => (
                    <span key={tag} style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase",
                      padding: "4px 10px",
                      border: `1px solid ${proj.accent}33`,
                      color: proj.accent,
                    }}>{tag}</span>
                  ))}
                </div>

                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: colors.muted, lineHeight: 1.8 }}>{proj.desc}</p>

                <div style={{ marginTop: 24, fontFamily: "'DM Mono', monospace", fontSize: 10, color: colors.muted, letterSpacing: "0.06em" }}>{proj.period}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── ACHIEVEMENTS ───────────────────────────────────────────────── */}
      <section id="achievements" style={{ padding: "100px 60px", borderTop: `1px solid ${colors.border}` }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 64 }}>
            <div style={{ width: 48, height: 1, background: colors.accent }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.accent, letterSpacing: "0.18em", textTransform: "uppercase" }}>04 — Achievements</span>
          </div>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 5vw, 60px)", letterSpacing: "0.02em", color: colors.text, marginBottom: 60 }}>Milestones</h2>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2, marginBottom: 2 }}>
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.1}>
              <div style={{
                background: colors.card, border: `1px solid ${colors.border}`,
                padding: 40,
                transition: "border-color 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = colors.accent + "44"}
                onMouseLeave={e => e.currentTarget.style.borderColor = colors.border}
              >
                <div style={{ fontSize: 36, marginBottom: 20 }}>{a.icon}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: colors.text, marginBottom: 10 }}>{a.title}</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: colors.muted, lineHeight: 1.7 }}>{a.desc}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Leadership */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, marginTop: 2 }}>
          {[
            { title: "Community Lead — NSS Club", period: "Jan 2022 – Feb 2024", desc: "Organized technical workshops, social initiatives, and awareness programs for 500+ participants.", color: colors.accent2 },
            { title: "Community Lead — Developer Student Club", period: "Mar 2022 – Mar 2024", desc: "Organized coding events, knowledge-sharing sessions, and collaborative technical activities.", color: colors.accent3 },
          ].map((l, i) => (
            <Reveal key={l.title} delay={i * 0.1}>
              <div style={{
                background: colors.card,
                border: `1px solid ${l.color}22`,
                padding: 40,
                transition: "border-color 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = l.color + "55"}
                onMouseLeave={e => e.currentTarget.style.borderColor = l.color + "22"}
              >
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: l.color, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>{l.period}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: colors.text, marginBottom: 12 }}>{l.title}</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: colors.muted, lineHeight: 1.7 }}>{l.desc}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Education */}
        <Reveal delay={0.2}>
          <div style={{ marginTop: 80 }}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.muted, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 32 }}>Education</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2 }}>
              {[
                { year: "2021–2025", degree: "B.Tech — CSE", school: "GIET University, Gunupur" },
                { year: "2019–2021", degree: "Higher Secondary", school: "SN Higher Secondary School, Bhadrak" },
                { year: "2019", degree: "Secondary", school: "MM Jew Nodal High School, Chandabali" },
              ].map(e => (
                <div key={e.degree} style={{ background: colors.card, border: `1px solid ${colors.border}`, padding: 32 }}>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: colors.accent, letterSpacing: "0.1em", marginBottom: 12 }}>{e.year}</div>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: colors.text, letterSpacing: "0.05em", marginBottom: 8 }}>{e.degree}</div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.muted }}>{e.school}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── CONTACT ────────────────────────────────────────────────────── */}
      <section id="contact" style={{
        padding: "100px 60px",
        background: colors.surface,
        borderTop: `1px solid ${colors.border}`,
        textAlign: "center",
        position: "relative", overflow: "hidden",
      }}>
        {/* Big glow */}
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%,-50%)",
          width: 600, height: 600,
          background: `radial-gradient(circle, ${colors.accent}08, transparent 70%)`,
          pointerEvents: "none",
        }} />

        <Reveal>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginBottom: 40 }}>
            <div style={{ width: 48, height: 1, background: colors.accent }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.accent, letterSpacing: "0.18em", textTransform: "uppercase" }}>05 — Contact</span>
            <div style={{ width: 48, height: 1, background: colors.accent }} />
          </div>

          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(40px, 7vw, 90px)",
            letterSpacing: "0.01em", lineHeight: 1,
            marginBottom: 16,
          }}>
            <span style={{ color: colors.text }}>Let's Build</span><br />
            <span style={{
              background: `linear-gradient(135deg, ${colors.accent}, ${colors.accent3})`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>Something Great</span>
          </h2>

          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, color: colors.muted, marginBottom: 48, lineHeight: 1.7 }}>
            I'm actively looking for opportunities in Java / Backend development.<br />
            Feel free to reach out — let's connect!
          </p>

          <a href="mailto:njaga6161@gmail.com" style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(20px, 3.5vw, 44px)",
            letterSpacing: "0.05em",
            color: colors.text, textDecoration: "none",
            display: "inline-block", marginBottom: 48,
            borderBottom: `2px solid ${colors.accent}44`,
            paddingBottom: 8,
            transition: "color 0.2s, border-color 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.color = colors.accent; e.currentTarget.style.borderColor = colors.accent; }}
            onMouseLeave={e => { e.currentTarget.style.color = colors.text; e.currentTarget.style.borderColor = `${colors.accent}44`; }}
          >njaga6161@gmail.com</a>

          <div style={{ display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap" }}>
            {[
              { label: "Phone", value: "+91-7205514818", href: "tel:+917205514818", color: colors.accent },
              { label: "LinkedIn", value: "Connect", href: "https://linkedin.com", color: colors.accent2 },
              { label: "GitHub", value: "Follow", href: "https://github.com", color: colors.accent3 },
            ].map(c => (
              <a key={c.label} href={c.href} style={{
                display: "flex", alignItems: "center", gap: 10,
                color: colors.muted, textDecoration: "none",
                fontFamily: "'DM Mono', monospace", fontSize: 12,
                letterSpacing: "0.06em",
                padding: "10px 24px",
                border: `1px solid ${colors.border}`,
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = c.color + "55"; e.currentTarget.style.color = c.color; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = colors.border; e.currentTarget.style.color = colors.muted; }}
              >
                <span style={{ color: "inherit", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em" }}>{c.label}</span>
                <span style={{ color: "inherit" }}>· {c.value}</span>
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "28px 60px",
        borderTop: `1px solid ${colors.border}`,
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.muted }}>© 2025 Jagabandhu Nayak</span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.muted }}>Built with</span>
          <span style={{ color: colors.accent2 }}>♥</span>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: colors.muted }}>in Hyderabad</span>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {[colors.accent, colors.accent2, colors.accent3].map((c, i) => (
            <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: c, opacity: 0.7 }} />
          ))}
        </div>
      </footer>
    </>
  );
}
