import { useEffect, useRef, useState } from "react";
import { Menu, X, UserRound, ChevronDown, ChevronsLeft } from "lucide-react";
import { pages, achievements, placed, dean } from "./data.js";
import Events from "./Events.jsx";
import { LogoMark } from "./Logo.jsx";

const Photo = () => <span className="photo" aria-label="Photo not added"><UserRound /></span>;
const PlacedCard = ({ row }) => {
  const [name, company, lpa, photo] = row.split("|");
  return <article className="card">{photo ? <img className="photo" src={photo} alt={name} /> : <Photo />}<b>{name}</b><span className="company">{company}</span><strong>{lpa} LPA</strong></article>;
};

// The list is rendered twice so the scroll loops without a gap.
const Scroller = ({ children }) => (
  <div className="scroller"><div className="track">
    <div className="set">{children}</div><div className="set" aria-hidden="true">{children}</div>
  </div></div>
);

// Dean's message / profile layout with photo.
function Dean({ view }) {
  const msg = view === "message";
  const body = useRef(null);

  // Desktop: size the text panel to the space left on screen so only it scrolls.
  useEffect(() => {
    const fit = () => {
      const el = body.current;
      if (!el) return;
      if (window.innerWidth <= 800) { el.style.height = ""; return; }
      let top = 0;
      for (let n = el; n; n = n.offsetParent) top += n.offsetTop;
      el.style.height = `${Math.max(320, window.innerHeight - top - 24)}px`;
    };
    fit();
    const t = setTimeout(fit, 400);
    window.addEventListener("resize", fit);
    window.addEventListener("load", fit);
    return () => { clearTimeout(t); window.removeEventListener("resize", fit); window.removeEventListener("load", fit); };
  }, [view]);

  return (
    <div className="dean">
      <div className="dean-card">
        <img src={dean.photo} alt={dean.name} />
        <b>{dean.name}</b>
        <span>{dean.role}</span>
        <small>{dean.place}</small>
        <a href={`mailto:${dean.email}`}>{dean.email}</a>
      </div>
      <div className="dean-body" ref={body}>
        {msg ? (
          <>
            {dean.message.map((t, i) => <p key={i}>{t}</p>)}
            <p className="sign">{dean.signoff}<br /><b>{dean.name}</b><br />{dean.role}<br />{dean.place}</p>
          </>
        ) : (
          <>
            <p className="quals">{dean.quals}</p>
            <div className="facts">{dean.facts.map(([v, l]) => <div key={l}><b>{v}</b>{l}</div>)}</div>
            {dean.profile.map((t, i) => <p key={i}>{t}</p>)}
          </>
        )}
      </div>
    </div>
  );
}

function Block({ item }) {
  if (typeof item === "string") return <p>{item}</p>;
  if (item.dean) return <Dean view={item.dean} />;
  if (item.placed) return <div className="grid">{placed.map((r) => <PlacedCard key={r} row={r} />)}</div>;
  if (item.people) return <div className="grid">{item.people.map(([n, role]) => <article className="card" key={n}><Photo /><b>{n}</b><span>{role}</span></article>)}</div>;
  return (
    <div className="table"><table>
      <thead><tr>{item.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{item.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
    </table></div>
  );
}

// Counts up from zero to the number at the start of the value.
function Count({ value }) {
  const [, num, rest] = value.match(/^(\d+)(.*)$/);
  const [n, setN] = useState(0);
  useEffect(() => {
    let frame, start;
    const step = (t) => {
      start ??= t;
      const k = Math.min((t - start) / 1400, 1);
      setN(Math.round(num * (1 - (1 - k) ** 3)));
      if (k < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [num]);
  return <b>{n}{rest}</b>;
}

// Position of the pointer inside a tile, used for the spotlight effect.
const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
};

// Home page achievements strip with Student / Faculty filter.
function Achievements() {
  const [who, setWho] = useState("All");
  const tagged = achievements.map((text) => ({ text, tag: /^(Dr|Prof)\b/.test(text) ? "Faculty" : "Student" }));
  return (<>
    <div className="tabs" role="group" aria-label="Filter achievements">
      {["All", "Student", "Faculty"].map((w) => <button key={w} className={w === who ? "active" : ""} aria-pressed={w === who} onClick={() => setWho(w)}>{w}</button>)}
    </div>
    <Scroller key={who}>{tagged.filter((a) => who === "All" || a.tag === who).map((a) => <span className="chip" key={a.text}><small>{a.tag}</small>{a.text}</span>)}</Scroller>
  </>);
}

// Top navigation groups. Every page id from data.js must appear exactly once.
const NAV = [
  { label: "About", ids: ["home", "dean", "bos", "committees", "incharges"] },
  { label: "Academics", ids: ["faculty", "curriculum", "labs", "facilities"] },
  { label: "Research", ids: ["research", "projects", "industry"] },
  { label: "Student Life", ids: ["events", "achievements", "clubs", "magazine"] },
  { label: "Placements", ids: ["placements"] },
  { label: "Downloads", ids: ["downloads"] },
];

const read = () => pages.find((p) => p.id === location.hash.slice(1)) || pages[0];

// Intro splash. Plays /splash.html once per browser session, then fades out.
// If splash.html is missing, a simple built-in logo splash is shown instead.
const SPLASH_URL = `${import.meta.env.BASE_URL}splash.html`;

function Splash() {
  const embedded = new URLSearchParams(location.search).has("embed"); // never nest inside itself
  const seen = (() => { try { return !!sessionStorage.getItem("splashSeen"); } catch { return false; } })();
  const [state, setState] = useState(embedded || seen ? "gone" : "check"); // check > show | fallback > hide > gone

  useEffect(() => {
    if (state !== "check") return;
    let live = true;
    fetch(SPLASH_URL, { cache: "no-store" })
      .then((r) => (r.ok ? r.text() : ""))
      .then((t) => {
        if (!live) return;
        const ok = t.includes('id="splash"');
        if (!ok) console.warn("splash.html not found in /public, showing the fallback splash.");
        setState(ok ? "show" : "fallback");
      })
      .catch(() => live && setState("fallback"));
    return () => { live = false; };
  }, []);

  const finish = () => {
    setState("hide");
    setTimeout(() => {
      setState("gone");
      document.body.style.overflow = "";
      try { sessionStorage.setItem("splashSeen", "1"); } catch {}
    }, 650);
  };

  useEffect(() => {
    if (state !== "show" && state !== "fallback") return;
    document.body.style.overflow = "hidden";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(finish, reduce ? 1200 : state === "show" ? 4300 : 2600);
    return () => clearTimeout(t);
  }, [state]);

  if (state === "gone") return null;
  return (
    <div className={state === "hide" ? "splash hide" : "splash"} role="presentation">
      {state === "show" && <iframe src={`${SPLASH_URL}?embed=1`} title="Malla Reddy University" />}
      {state === "fallback" && (
        <div className="splash-fallback">
          <LogoMark />
          <b>Malla Reddy University</b>
          <small>Department of Computer Science and Engineering</small>
        </div>
      )}
      {state !== "check" && <button className="splash-skip" onClick={finish}>Skip</button>}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState(read);
  const [tab, setTab] = useState(Object.keys(read().tabs)[0]);
  const [open, setOpen] = useState(false);   // mobile menu
  const [group, setGroup] = useState(null);   // open dropdown
  const [mini, setMini] = useState(false);    // collapsed sidebar
  const navRef = useRef(null);
  const closeTimer = useRef(null);

  const wide = () => window.matchMedia("(min-width:1101px)").matches;

  const openDropdown = (label) => {
    if (!wide()) return;
    clearTimeout(closeTimer.current);
    setGroup(label);
  };

  const closeDropdown = () => {
    if (!wide()) return;
    closeTimer.current = setTimeout(() => {
      setGroup(null);
    }, 250);
  };

  useEffect(() => {
    const go = () => {
      const p = read();
      setPage(p);
      setTab(Object.keys(p.tabs)[0]);
      setOpen(false);
      setGroup(null);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  // Close dropdowns on outside click or Escape.
  useEffect(() => {
    const out = (e) => {
      if (!navRef.current?.contains(e.target)) {
        clearTimeout(closeTimer.current);
        setGroup(null);
      }
    };

    const esc = (e) => {
      if (e.key === "Escape") {
        clearTimeout(closeTimer.current);
        setGroup(null);
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", esc);

    return () => {
      document.removeEventListener("pointerdown", out);
      document.removeEventListener("keydown", esc);
      clearTimeout(closeTimer.current);
    };
  }, []);

  // Reveal blocks as they scroll into view.
  useEffect(() => {
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) {
        e.target.dataset.reveal = "in";
        io.unobserve(e.target);
      }
    }), { threshold: 0.05 });

    document.querySelectorAll("main section > *, main h2, .bento > a").forEach((el) => {
      el.dataset.reveal = "out";
      io.observe(el);
    });

    return () => io.disconnect();
  }, [page, tab]);

  const content = [page.tabs[tab] ?? Object.values(page.tabs)[0]].flat();

  return (
    <div className="app">
      <Splash />
      <header className="topbar" ref={navRef}>
        <div className="topbar-in">
          <a className="logo-link" href="#home" aria-label="Malla Reddy University CSE, home">
            <LogoMark className="header-logo" />
            <div>
              <b>Malla Reddy University</b>
              <small>Department of Computer Science and Engineering</small>
            </div>
          </a>

          <button className="menu" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>

          <nav className={open ? "topnav open" : "topnav"} aria-label="Main">
            {NAV.map(({ label, ids }) => {
              const items = ids.map((id) => pages.find((p) => p.id === id)).filter(Boolean);
              const active = items.some((p) => p.id === page.id);

              if (items.length === 1) {
                const { id, label: l } = items[0];
                return (
                  <div className="nav-item" key={label}>
                    <a
                      className={page.id === id ? "nav-link active" : "nav-link"}
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                    >
                      {l}
                    </a>
                  </div>
                );
              }

              return (
                <div
                  className={group === label ? "nav-item open" : "nav-item"}
                  key={label}
                  onMouseEnter={() => openDropdown(label)}
                  onMouseLeave={closeDropdown}
                >
                  <button
                    className={active ? "nav-btn active" : "nav-btn"}
                    aria-haspopup="true"
                    aria-expanded={group === label}
                    onClick={() => {
                      clearTimeout(closeTimer.current);
                      setGroup(group === label ? null : label);
                    }}
                  >
                    {label}
                    <ChevronDown size={15} />
                  </button>

                  <div className="drop">
                    {items.map(({ id, label: l, icon: Icon }) => (
                      <a
                        key={id}
                        href={`#${id}`}
                        className={page.id === id ? "active" : ""}
                        onClick={() => {
                          clearTimeout(closeTimer.current);
                          setOpen(false);
                          setGroup(null);
                        }}
                      >
                        <Icon size={17} />
                        {l}
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>
        </div>
      </header>

      <div className="progress" aria-hidden="true" />

      <div className={mini ? "shell mini" : "shell"}>
        <aside aria-label="Quick links">
          <div className="side-scroll">
            {NAV.map(({ label, ids }) => (
              <div className="side-group" key={label}>
                <h3>{label === "About" ? "Quick links" : label}</h3>
                {ids.map((id) => pages.find((p) => p.id === id)).filter(Boolean).map(({ id, label: l, icon: Icon }) => (
                  <a key={id} href={`#${id}`} title={l} className={page.id === id ? "active" : ""}>
                    <Icon size={17} />
                    <span>{l}</span>
                  </a>
                ))}
              </div>
            ))}
          </div>

          <button
            className="side-toggle"
            onClick={() => setMini(!mini)}
            aria-expanded={!mini}
            aria-label={mini ? "Expand sidebar" : "Collapse sidebar"}
            title={mini ? "Expand sidebar" : "Collapse sidebar"}
          >
            <ChevronsLeft size={18} />
            <span>Collapse</span>
          </button>
        </aside>

        <main>
          {page.id === "home" ? (
            <div className="hero">
              <div>
                <h1>Computer Science and Engineering</h1>
                <p>Malla Reddy University · Estd. 2020 · B.Tech CSE &amp; M.Tech CS</p>
                <div className="actions">
                  <a href="#placements">View placements</a>
                  <a href="#faculty">Meet the faculty</a>
                </div>
                <div className="stats">
                  {[["720", "Intake (up from 480)"], ["2", "Programmes"], ["28 LPA", "Highest package (sample)"]].map(([v, l]) => (
                    <div key={l}>
                      <Count value={v} />
                      {l}
                    </div>
                  ))}
                </div>
              </div>
              <div className="orbit" aria-hidden="true"><i /><i /><LogoMark /></div>
            </div>
          ) : (
            <div className="banner" key={page.id}>
              <span className="badge"><page.icon size={30} /></span>
              <div>
                <h1>{page.label}</h1>
                <p><a href="#home">Home</a> / {page.label}</p>
              </div>
              <page.icon className="mark" size={170} strokeWidth={1} aria-hidden="true" />
            </div>
          )}

          {page.id === "home" && (
            <div className="bento">
              {["placements", "faculty", "events", "research"].map((key) => pages.find((p) => p.id === key)).filter(Boolean).map(({ id, label, icon: Icon, tabs }) => (
                <a key={id} href={`#${id}`} onPointerMove={spot}>
                  <i><Icon size={22} /></i>
                  <b>{label}</b>
                  <span>{Object.keys(tabs).length > 1 ? Object.keys(tabs).slice(0, 3).join(", ") : "Explore"}</span>
                </a>
              ))}
            </div>
          )}

          {page.id !== "events" && Object.keys(page.tabs).length > 1 && (
            <div className="tabs">
              {Object.keys(page.tabs).map((k) => (
                <button key={k} className={k === tab ? "active" : ""} onClick={() => setTab(k)}>
                  {k}
                </button>
              ))}
            </div>
          )}

          <section key={page.id + tab}>
            {page.id === "events" ? <Events years={page.tabs} /> : content.map((item, i) => <Block key={i} item={item} />)}
          </section>

          {page.id === "home" && (
            <>
              <h2>Student and faculty achievements</h2>
              <Achievements />
              <h2>Our placements</h2>
              <div className="reverse">
                <Scroller>{placed.map((r) => <PlacedCard key={r} row={r} />)}</Scroller>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}