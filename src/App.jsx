import { useEffect, useMemo, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";
import LogoLoop from "./LogoLoop";
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from "react-icons/si";

import ProfileCard from "./ProfileCard";
import profileImg from "./assets/wwww.jpeg";

const PROFILE = {
  name: "Aravind Balaji Pro",
  role: "Full Stack Developer (React + Java)",
  location: "Tamil Nadu, India",
  bio:
    "I build clean, responsive web apps and APIs. I'm focused on React, JavaScript, Java, and Spring Boot. Open to internships and entry-level roles.",
  email: "aravindbalaji011@gmail.com",
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-username",
  resume: "#",

  // ✅ Extra details for profile page
  phone: "+91 XXXXXXXXXX",
  aboutLong:
    "I’m a Full Stack Developer focusing on React and Java. I enjoy building real-world projects, clean UI, and scalable backend APIs. I’m actively looking for internships and entry-level roles.",
  education: "B.Sc / BCA / BE (Add your course) — 2022 to 2025",
  skillsText: "React, JavaScript, Java, Spring Boot, MySQL, Git, Linux",
};

const SKILLS = [
  { group: "Frontend", items: [{ name: "React", level: 80 }, { name: "JavaScript", level: 78 }, { name: "HTML/CSS", level: 85 }] },
  { group: "Backend", items: [{ name: "Java", level: 75 }, { name: "Spring Boot", level: 65 }, { name: "REST APIs", level: 70 }] },
  { group: "Database & Tools", items: [{ name: "MySQL", level: 65 }, { name: "Git/GitHub", level: 75 }, { name: "Linux", level: 60 }] },
];

const EXPERIENCE = [
  {
    title: "Intern / Trainee (Optional)",
    org: "Company / Institute Name",
    period: "2025 - 2026",
    points: [
      "Built UI components using React and improved responsiveness.",
      "Created REST APIs and tested endpoints with Postman.",
      "Worked with GitHub for version control and collaboration.",
    ],
  },
  {
    title: "Student / Fresher",
    org: "Your College",
    period: "2022 - 2025",
    points: ["Completed projects in Java and Web Development.", "Strengthened DSA + OOP concepts."],
  },
];

const CERTS = [
  { name: "Java (Basics to Advanced)", org: "Coursera / Udemy", year: "2025" },
  { name: "React + JavaScript", org: "YouTube / Udemy", year: "2026" },
];
const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
];


const PROJECTS = [
  {
    title: "Portfolio Website",
    desc: "Modern portfolio built using React + Vite with filtering and theme toggle.",
    tags: ["React", "JavaScript", "Vite"],
    github: "https://github.com/your-username/portfolio",
    live: "#",
    highlights: ["Dark/Light mode", "Project search & filter", "Responsive UI"],
  },
  {
    title: "Task Manager App",
    desc: "CRUD tasks with login + backend API (full stack).",
    tags: ["React", "Spring Boot", "MySQL"],
    github: "#",
    live: "#",
    highlights: ["REST API", "CRUD + validation"],
  },
];

function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);
  return { theme, setTheme };
}

function Icon({ name }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none" };
  if (name === "moon")
    return (
      <svg {...common}>
        <path d="M21 13.2A8.6 8.6 0 1 1 10.8 3 6.8 6.8 0 0 0 21 13.2Z" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  if (name === "sun")
    return (
      <svg {...common}>
        <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" stroke="currentColor" strokeWidth="2" />
        <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  return null;
}

function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <div className="sectionHead">
          <h2>{title}</h2>
          {subtitle ? <p className="muted">{subtitle}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

function Pill({ children }) {
  return <span className="pill">{children}</span>;
}

function Button({ variant = "solid", size = "md", as = "button", ...props }) {
  const className = `btn btn--${variant} btn--${size} ${props.className || ""}`.trim();
  if (as === "a") return <a {...props} className={className} />;
  return <button {...props} className={className} />;
}

/* =========================
   ✅ NEW PROFILE PAGE
========================= */
function ProfilePage() {
  const nav = useNavigate();

  return (
    <div className="page">
      <header className="nav">
        <div className="container navInner">
          <button className="brand" onClick={() => nav("/")}>
            <span className="brandDot" />
            {PROFILE.name}
          </button>

          <div className="navRight">
            <Button variant="ghost" size="sm" onClick={() => nav("/")}>
              Back
            </Button>
            <Button as="a" variant="solid" size="sm" href={`mailto:${PROFILE.email}`}>
              Email
            </Button>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container profilePageGrid">
          <div className="card">
            <img className="profileFullImg" src={profileImg} alt="Full profile" />
          </div>

          <div className="card">
            <h2 style={{ marginBottom: 8 }}>{PROFILE.name}</h2>
            <p className="muted" style={{ marginTop: 0 }}>{PROFILE.role}</p>

            <div className="profileDetails">
              <div><span className="muted">Location:</span> {PROFILE.location}</div>
              <div><span className="muted">Email:</span> {PROFILE.email}</div>
              <div><span className="muted">Phone:</span> {PROFILE.phone}</div>
              <div><span className="muted">Education:</span> {PROFILE.education}</div>
              <div><span className="muted">Skills:</span> {PROFILE.skillsText}</div>
            </div>

            <p className="muted" style={{ marginTop: 14 }}>
              {PROFILE.aboutLong}
            </p>

            <div className="row" style={{ marginTop: 14 }}>
              <Button as="a" variant="ghost" href={PROFILE.github} target="_blank" rel="noreferrer">
                GitHub
              </Button>
              <Button as="a" variant="ghost" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </Button>
              <Button as="a" variant="solid" href={PROFILE.resume} target="_blank" rel="noreferrer">
                Resume
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================
   ✅ PORTFOLIO HOME PAGE
========================= */
function HomePage() {
  const { theme, setTheme } = useTheme();
  const nav = useNavigate();

  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All");

  const tags = useMemo(() => ["All", ...Array.from(new Set(PROJECTS.flatMap((p) => p.tags)))], []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.tags.join(" ").toLowerCase().includes(q);
      const matchesTag = tag === "All" ? true : p.tags.includes(tag);
      return matchesQ && matchesTag;
    });
  }, [query, tag]);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      alert("Email copied!");
    } catch {
      alert("Copy failed. You can manually copy: " + PROFILE.email);
    }
  };

  return (
    <div className="page">
      {/* NAV */}
      <header className="nav">
        <div className="container navInner">
          <button className="brand" onClick={() => scrollTo("home")}>
            <span className="brandDot" />
            {PROFILE.name}
          </button>

          <nav className="navLinks">
            {["about", "skills", "experience", "projects", "contact"].map((k) => (
              <button key={k} onClick={() => scrollTo(k)} className="navLink">
                {k[0].toUpperCase() + k.slice(1)}
              </button>
            ))}
          </nav>

          <div className="navRight">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              title="Toggle theme"
            >
              {theme === "dark" ? <Icon name="sun" /> : <Icon name="moon" />}
              <span className="hideSm">{theme === "dark" ? "Light" : "Dark"}</span>
            </Button>

            <Button as="a" variant="ghost" size="sm" href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub
            </Button>

            <Button as="a" variant="solid" size="sm" href={PROFILE.resume} target="_blank" rel="noreferrer">
              Resume
            </Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="container heroGrid">
          <div className="heroLeft">
            <div className="heroBadges">
              <Pill>Open to Internship</Pill>
              <Pill>{PROFILE.location}</Pill>
            </div>

            <h1 className="heroTitle">
              Building modern apps with <span className="accent">React</span> &{" "}
              <span className="accent2">Java</span>
            </h1>

            <p className="heroSub muted">{PROFILE.bio}</p>

            <div className="heroActions">
              <Button onClick={() => scrollTo("projects")}>View Projects</Button>
              <Button variant="ghost" onClick={() => scrollTo("contact")}>
                Contact
              </Button>
            </div>

            <div className="heroLinks">
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <span className="dotSep">•</span>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
              <span className="dotSep">•</span>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </div>
          </div>

          {/* ✅ Click profile pic => /profile */}
          <div className="heroRight">
            <div onClick={() => nav("/profile")} style={{ cursor: "pointer" }}>
              <ProfileCard
                name={PROFILE.name}
                title={PROFILE.role}
                handle="aravindbalaji"
                status="Online"
                contactText="View Full Profile"
                avatarUrl={profileImg}
                showUserInfo={false}
                enableTilt={true}
                enableMobileTilt={false}
                onContactClick={() => nav("/profile")}
                showIcon
                showBehindGlow
                behindGlowColor="rgba(255,255,255,0.20)"
                customInnerGradient="linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)"
              />
            </div>

            <div className="floatingStats">
              <div className="stat">
                <div className="statTop">Focus</div>
                <div className="statBig">Full Stack</div>
              </div>
              <div className="stat">
                <div className="statTop">Currently</div>
                <div className="statBig">Learning</div>
              </div>
              <div className="stat">
                <div className="statTop">Goal</div>
                <div className="statBig">Internship</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" title="About" subtitle="A quick introduction">
        <div className="grid2">
          <div className="card">
            <h3>Who I am</h3>
            <p className="muted">{PROFILE.bio} I like building real projects and improving step by step.</p>
            <div className="aboutBadges">
              <Pill>Clean UI</Pill>
              <Pill>REST APIs</Pill>
              <Pill>Problem Solving</Pill>
            </div>
          </div>

          <div className="card">
            <h3>What I can do</h3>
            <ul className="list">
              <li>Build responsive websites using React</li>
              <li>Create backend APIs using Java / Spring Boot</li>
              <li>Use MySQL for data storage</li>
              <li>Deploy apps and maintain code with GitHub</li>
            </ul>
          </div>
        </div>
      </Section>
      <Section id="tech" title="Tech I Use" subtitle="Tools and frameworks I work with">
  <div style={{ height: "140px", position: "relative", overflow: "hidden" }}>
    <LogoLoop
      logos={techLogos}
      speed={110}
      direction="left"
      logoHeight={56}
      gap={40}
      hoverSpeed={0}
      scaleOnHover
      fadeOut
      fadeOutColor={theme === "dark" ? "#070707" : "#ffffff"}
      ariaLabel="Technology logos"
      useCustomRender={true}
    />
  </div>
</Section>


      {/* SKILLS */}
      <Section id="skills" title="Skills" subtitle="Tech I work with and my comfort level">
        <div className="skillsGrid">
          {SKILLS.map((g) => (
            <div key={g.group} className="card">
              <h3>{g.group}</h3>
              <div className="skillList">
                {g.items.map((s) => (
                  <div key={s.name} className="skillRow">
                    <div className="skillTop">
                      <span>{s.name}</span>
                      <span className="muted">{s.level}%</span>
                    </div>
                    <div className="bar">
                      <div className="barFill" style={{ width: `${s.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience" title="Experience" subtitle="Internship / training / education timeline">
        <div className="timeline">
          {EXPERIENCE.map((e) => (
            <div key={e.title + e.period} className="timeItem">
              <div className="timeDot" />
              <div className="card timeCard">
                <div className="timeHead">
                  <div>
                    <h3>{e.title}</h3>
                    <p className="muted">{e.org}</p>
                  </div>
                  <span className="timePill">{e.period}</span>
                </div>
                <ul className="list">
                  {e.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" title="Projects" subtitle="Search and filter projects">
        <div className="filters">
          <input
            className="search"
            placeholder="Search projects (React, Java, API...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="tagRow">
            {tags.map((t) => (
              <button key={t} className={`tagBtn ${t === tag ? "active" : ""}`} onClick={() => setTag(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="cards3">
          {filtered.map((p) => (
            <article key={p.title} className="card projCard">
              <div className="projTop">
                <h3>{p.title}</h3>
                <p className="muted">{p.desc}</p>
              </div>

              <div className="tagWrap">
                {p.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>

              <ul className="miniList">
                {p.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>

              <div className="row">
                <Button as="a" variant="ghost" size="sm" href={p.github} target="_blank" rel="noreferrer">
                  GitHub
                </Button>
                <Button as="a" size="sm" href={p.live} target="_blank" rel="noreferrer">
                  Live
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* CERTS */}
      <Section id="certificates" title="Certificates" subtitle="Add your courses / certifications">
        <div className="cards2">
          {CERTS.map((c) => (
            <div key={c.name} className="card">
              <h3>{c.name}</h3>
              <p className="muted">{c.org} • {c.year}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Contact" subtitle="Let’s connect">
        <div className="grid2">
          <div className="card">
            <h3>Message me</h3>
            <p className="muted">For internships, jobs, and projects — email is the fastest.</p>
            <div className="row">
              <Button as="a" href={`mailto:${PROFILE.email}`}>Email</Button>
              <Button variant="ghost" onClick={copyEmail}>Copy Email</Button>
            </div>
          </div>

          <div className="card">
            <h3>Quick Form</h3>
            <form
              className="form"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thanks! (Connect form later)");
              }}
            >
              <input required placeholder="Your Name" />
              <input required type="email" placeholder="Your Email" />
              <textarea required rows="4" placeholder="Your Message" />
              <Button type="submit">Send</Button>
            </form>
          </div>
        </div>
      </Section>

      <footer className="footer">
        <div className="container footerInner">
          <span className="muted">© {new Date().getFullYear()} {PROFILE.name}</span>
          <span className="muted">Built with React + Vite</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/profile" element={<ProfilePage />} />
    </Routes>
  );
}
