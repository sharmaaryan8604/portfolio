import { useState, useEffect, useRef } from "react";

const NAV_ITEMS = ["About", "Projects", "Stack", "Achievements", "Contact"];

const PROJECTS = [
  {
    id: 1,
    title: "Ping Message",
    tag: "Real-time Chat",
    url: "https://ping-message.onrender.com",
    gradient: "from-violet-500 to-indigo-600",
    accent: "#6366F1",
    accentLight: "#e0e7ff",
    description:
      "Full-stack real-time chat with Socket.IO, Clerk auth, online presence tracking, and image/video sharing via ImageKit.",
    stack: ["React", "Node.js", "Socket.IO", "MongoDB", "Clerk", "Zustand", "Tailwind"],
    highlights: ["Real-time messaging", "Online presence", "Media sharing", "Custom themes"],
  },
  {
    id: 2,
    title: "StudyAI Hub",
    tag: "AI-Powered Learning",
    url: "https://study-ai-hub-psi.vercel.app/",
    gradient: "from-emerald-500 to-teal-600",
    accent: "#10b981",
    accentLight: "#d1fae5",
    description:
      "AI study platform with PDF ingestion, Gemini-powered summaries, auto-generated quizzes, and full notes CRUD.",
    stack: ["React", "Node.js", "MongoDB", "Gemini AI", "JWT", "Tailwind"],
    highlights: ["PDF extraction", "AI summaries", "Auto quizzes", "JWT auth"],
  },
  {
    id: 3,
    title: "IPL Win Probability Engine",
    tag: "Explainable ML",
    url: "https://cricket-ai-analytics.streamlit.app/",
    gradient: "from-amber-500 to-orange-600",
    accent: "#f59e0b",
    accentLight: "#fef3c7",
    description:
      "Ball-by-ball win probability with SHAP explainability, momentum shift analysis, and interactive Plotly dashboards.",
    stack: ["Python", "XGBoost", "SHAP", "Streamlit", "Plotly", "Scikit-learn"],
    highlights: ["Ball-by-ball AI", "SHAP explain", "Match replay", "Interactive charts"],
  },
  {
    id: 4,
    title: "Volleyball Attack Predictor",
    tag: "Sports AI",
    url: "https://github.com/sharmaaryan8604/volleyball_AI",
    gradient: "from-rose-500 to-pink-600",
    accent: "#f43f5e",
    accentLight: "#ffe4e6",
    description:
      "Hybrid ML system for 25-class landing zone prediction using XGBoost + LightGBM ensemble with Markov chain sequencing.",
    stack: ["Python", "XGBoost", "LightGBM", "FastAPI", "React"],
    highlights: ["25-class zones", "Ensemble model", "Monte Carlo", "FastAPI"],
  },
  {
    id: 5,
    title: "Quick Commerce Predictor",
    tag: "ML Pipeline",
    url: "https://github.com/sharmaaryan8604/quick_commerce_delivery_time_prediction",
    gradient: "from-sky-500 to-blue-600",
    accent: "#3b82f6",
    accentLight: "#dbeafe",
    description:
      "Cross-city delivery time estimation with advanced feature engineering and ensemble regression models.",
    stack: ["Python", "Scikit-learn", "FastAPI", "React"],
    highlights: ["Multi-city", "Feature eng.", "Ensemble ML", "Analytics dash"],
  },
];

const STACK_GROUPS = [
  {
    label: "Languages",
    color: "#6366F1",
    bg: "#eef2ff",
    items: ["C++", "Python", "JavaScript", "SQL"],
  },
  {
    label: "Frontend",
    color: "#0ea5e9",
    bg: "#e0f2fe",
    items: ["React", "Tailwind CSS", "Vite", "HTML5"],
  },
  {
    label: "Backend",
    color: "#10b981",
    bg: "#d1fae5",
    items: ["Node.js", "Express.js", "FastAPI", "Socket.IO"],
  },
  {
    label: "Databases",
    color: "#f59e0b",
    bg: "#fef3c7",
    items: ["MongoDB", "MySQL"],
  },
  {
    label: "ML & AI",
    color: "#f43f5e",
    bg: "#ffe4e6",
    items: ["Scikit-learn", "XGBoost", "LightGBM", "SHAP", "NumPy", "Pandas", "Plotly", "Streamlit"],
  },
  {
    label: "Tools",
    color: "#8b5cf6",
    bg: "#ede9fe",
    items: ["Git", "GitHub", "Vercel", "Render", "Postman"],
  },
];

const ACHIEVEMENTS = [
  { icon: "🏐", title: "Delhi State Athlete", desc: "Former Delhi State Volleyball Player — strategic thinking, team coordination" },
  { icon: "💡", title: "600+ DSA Problems", desc: "Strong problem-solving foundation on LeetCode" },
  { icon: "📜", title: "NPTEL Certified", desc: "Object-Oriented Programming Through Java" },
  { icon: "🔐", title: "NPTEL Certified", desc: "Ethical Hacking" },
  { icon: "🚀", title: "Deployed Applications", desc: "Multiple AI & full-stack apps live in production" },
];

function useInView(ref) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return inView;
}

function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <FadeIn delay={index * 80}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: "#fff",
          borderRadius: 20,
          border: `1.5px solid ${hovered ? project.accent : "#e8e8f0"}`,
          padding: "28px 28px 24px",
          cursor: "pointer",
          transition: "border-color 0.25s, box-shadow 0.25s, transform 0.25s",
          boxShadow: hovered ? `0 8px 32px ${project.accent}22` : "0 2px 12px #0000000a",
          transform: hovered ? "translateY(-4px)" : "none",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
          <div>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: project.accent, background: project.accentLight, padding: "3px 10px", borderRadius: 20 }}>
              {project.tag}
            </span>
            <h3 style={{ margin: "10px 0 0", fontSize: 18, fontWeight: 700, color: "#0f0f1a", letterSpacing: "-0.02em" }}>
              {project.title}
            </h3>
          </div>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            style={{
              flexShrink: 0,
              width: 36,
              height: 36,
              borderRadius: 10,
              background: hovered ? project.accent : "#f3f4f6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: hovered ? "#fff" : "#6b7280",
              textDecoration: "none",
              transition: "background 0.2s, color 0.2s",
              fontSize: 16,
            }}
          >
            ↗
          </a>
        </div>

        <p style={{ margin: 0, fontSize: 13.5, color: "#4b5563", lineHeight: 1.65, flex: 1 }}>
          {project.description}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {project.highlights.map(h => (
            <span key={h} style={{ fontSize: 11, color: "#374151", background: "#f3f4f6", padding: "3px 9px", borderRadius: 6, fontWeight: 500 }}>
              {h}
            </span>
          ))}
        </div>

        <div style={{ borderTop: "1px solid #f0f0f5", paddingTop: 14, display: "flex", flexWrap: "wrap", gap: 6 }}>
          {project.stack.map(s => (
            <span key={s} style={{ fontSize: 11, color: project.accent, fontFamily: "'JetBrains Mono', 'Fira Code', monospace", fontWeight: 500 }}>
              {s}
            </span>
          )).reduce((prev, curr, i) => i === 0 ? [curr] : [...prev,
            <span key={`dot-${i}`} style={{ color: "#d1d5db", fontSize: 11 }}>·</span>,
            curr
          ], [])}
        </div>
      </div>
    </FadeIn>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [typedText, setTypedText] = useState("");
  const phrases = ["Full-Stack Developer.", "ML Engineer.", "Delhi State Athlete.", "Problem Solver."];
  const phraseRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const tick = () => {
      const phrase = phrases[phraseRef.current];
      if (!deletingRef.current) {
        charRef.current++;
        setTypedText(phrase.slice(0, charRef.current));
        if (charRef.current === phrase.length) {
          deletingRef.current = true;
          timeoutRef.current = setTimeout(tick, 1800);
          return;
        }
      } else {
        charRef.current--;
        setTypedText(phrase.slice(0, charRef.current));
        if (charRef.current === 0) {
          deletingRef.current = false;
          phraseRef.current = (phraseRef.current + 1) % phrases.length;
        }
      }
      timeoutRef.current = setTimeout(tick, deletingRef.current ? 45 : 85);
    };
    timeoutRef.current = setTimeout(tick, 400);
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#fafafa", color: "#0f0f1a", minHeight: "100vh" }}>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(255,255,255,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid #e8e8f0" : "none",
        transition: "all 0.3s ease",
        padding: "0 clamp(20px, 5vw, 80px)",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.04em", color: "#0f0f1a" }}>
            Aryan<span style={{ color: "#6366F1" }}> </span>Sharma
          </div>
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {NAV_ITEMS.map(item => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                style={{
                  background: active === item ? "#6366F1" : "transparent",
                  color: active === item ? "#fff" : "#4b5563",
                  border: "none",
                  padding: "7px 16px",
                  borderRadius: 10,
                  fontSize: 13.5,
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="About" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "100px clamp(20px, 5vw, 80px) 80px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#eef2ff", color: "#6366F1", padding: "6px 14px", borderRadius: 20, fontSize: 12.5, fontWeight: 600, marginBottom: 28, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#6366F1", animation: "pulse 2s infinite" }}></span>
                Open to opportunities
              </div>

              <h1 style={{ fontSize: "clamp(40px, 5vw, 62px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.04em", margin: "0 0 16px", color: "#0f0f1a" }}>
                Aryan Sharma
              </h1>

              <div style={{ fontSize: "clamp(18px, 2.5vw, 26px)", fontWeight: 600, letterSpacing: "-0.02em", marginBottom: 24, height: 36, color: "#6366F1" }}>
                {typedText}<span style={{ borderRight: "2px solid #6366F1", marginLeft: 2, animation: "blink 1s infinite" }}></span>
              </div>

              <p style={{ fontSize: 16, color: "#4b5563", lineHeight: 1.75, margin: "0 0 32px", maxWidth: 500 }}>
                B.Tech ECE (AI &amp; ML) at NSUT Delhi. I build at the intersection of intelligent systems and great user experiences — from real-time chat at scale to ball-by-ball cricket AI. Former Delhi State Volleyball player who brings strategic thinking to every engineering problem.
              </p>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="https://www.linkedin.com/in/aryan-sharma-08062004-sde/" target="_blank" rel="noopener noreferrer"
                  style={{ background: "#6366F1", color: "#fff", padding: "12px 24px", borderRadius: 12, fontSize: 14, fontWeight: 600, textDecoration: "none", transition: "opacity 0.2s" }}>
                  LinkedIn ↗
                </a>
                <a href="https://github.com/sharmaaryan8604" target="_blank" rel="noopener noreferrer"
                  style={{ background: "#0f0f1a", color: "#fff", padding: "12px 24px", borderRadius: 12, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
                  GitHub ↗
                </a>
                <a href="https://leetcode.com/u/Aryans8604/" target="_blank" rel="noopener noreferrer"
                  style={{ background: "#fef3c7", color: "#92400e", padding: "12px 24px", borderRadius: 12, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
                  LeetCode ↗
                </a>
              </div>
            </div>

            {/* Right: Stats card */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { num: "600+", label: "DSA Problems", color: "#6366F1", bg: "#eef2ff" },
                { num: "5+", label: "Live Projects", color: "#10b981", bg: "#d1fae5" },
                { num: "3+", label: "ML Models Deployed", color: "#f59e0b", bg: "#fef3c7" },
                { num: "NSUT", label: "ECE · AI & ML", color: "#f43f5e", bg: "#ffe4e6" },
              ].map((s, i) => (
                <FadeIn key={s.label} delay={i * 100}>
                  <div style={{ background: "#fff", borderRadius: 18, border: "1.5px solid #e8e8f0", padding: "24px 20px", textAlign: "center" }}>
                    <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-0.04em", color: s.color }}>{s.num}</div>
                    <div style={{ fontSize: 12.5, color: "#6b7280", marginTop: 4, fontWeight: 500 }}>{s.label}</div>
                  </div>
                </FadeIn>
              ))}

              <FadeIn delay={400} className="">
                <div style={{ background: "#0f0f1a", borderRadius: 18, padding: "22px 20px", gridColumn: "1 / -1" }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, color: "#9ca3af", lineHeight: 1.8 }}>
                    <span style={{ color: "#6366F1" }}>const</span> aryan = &#123;<br />
                    &nbsp;&nbsp;<span style={{ color: "#10b981" }}>college</span>: <span style={{ color: "#f59e0b" }}>"NSUT Delhi"</span>,<br />
                    &nbsp;&nbsp;<span style={{ color: "#10b981" }}>stack</span>: <span style={{ color: "#f59e0b" }}>"Full-Stack + ML"</span>,<br />
                    &nbsp;&nbsp;<span style={{ color: "#10b981" }}>athlete</span>: <span style={{ color: "#f59e0b" }}>"Delhi State Volleyball"</span><br />
                    &#125;
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="Projects" style={{ padding: "100px clamp(20px, 5vw, 80px)", background: "#f5f5fa" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ marginBottom: 56 }}>
              <p style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6366F1", marginBottom: 12 }}>SELECTED WORK</p>
              <h2 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 900, letterSpacing: "-0.04em", margin: 0, color: "#0f0f1a" }}>Projects that ship.</h2>
              <p style={{ fontSize: 16, color: "#6b7280", marginTop: 12, maxWidth: 480 }}>AI-powered apps and scalable platforms — all live in production.</p>
            </div>
          </FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
            {PROJECTS.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section id="Stack" style={{ padding: "100px clamp(20px, 5vw, 80px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ marginBottom: 56 }}>
              <p style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6366F1", marginBottom: 12 }}>TOOLKIT</p>
              <h2 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 900, letterSpacing: "-0.04em", margin: 0, color: "#0f0f1a" }}>Tech stack.</h2>
            </div>
          </FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {STACK_GROUPS.map((group, gi) => (
              <FadeIn key={group.label} delay={gi * 60}>
                <div style={{ background: "#fff", borderRadius: 18, border: "1.5px solid #e8e8f0", padding: "24px 24px 20px", height: "100%" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: group.color }} />
                    <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: group.color }}>{group.label}</span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {group.items.map(item => (
                      <span key={item} style={{
                        fontSize: 13, fontWeight: 500, color: group.color,
                        background: group.bg, padding: "5px 12px",
                        borderRadius: 8, letterSpacing: "-0.01em"
                      }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="Achievements" style={{ padding: "100px clamp(20px, 5vw, 80px)", background: "#f5f5fa" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ marginBottom: 56 }}>
              <p style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6366F1", marginBottom: 12 }}>MILESTONES</p>
              <h2 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 900, letterSpacing: "-0.04em", margin: 0, color: "#0f0f1a" }}>Achievements.</h2>
            </div>
          </FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
            {ACHIEVEMENTS.map((a, i) => (
              <FadeIn key={a.title + i} delay={i * 70}>
                <div style={{ background: "#fff", borderRadius: 18, border: "1.5px solid #e8e8f0", padding: "26px 24px", display: "flex", gap: 18, alignItems: "flex-start" }}>
                  <div style={{ fontSize: 28, lineHeight: 1, flexShrink: 0 }}>{a.icon}</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#0f0f1a", marginBottom: 6, letterSpacing: "-0.02em" }}>{a.title}</div>
                    <div style={{ fontSize: 13.5, color: "#6b7280", lineHeight: 1.6 }}>{a.desc}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="Contact" style={{ padding: "100px clamp(20px, 5vw, 80px) 120px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeIn>
            <div style={{
              background: "linear-gradient(135deg, #0f0f1a 0%, #1e1b4b 100%)",
              borderRadius: 28, padding: "72px clamp(32px, 6vw, 80px)",
              textAlign: "center", position: "relative", overflow: "hidden"
            }}>
              <div style={{ position: "absolute", top: -60, right: -60, width: 220, height: 220, borderRadius: "50%", background: "#6366F1", opacity: 0.12 }} />
              <div style={{ position: "absolute", bottom: -80, left: -40, width: 280, height: 280, borderRadius: "50%", background: "#818cf8", opacity: 0.08 }} />

              <p style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#818cf8", marginBottom: 16 }}>LET'S BUILD</p>
              <h2 style={{ fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.04em", margin: "0 0 20px", lineHeight: 1.1 }}>
                Open to collaboration<br />and new roles.
              </h2>
              <p style={{ fontSize: 16, color: "#a5b4fc", marginBottom: 44, maxWidth: 480, margin: "0 auto 44px", lineHeight: 1.7 }}>
                "The best predictions come from understanding the game — whether it's cricket, volleyball, or software."
              </p>

              <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
                <a href="https://www.linkedin.com/in/aryan-sharma-08062004-sde/" target="_blank" rel="noopener noreferrer"
                  style={{ background: "#6366F1", color: "#fff", padding: "14px 28px", borderRadius: 14, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>
                  Connect on LinkedIn ↗
                </a>
                <a href="https://github.com/sharmaaryan8604" target="_blank" rel="noopener noreferrer"
                  style={{ background: "rgba(255,255,255,0.1)", color: "#fff", padding: "14px 28px", borderRadius: 14, fontSize: 14, fontWeight: 700, textDecoration: "none", border: "1px solid rgba(255,255,255,0.15)" }}>
                  Explore GitHub ↗
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "24px 20px 40px", borderTop: "1px solid #e8e8f0" }}>
        <p style={{ fontSize: 13, color: "#9ca3af", margin: 0 }}>
          Designed &amp; built by Aryan Sharma · NSUT Delhi · 2024
        </p>
      </footer>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        * { box-sizing: border-box; }
        @media (max-width: 768px) {
          nav div:last-child { display: none; }
          section > div > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
