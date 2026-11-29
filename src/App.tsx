import { useState } from "react";
import {
  BookOpen,
  Brain,
  Bug,
  Code2,
  Flame,
  Home,
  LockKeyhole,
  Rocket,
  Terminal,
  Trophy,
  ChevronRight,
  CheckCircle2,
  Lightbulb,
  Play,
  Menu,
} from "lucide-react";
import RobotChallenge from "./RobotChallenge";

type Topic = {
  id: string;
  name: string;
  short: string;
  icon: string;
  lessons: number;
  desc: string;
  unlocked: boolean;
};
const topics: Topic[] = [
  {
    id: "thinking",
    name: "Kako računar razmišlja",
    short: "Osnove",
    icon: "🧠",
    lessons: 8,
    desc: "Instrukcije, algoritmi i razmišljanje kao programer.",
    unlocked: true,
  },
  {
    id: "data",
    name: "Varijable i podaci",
    short: "Podaci",
    icon: "📦",
    lessons: 12,
    desc: "Kako program pamti, mijenja i koristi vrijednosti.",
    unlocked: false,
  },
  {
    id: "logic",
    name: "Logika i odlučivanje",
    short: "Uslovi",
    icon: "🔀",
    lessons: 12,
    desc: "if, else, poređenja i logički operatori.",
    unlocked: false,
  },
  {
    id: "loops",
    name: "Petlje i ponavljanje",
    short: "Petlje",
    icon: "🔁",
    lessons: 10,
    desc: "Automatizacija ponavljanja i kontrola ciklusa.",
    unlocked: false,
  },
  {
    id: "functions",
    name: "Funkcije",
    short: "Funkcije",
    icon: "⚙️",
    lessons: 14,
    desc: "Parametri, povratne vrijednosti i organizacija koda.",
    unlocked: false,
  },
  {
    id: "structures",
    name: "Strukture podataka",
    short: "Podaci",
    icon: "🧩",
    lessons: 14,
    desc: "Nizovi, objekti i rad sa kolekcijama.",
    unlocked: false,
  },
  {
    id: "debug",
    name: "Lov na greške",
    short: "Debug",
    icon: "🐞",
    lessons: 12,
    desc: "Čitanje grešaka, istraživanje i popravljanje.",
    unlocked: false,
  },
  {
    id: "web",
    name: "Kako nastaje aplikacija",
    short: "Web",
    icon: "🌐",
    lessons: 16,
    desc: "HTML, CSS, JavaScript, TypeScript i React.",
    unlocked: false,
  },
  {
    id: "internet",
    name: "Internet, server i baza",
    short: "Backend",
    icon: "🗄️",
    lessons: 16,
    desc: "API, HTTP, JSON, baze, hosting i Git.",
    unlocked: false,
  },
  {
    id: "master",
    name: "Samostalni developer",
    short: "Projekti",
    icon: "🚀",
    lessons: 10,
    desc: "Planiranje i izgradnja samostalnih projekata.",
    unlocked: false,
  },
];
const lessonTitle = "Program je niz instrukcija";
const lessonBody =
  "Računar ne čita naše misli. On izvršava precizne instrukcije, jednu po jednu. Kada želimo riješiti veći problem, razbijemo ga na male korake. Taj redoslijed koraka zove se algoritam.";
const steps = [
  "Uzmi praznu šolju.",
  "Stavi šolju ispod aparata.",
  "Pritisni dugme za kafu.",
  "Sačekaj da aparat završi.",
  "Uzmi šolju.",
];
const stored = () => {
  try {
    return JSON.parse(
      localStorage.getItem("programer-academy-progress") || "{}",
    );
  } catch {
    return {};
  }
};
export default function App() {
  const [progress, setProgress] = useState<Record<string, any>>(stored());
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const completed = progress.completedLessons?.length || 0;
  const xp = progress.xp || 0;
  const save = (patch: any) => {
    const next = { ...progress, ...patch };
    setProgress(next);
    localStorage.setItem("programer-academy-progress", JSON.stringify(next));
  };
  const finishLesson = () => {
    const ids = progress.completedLessons || [];
    if (!ids.includes("l001"))
      save({
        completedLessons: [...ids, "l001"],
        xp: xp + 100,
        lessonDate: new Date().toISOString().slice(0, 10),
      });
    setActive("home");
  };
  const reset = () => {
    if (
      confirm(
        "Resetovati sav napredak? Ovo briše lokalno spremljene rezultate.",
      )
    ) {
      localStorage.removeItem("programer-academy-progress");
      setProgress({});
      setActive("home");
    }
  };
  const nav = [
    { id: "home", label: "Kontrolna tabla", icon: Home },
    { id: "lesson", label: "Dnevna lekcija", icon: BookOpen },
    { id: "missions", label: "Misije", icon: Rocket },
    { id: "debug", label: "Detektiv grešaka", icon: Bug },
    { id: "terminal", label: "Moj terminal", icon: Terminal },
  ];
  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "show" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Code2 size={24} />
          </div>
          <div>
            <b>PROGRAMER</b>
            <small>ACADEMY</small>
          </div>
        </div>
        <div className="nav-caption">TVOJA AKADEMIJA</div>
        {nav.map((n) => (
          <button
            key={n.id}
            className={`nav-item ${active === n.id ? "selected" : ""}`}
            onClick={() => {
              setActive(n.id);
              setMenuOpen(false);
            }}
          >
            <n.icon size={18} />
            {n.label}
            {n.id === "lesson" && <span className="nav-dot" />}
          </button>
        ))}
        <div className="sidebar-bottom">
          <div className="mini-stats">
            <Flame size={18} />
            <div>
              <b>{progress.streak || 0} dana</b>
              <small>Streak učenja</small>
            </div>
          </div>
          <button className="reset" onClick={reset}>
            Reset napretka
          </button>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu />
          </button>
          <div className="crumb">
            PROGRAMER ACADEMY <span>/</span>{" "}
            {nav.find((n) => n.id === active)?.label || "Lekcija"}
          </div>
          <div className="topstats">
            <span>
              <Flame size={16} />
              {progress.streak || 0}
            </span>
            <span>
              <Trophy size={16} />
              {xp} XP
            </span>
          </div>
        </header>
        {active === "home" && (
          <div className="page">
            <section className="welcome">
              <div className="welcome-copy">
                <div className="eyebrow">
                  <span className="live-dot" /> TVOJE PUTOVANJE POČINJE
                </div>
                <h1>
                  Od početnika do
                  <br />
                  <em>samostalnog developera.</em>
                </h1>
                <p>
                  Ne uči napamet. Razumij kod, eksperimentiši i nauči sam
                  rješavati probleme.
                </p>
                <button className="primary" onClick={() => setActive("lesson")}>
                  <Play size={16} fill="currentColor" /> Nastavi učenje{" "}
                  <ChevronRight size={17} />
                </button>
              </div>
              <div className="hero-art">
                <div className="orbit orbit1" />
                <div className="orbit orbit2" />
                <div className="hero-code">
                  <span>const</span> you = {"{"}
                  <br />
                  &nbsp;&nbsp;skill: <i>"developer"</i>,<br />
                  &nbsp;&nbsp;level: <b>{completed + 1}</b>,<br />
                  &nbsp;&nbsp;ready: <strong>true</strong>
                  <br />
                  {"}"};<div className="code-cursor" />
                </div>
                <div className="floating-tag tag-top">✦ Učenje kroz praksu</div>
                <div className="floating-tag tag-bottom">⌘ Level up!</div>
              </div>
            </section>
            <div className="stat-grid">
              <div className="stat-card">
                <div className="stat-icon blue">
                  <BookOpen />
                </div>
                <div>
                  <strong>{completed}</strong>
                  <small>Završene lekcije</small>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon purple">
                  <Trophy />
                </div>
                <div>
                  <strong>{xp}</strong>
                  <small>XP osvojeno</small>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon orange">
                  <Flame />
                </div>
                <div>
                  <strong>{progress.streak || 0}</strong>
                  <small>Dnevni streak</small>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon green">
                  <Rocket />
                </div>
                <div>
                  <strong>1 / 10</strong>
                  <small>Aktivni nivo</small>
                </div>
              </div>
            </div>
            <section className="section-head">
              <div>
                <div className="eyebrow">TVOJ PLAN</div>
                <h2>Put učenja</h2>
              </div>
              <div className="overall-progress">
                <span>{Math.round((completed / 118) * 100)}% ukupno</span>
                <div className="progress-bar">
                  <i
                    style={{
                      width: `${Math.min(100, (completed / 118) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </section>
            <div className="level-list">
              {topics.map((t, i) => (
                <button
                  key={t.id}
                  className={`level-row ${!t.unlocked ? "locked" : ""}`}
                  onClick={() =>
                    t.unlocked
                      ? setActive(i === 0 ? "lesson" : "missions")
                      : null
                  }
                >
                  <div className="level-number">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="level-emoji">{t.icon}</div>
                  <div className="level-info">
                    <h3>{t.name}</h3>
                    <p>{t.desc}</p>
                    <div className="level-meta">
                      <span>{t.lessons} lekcija</span>
                      <span>•</span>
                      <span>
                        {i === 0 ? `${completed}/8 završeno` : "Zaključano"}
                      </span>
                    </div>
                  </div>
                  <div className="level-right">
                    {t.unlocked ? (
                      <ChevronRight size={20} />
                    ) : (
                      <LockKeyhole size={18} />
                    )}
                  </div>
                </button>
              ))}
            </div>
            <section className="daily-card">
              <div className="daily-icon">
                <Lightbulb />
              </div>
              <div>
                <div className="eyebrow">DANAŠNJI IZAZOV</div>
                <h3>Misija 001 · Robot R-01</h3>
                <p>Prvi algoritam: napiši jasne korake za robota.</p>
              </div>
              <button
                className="secondary"
                onClick={() => setActive("missions")}
              >
                Otvori misiju <ChevronRight size={16} />
              </button>
            </section>
          </div>
        )}
        {active === "lesson" && (
          <div className="page lesson-page">
            <button className="back" onClick={() => setActive("home")}>
              ← Nazad na dashboard
            </button>
            <div className="lesson-banner">
              <div className="eyebrow">LEVEL 1 · LEKCIJA 001</div>
              <h1>Kako računar razmišlja?</h1>
              <p>
                Prvi korak: razumjeti instrukcije i algoritme prije nego
                napišemo kod.
              </p>
              <span className="xp-pill">+100 XP</span>
            </div>
            <div className="lesson-card">
              <div className="lesson-label">
                <BookOpen size={17} /> NOVI POJAM
              </div>
              <h2>{lessonTitle}</h2>
              <p>{lessonBody}</p>
              <div className="example-box">
                <div className="example-title">
                  PRIMJER IZ ŽIVOTA · PRAVLJENJE KAFE
                </div>
                <ol>
                  {steps.map((s, i) => (
                    <li key={i}>
                      <span>{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
              <h3>Zapamti</h3>
              <p>
                <b>Algoritam</b> je precizan niz koraka koji vodi do rješenja.
                Program je napisan tako da računar može izvršiti te korake.
              </p>
              <div className="checkpoints">
                <div>
                  <CheckCircle2 />
                  <b>Instrukcija</b>
                  <small>Jedan jasan zadatak za računar.</small>
                </div>
                <div>
                  <CheckCircle2 />
                  <b>Algoritam</b>
                  <small>Organizovan niz instrukcija.</small>
                </div>
                <div>
                  <CheckCircle2 />
                  <b>Program</b>
                  <small>
                    Instrukcije napisane u jeziku koji računar može izvršiti.
                  </small>
                </div>
              </div>
            </div>
            <RobotChallenge />
            <button className="finish" onClick={finishLesson}>
              <CheckCircle2 /> Označi lekciju kao završenu (+100 XP)
            </button>
          </div>
        )}
        {active === "missions" && (
          <div className="page">
            <div className="page-heading">
              <div className="eyebrow">PRAKSA I IZAZOVI</div>
              <h1>Misije</h1>
              <p>
                Učenje se najbolje učvrsti kada samostalno pokušaš riješiti
                problem.
              </p>
            </div>
            <div className="mission-tile">
              <div className="mission-symbol">🤖</div>
              <div className="eyebrow">MISSION 001 · OSNOVE LOGIKE</div>
              <h2>Robot R-01: Bučica</h2>
              <p>
                Napiši algoritam koji robota vodi do bučice, uzima je i vraća na
                početak.
              </p>
              <div className="mission-rewards">
                <span>⭐ 50 XP</span>
                <span>⏱ 5–10 min</span>
                <span>🟢 Početnik</span>
              </div>
              <button className="primary" onClick={() => setActive("lesson")}>
                Pokreni misiju <ChevronRight />
              </button>
            </div>
            <div className="mission-tile muted">
              <div className="mission-symbol">🔐</div>
              <div className="eyebrow">MISSION 002 · ZAKLJUČANA</div>
              <h2>Robot treba donositi odluke</h2>
              <p>Učićemo kako program bira različite puteve pomoću uslova.</p>
            </div>
          </div>
        )}
        {active === "debug" && (
          <div className="page">
            <div className="page-heading">
              <div className="eyebrow">DEBUG LAB</div>
              <h1>Detektiv grešaka</h1>
              <p>
                Greške nisu neprijatelj. One su tragovi koji ti pomažu razumjeti
                program.
              </p>
            </div>
            <div className="mission-tile">
              <div className="eyebrow">TRENUTNO · UVOD</div>
              <h2>Tri vrste grešaka</h2>
              <div className="error-types">
                <div>
                  <b className="err-red">Syntax error</b>
                  <p>Kod nije napisan prema pravilima jezika.</p>
                </div>
                <div>
                  <b className="err-yellow">Runtime error</b>
                  <p>Greška se dogodila dok se program izvršavao.</p>
                </div>
                <div>
                  <b className="err-purple">Logic error</b>
                  <p>Program radi, ali rezultat nije ono što si očekivao.</p>
                </div>
              </div>
              <button
                className="primary"
                onClick={() =>
                  alert(
                    "Ova laboratorija će se otključati kroz Level 7. Prvo savladavamo osnovne pojmove!",
                  )
                }
              >
                Istraži greške <ChevronRight />
              </button>
            </div>
          </div>
        )}
        {active === "terminal" && (
          <div className="page">
            <div className="page-heading">
              <div className="eyebrow">PLAYGROUND</div>
              <h1>Moj terminal</h1>
              <p>
                U V1 terminal je demo prikaz. Izvršavanje JavaScript koda
                dodajemo tek kada napravimo sigurnu sandbox okolinu.
              </p>
            </div>
            <div className="terminal">
              <div className="terminal-head">
                <span />
                <span />
                <span />
                <b>academy-terminal</b>
              </div>
              <pre>
                <span className="term-green">$</span> academy status{`\n`}Level
                1 — Beginner{`\n`}Lessons completed: {completed}
                {`\n`}XP earned: {xp}
                {`\n`}Next: Mission 001 / Algorithm basics{`\n`}
                <span className="term-green">$</span>{" "}
                <span className="term-cursor">▋</span>
              </pre>
            </div>
            <div className="info-note">
              <Lightbulb /> Pravi interaktivni editor s izvršavanjem koda dolazi
              u narednoj fazi, uz ograničeno i sigurno okruženje.
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
