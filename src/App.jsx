import { useState, useEffect, useRef } from "react";

/* ── Google Fonts injected once ── */
const FONT_LINK = document.createElement("link");
FONT_LINK.rel = "stylesheet";
FONT_LINK.href =
  "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Syne:wght@400;600;700;800&display=swap";
document.head.appendChild(FONT_LINK);

/* ── Global styles ── */
const GLOBAL_CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #080c10; color: #c9d1d9; font-family: 'Syne', sans-serif; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #080c10; }
  ::-webkit-scrollbar-thumb { background: #1db954; border-radius: 2px; }

  @keyframes fadeUp   { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
  @keyframes blink    { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
  @keyframes scan     { 0%{top:0} 100%{top:100%} }
  @keyframes glow     { 0%,100%{box-shadow:0 0 8px #1db95440} 50%{box-shadow:0 0 22px #1db95480} }
  @keyframes slideIn  { from{transform:translateX(-100%);opacity:0} to{transform:translateX(0);opacity:1} }
  @keyframes pulse    { 0%,100%{opacity:.6} 50%{opacity:1} }
  @keyframes matrixFall { 0%{transform:translateY(-100%);opacity:0} 10%{opacity:.7} 90%{opacity:.7} 100%{transform:translateY(100vh);opacity:0} }

  .section-appear { opacity:0; transform:translateY(32px); transition: opacity .6s ease, transform .6s ease; }
  .section-appear.visible { opacity:1; transform:translateY(0); }
`;
const styleEl = document.createElement("style");
styleEl.textContent = GLOBAL_CSS;
document.head.appendChild(styleEl);

/* ── Data ── */
const DATA = {
  name: "Deepankar Mali",
  title: "Python Full Stack Developer",
  email: "deepankarmali2001@gmail.com",
  phone: "+91-9668142204",
  linkedin: "https://linkedin.com",
  github: "https://github.com",
  summary:
    "Software Engineer with a strong foundation in Python, Django, MySQL, and React.js. Experienced in building full-stack web applications with secure authentication, database design, and responsive user interfaces.",
  skills: {
    Languages: ["Python", "JavaScript", "SQL", "HTML5", "CSS3"],
    "Frameworks & Libraries": ["Django", "Django REST Framework", "React JS", "Pandas", "NumPy", "Bootstrap", "Node JS"],
    Databases: ["MySQL", "SQLite"],
    "Tools & Tech": ["Git/GitHub", "VS Code", "Jupyter Notebook", "MySQL Workbench"],
    Competencies: ["Full Stack Dev", "MVT Architecture", "REST APIs", "RBAC", "Agile/Scrum"],
  },
  experience: [
    {
      role: "Python Full Stack Development Trainee",
      company: "PySpiders Software Testing & Development Institute",
      period: "Jul 2024 – Mar 2025",
      location: "Bhubaneswar, India",
      points: [
        "Completed intensive 9-month full-stack training in Python & Django",
        "Architected 3 production-ready web apps with secure auth & RESTful APIs",
        "Designed & normalized relational database schemas in MySQL",
        "Built responsive UIs using HTML5, CSS3, JavaScript & Bootstrap",
      ],
    },
  ],
  projects: [
    {
      name: "MockLabs",
      subtitle: "Educational Assessment Platform",
      tech: ["Python", "Django", "MySQL", "JavaScript", "Bootstrap"],
      year: "2025",
      color: "#1db954",
      points: [
        "Scalable Django MVT architecture",
        "Role-Based Access Control (RBAC) & secure auth",
        "RESTful APIs & optimized MySQL queries",
        "Analytics dashboard for performance tracking",
      ],
    },
    {
      name: "Bike Rental Marketplace",
      subtitle: "E-Commerce Booking Platform",
      tech: ["Python", "Django", "MySQL", "JavaScript", "Bootstrap"],
      year: "2024",
      color: "#58a6ff",
      points: [
        "End-to-end e-commerce with booking system",
        "Email verification & secure password hashing",
        "Dynamic pricing logic & relational DB schema",
        "Payment workflow & order management",
      ],
    },
    {
      name: "Interactive Portfolio",
      subtitle: "Personal Showcase Website",
      tech: ["HTML5", "CSS3", "JavaScript"],
      year: "2024",
      color: "#f7931a",
      points: [
        "Modern UI/UX with smooth scroll navigation",
        "Animated transitions via vanilla JS",
        "Zero external library dependencies",
      ],
    },
  ],
  certs: [
    {
      org: "Deloitte Australia",
      title: "Data Analytics Job Simulation",
      desc: "Forensic technology, data classification with Excel, Tableau dashboards",
    },
    {
      org: "IBM",
      title: "Agile Explorer",
      desc: "Agile methodologies, Scrum, sprint planning & collaborative dev practices",
    },
  ],
};

/* ── Typing effect hook ── */
function useTyping(texts, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const t = texts[idx];
    const delay = deleting ? 40 : charIdx === t.length ? pause : speed;
    const timer = setTimeout(() => {
      if (!deleting && charIdx < t.length) {
        setDisplay(t.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      } else if (!deleting && charIdx === t.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setDisplay(t.slice(0, charIdx - 1));
        setCharIdx(c => c - 1);
      } else {
        setDeleting(false);
        setIdx(i => (i + 1) % texts.length);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, idx, texts, speed, pause]);
  return display;
}

/* ── useInView hook ── */
function useInView(ref, threshold = 0.15) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return visible;
}

/* ── Matrix rain background ── */
function MatrixRain() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const cols = Math.floor(canvas.width / 20);
    const drops = Array(cols).fill(1);
    const chars = "01アイウエオカキクケコサシスセソPYTHONDJANGO";
    const draw = () => {
      ctx.fillStyle = "rgba(8,12,16,0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#1db95420";
      ctx.font = "14px JetBrains Mono";
      drops.forEach((y, i) => {
        const c = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(c, i * 20, y * 20);
        if (y * 20 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    };
    const id = setInterval(draw, 60);
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener("resize", resize);
    return () => { clearInterval(id); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position:"fixed", inset:0, opacity:.18, pointerEvents:"none", zIndex:0 }} />;
}

/* ── Navbar ── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = ["About","Skills","Experience","Projects","Certifications","Contact"];
  const s = {
    nav: { position:"fixed", top:0, left:0, right:0, zIndex:100, padding:"0 2rem",
      background: scrolled ? "rgba(8,12,16,.95)" : "transparent",
      borderBottom: scrolled ? "1px solid #1db95430" : "1px solid transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      transition:"all .3s", display:"flex", alignItems:"center", justifyContent:"space-between", height:64 },
    logo: { fontFamily:"JetBrains Mono", fontWeight:700, fontSize:18, color:"#1db954",
      textDecoration:"none", letterSpacing:2 },
    links: { display:"flex", gap:"2rem", listStyle:"none" },
    link: { color:"#8b949e", textDecoration:"none", fontSize:14, fontWeight:600,
      letterSpacing:".05em", transition:"color .2s", cursor:"pointer" },
  };
  return (
    <nav style={s.nav}>
      <a style={s.logo}>DM.py</a>
      <ul style={s.links}>
        {links.map(l => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} style={s.link}
              onMouseEnter={e => e.target.style.color="#1db954"}
              onMouseLeave={e => e.target.style.color="#8b949e"}>{l}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ── Hero ── */
function Hero() {
  const typed = useTyping([
    "Python Developer",
    "Django Engineer",
    "Full Stack Builder",
    "REST API Architect",
    "Database Designer",
  ]);
  const s = {
    section: { minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      padding:"0 2rem", position:"relative", zIndex:1 },
    inner: { maxWidth:860, width:"100%", animation:"fadeUp .8s ease both" },
    greeting: { fontFamily:"JetBrains Mono", color:"#1db954", fontSize:14, letterSpacing:".2em",
      marginBottom:16, display:"flex", alignItems:"center", gap:8 },
    dot: { width:8, height:8, borderRadius:"50%", background:"#1db954",
      animation:"pulse 1.5s ease infinite" },
    name: { fontFamily:"Syne", fontWeight:800, fontSize:"clamp(48px,8vw,90px)",
      lineHeight:1, color:"#f0f6fc", marginBottom:12, letterSpacing:"-2px" },
    accent: { color:"#1db954" },
    typed: { fontFamily:"JetBrains Mono", fontSize:"clamp(20px,3vw,32px)", color:"#58a6ff",
      minHeight:44, display:"flex", alignItems:"center", gap:6, marginBottom:28 },
    cursor: { display:"inline-block", width:3, height:"1.1em", background:"#58a6ff",
      animation:"blink 1s step-end infinite" },
    bio: { maxWidth:560, fontSize:17, lineHeight:1.8, color:"#8b949e", marginBottom:40 },
    ctas: { display:"flex", gap:16, flexWrap:"wrap" },
    ctaPrimary: { padding:"12px 32px", background:"#1db954", color:"#080c10",
      borderRadius:4, fontWeight:700, fontSize:15, textDecoration:"none", border:"none",
      cursor:"pointer", fontFamily:"Syne", letterSpacing:".05em", transition:"all .2s",
      animation:"glow 2s ease infinite" },
    ctaSecondary: { padding:"12px 32px", background:"transparent", color:"#1db954",
      borderRadius:4, fontWeight:700, fontSize:15, textDecoration:"none",
      border:"1px solid #1db954", cursor:"pointer", fontFamily:"Syne",
      letterSpacing:".05em", transition:"all .2s" },
    badge: { display:"inline-flex", alignItems:"center", gap:6, padding:"6px 14px",
      background:"#0d1117", border:"1px solid #30363d", borderRadius:20,
      fontFamily:"JetBrains Mono", fontSize:12, color:"#8b949e", marginTop:40 },
    scroll: { position:"absolute", bottom:40, left:"50%", transform:"translateX(-50%)",
      display:"flex", flexDirection:"column", alignItems:"center", gap:6,
      color:"#30363d", fontSize:11, fontFamily:"JetBrains Mono", letterSpacing:".1em",
      animation:"float 2.4s ease infinite" },
  };
  return (
    <section id="about" style={s.section}>
      <div style={s.inner}>
        <div style={s.greeting}><span style={s.dot}/># Hello, World!</div>
        <h1 style={s.name}>
          <span style={s.accent}>{"<"}</span>Deepankar<br/>Mali<span style={s.accent}>{"/>"}</span>
        </h1>
        <div style={s.typed}>
          <span style={{color:"#1db954", fontFamily:"JetBrains Mono"}}>def&nbsp;</span>
          {typed}<span style={s.cursor}/>
        </div>
        <p style={s.bio}>{DATA.summary}</p>
        <div style={s.ctas}>
          <a href={`mailto:${DATA.email}`} style={s.ctaPrimary}
            onMouseEnter={e=>{e.target.style.background="#17a347"}}
            onMouseLeave={e=>{e.target.style.background="#1db954"}}>
            Hire Me
          </a>
          <a href="#projects" style={s.ctaSecondary}
            onMouseEnter={e=>{e.target.style.background="#1db95415"}}
            onMouseLeave={e=>{e.target.style.background="transparent"}}>
            View Projects
          </a>
          <a href="/DeepankarCV.pdf" download style={{...s.ctaSecondary, color:"#58a6ff", borderColor:"#58a6ff"}}
            onMouseEnter={e=>{e.target.style.background="#58a6ff15"}}
            onMouseLeave={e=>{e.target.style.background="transparent"}}>
            ↓ Resume
          </a>
        </div>
        <div style={s.badge}>
          <span style={{color:"#1db954"}}>●</span> Open to opportunities · Bhubaneswar, India
        </div>
      </div>
      <div style={s.scroll}><span style={{fontSize:20}}>↓</span> scroll</div>
    </section>
  );
}

/* ── Section wrapper ── */
function Section({ id, label, children }) {
  const ref = useRef(null);
  const visible = useInView(ref);
  return (
    <section id={id} ref={ref} className={`section-appear ${visible ? "visible" : ""}`}
      style={{ padding:"100px 2rem", maxWidth:1100, margin:"0 auto", position:"relative", zIndex:1 }}>
      <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:56 }}>
        <span style={{ fontFamily:"JetBrains Mono", color:"#1db954", fontSize:13 }}>##</span>
        <h2 style={{ fontFamily:"Syne", fontWeight:800, fontSize:"clamp(26px,4vw,40px)",
          color:"#f0f6fc", letterSpacing:"-1px" }}>{label}</h2>
        <div style={{ flex:1, height:1, background:"linear-gradient(90deg,#1db95440,transparent)", marginLeft:8 }}/>
      </div>
      {children}
    </section>
  );
}

/* ── Skills ── */
function Skills() {
  const colors = { Languages:"#1db954", "Frameworks & Libraries":"#58a6ff",
    Databases:"#f7931a", "Tools & Tech":"#bc8cff", Competencies:"#ff7b72" };
  return (
    <Section id="skills" label="Skills">
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:20 }}>
        {Object.entries(DATA.skills).map(([cat, items]) => (
          <div key={cat} style={{ background:"#0d1117", border:"1px solid #21262d",
            borderRadius:12, padding:24, position:"relative", overflow:"hidden",
            transition:"border-color .2s, transform .2s" }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=colors[cat]; e.currentTarget.style.transform="translateY(-3px)"}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor="#21262d"; e.currentTarget.style.transform="translateY(0)"}}>
            <div style={{ position:"absolute", top:0, left:0, right:0, height:3,
              background:`linear-gradient(90deg,${colors[cat]},transparent)` }}/>
            <h3 style={{ fontFamily:"JetBrains Mono", fontSize:12, color:colors[cat],
              letterSpacing:".1em", marginBottom:16, textTransform:"uppercase" }}>{cat}</h3>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {items.map(sk => (
                <span key={sk} style={{ padding:"5px 12px", background:"#161b22",
                  border:`1px solid ${colors[cat]}40`, borderRadius:4,
                  fontFamily:"JetBrains Mono", fontSize:12, color:"#c9d1d9" }}>{sk}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── Experience ── */
function Experience() {
  return (
    <Section id="experience" label="Experience">
      {DATA.experience.map((ex, i) => (
        <div key={i} style={{ display:"grid", gridTemplateColumns:"1fr 3fr", gap:32,
          background:"#0d1117", border:"1px solid #21262d", borderRadius:16,
          padding:36, position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", left:0, top:0, bottom:0, width:3,
            background:"linear-gradient(180deg,#1db954,#1db95400)" }}/>
          <div>
            <div style={{ fontFamily:"JetBrains Mono", fontSize:12, color:"#1db954",
              marginBottom:6 }}>{ex.period}</div>
            <div style={{ fontSize:13, color:"#8b949e" }}>{ex.location}</div>
          </div>
          <div>
            <h3 style={{ fontFamily:"Syne", fontWeight:700, fontSize:22, color:"#f0f6fc",
              marginBottom:6 }}>{ex.role}</h3>
            <div style={{ fontFamily:"JetBrains Mono", fontSize:13, color:"#58a6ff",
              marginBottom:20 }}>{ex.company}</div>
            <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:10 }}>
              {ex.points.map((p, j) => (
                <li key={j} style={{ display:"flex", gap:10, fontSize:15, color:"#8b949e", lineHeight:1.6 }}>
                  <span style={{ color:"#1db954", fontFamily:"JetBrains Mono", marginTop:2, flexShrink:0 }}>▸</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </Section>
  );
}

/* ── Projects ── */
function Projects() {
  const [active, setActive] = useState(null);
  return (
    <Section id="projects" label="Projects">
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))", gap:20 }}>
        {DATA.projects.map((p, i) => (
          <div key={i} style={{ background:"#0d1117", border:`1px solid ${active===i?p.color:"#21262d"}`,
            borderRadius:16, padding:28, cursor:"pointer", transition:"all .25s",
            transform: active===i ? "translateY(-4px)" : "translateY(0)",
            boxShadow: active===i ? `0 8px 32px ${p.color}25` : "none", position:"relative", overflow:"hidden" }}
            onMouseEnter={()=>setActive(i)} onMouseLeave={()=>setActive(null)}>
            <div style={{ position:"absolute", top:0, left:0, right:0, height:3,
              background:`linear-gradient(90deg,${p.color},transparent)` }}/>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
              <div style={{ fontFamily:"JetBrains Mono", fontSize:11, color:p.color,
                letterSpacing:".12em", background:`${p.color}15`, padding:"3px 10px", borderRadius:4 }}>
                {p.year}
              </div>
              <span style={{ color:"#30363d", fontSize:20 }}>⌘</span>
            </div>
            <h3 style={{ fontFamily:"Syne", fontWeight:800, fontSize:22, color:"#f0f6fc",
              marginBottom:4 }}>{p.name}</h3>
            <p style={{ fontFamily:"JetBrains Mono", fontSize:12, color:"#8b949e",
              marginBottom:16 }}>{p.subtitle}</p>
            <ul style={{ listStyle:"none", marginBottom:20, display:"flex", flexDirection:"column", gap:8 }}>
              {p.points.map((pt, j) => (
                <li key={j} style={{ fontSize:14, color:"#8b949e", display:"flex", gap:8, lineHeight:1.5 }}>
                  <span style={{ color:p.color, flexShrink:0 }}>›</span>{pt}
                </li>
              ))}
            </ul>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
              {p.tech.map(t => (
                <span key={t} style={{ padding:"3px 10px", background:"#161b22",
                  border:`1px solid ${p.color}30`, borderRadius:4,
                  fontFamily:"JetBrains Mono", fontSize:11, color:p.color }}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── Certifications ── */
function Certifications() {
  return (
    <Section id="certifications" label="Certifications">
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))", gap:20 }}>
        {DATA.certs.map((c, i) => (
          <div key={i} style={{ background:"#0d1117", border:"1px solid #21262d", borderRadius:14,
            padding:28, display:"flex", flexDirection:"column", gap:10,
            transition:"border-color .2s, transform .2s" }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor="#f7931a"; e.currentTarget.style.transform="translateY(-3px)"}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor="#21262d"; e.currentTarget.style.transform="translateY(0)"}}>
            <div style={{ fontFamily:"JetBrains Mono", fontSize:11, color:"#f7931a",
              letterSpacing:".12em", marginBottom:4 }}>{c.org.toUpperCase()}</div>
            <h3 style={{ fontFamily:"Syne", fontWeight:700, fontSize:20, color:"#f0f6fc" }}>{c.title}</h3>
            <p style={{ fontSize:14, color:"#8b949e", lineHeight:1.6 }}>{c.desc}</p>
            <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:4,
              fontFamily:"JetBrains Mono", fontSize:11, color:"#1db954" }}>
              <span>✓</span> Certified
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── Contact ── */
function Contact() {
  return (
    <Section id="contact" label="Contact">
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:32 }}>
        <div>
          <p style={{ fontSize:18, color:"#8b949e", lineHeight:1.8, marginBottom:32 }}>
            I'm actively looking for full-stack developer roles. Whether you have a project,
            a question, or just want to connect — my inbox is always open.
          </p>
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            {[
              { icon:"✉", label:"Email", val:DATA.email, href:`mailto:${DATA.email}` },
              { icon:"📞", label:"Phone", val:DATA.phone, href:`tel:${DATA.phone}` },
              { icon:"💼", label:"LinkedIn", val:"linkedin.com/in/deepankarmali", href:DATA.linkedin },
              { icon:"⬡", label:"GitHub", val:"github.com/deepankarmali", href:DATA.github },
            ].map(({ icon, label, val, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                style={{ display:"flex", alignItems:"center", gap:16, padding:"14px 20px",
                  background:"#0d1117", border:"1px solid #21262d", borderRadius:10,
                  textDecoration:"none", transition:"border-color .2s, transform .2s" }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="#1db954"; e.currentTarget.style.transform="translateX(4px)"}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="#21262d"; e.currentTarget.style.transform="translateX(0)"}}>
                <span style={{ fontSize:18 }}>{icon}</span>
                <div>
                  <div style={{ fontFamily:"JetBrains Mono", fontSize:11, color:"#8b949e",
                    marginBottom:2 }}>{label}</div>
                  <div style={{ fontSize:14, color:"#c9d1d9" }}>{val}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Terminal card */}
        <div style={{ background:"#0d1117", border:"1px solid #21262d", borderRadius:14,
          overflow:"hidden", fontFamily:"JetBrains Mono" }}>
          <div style={{ background:"#161b22", padding:"12px 16px", display:"flex",
            alignItems:"center", gap:8, borderBottom:"1px solid #21262d" }}>
            {["#ff5f56","#ffbd2e","#27c93f"].map(c => (
              <span key={c} style={{ width:12, height:12, borderRadius:"50%", background:c }}/>
            ))}
            <span style={{ fontSize:12, color:"#8b949e", marginLeft:8 }}>deepankar@portfolio ~ </span>
          </div>
          <div style={{ padding:24, fontSize:13, lineHeight:2, color:"#8b949e" }}>
            <div><span style={{color:"#1db954"}}>$ </span><span style={{color:"#c9d1d9"}}>whoami</span></div>
            <div style={{color:"#58a6ff"}}>deepankar_mali</div>
            <div style={{marginTop:8}}><span style={{color:"#1db954"}}>$ </span><span style={{color:"#c9d1d9"}}>cat skills.py</span></div>
            <div>skills = ["Python", "Django", "React", "MySQL"]</div>
            <div style={{marginTop:8}}><span style={{color:"#1db954"}}>$ </span><span style={{color:"#c9d1d9"}}>echo $STATUS</span></div>
            <div style={{color:"#1db954"}}>Open to Work ✓</div>
            <div style={{marginTop:8}}><span style={{color:"#1db954"}}>$ </span><span style={{color:"#c9d1d9"}}>python hire_me.py</span></div>
            <div>Initializing...</div>
            <div style={{color:"#1db954"}}>✓ Best hire you'll make!</div>
            <div style={{display:"flex",alignItems:"center",gap:4,marginTop:8}}>
              <span style={{color:"#1db954"}}>$ </span>
              <span style={{display:"inline-block",width:8,height:16,background:"#1db954",animation:"blink 1s step-end infinite"}}/>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ── Footer ── */
function Footer() {
  return (
    <footer style={{ borderTop:"1px solid #21262d", padding:"32px 2rem",
      display:"flex", alignItems:"center", justifyContent:"space-between",
      maxWidth:1100, margin:"0 auto", position:"relative", zIndex:1 }}>
      <span style={{ fontFamily:"JetBrains Mono", fontSize:13, color:"#8b949e" }}>
        © 2025 Deepankar Mali · Built with React
      </span>
      <span style={{ fontFamily:"JetBrains Mono", fontSize:12, color:"#1db954" }}>
        print("Thanks for visiting!") 🐍
      </span>
    </footer>
  );
}

/* ── App ── */
export default function App() {
  return (
    <>
      <MatrixRain />
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}