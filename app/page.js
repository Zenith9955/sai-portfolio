"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Cursor from "../components/Cursor";
import Player from "../components/Player";

const JOBS = [
  { role: "Senior Software Executive", co: "Onremote Telecom, Noida", when: "May 2026 – Present", pts: ["Led requirements, architecture, and deployment of an in-house CRM and HR management platform (attendance, conveyance claims, leave, and employee workflows) for 70+ internal users.", "Delivered an ITSM helpdesk with automated ticket routing, SLA tracking and multi-tier escalation, cutting average ticket handling time by 80%.", "Built REST API integrations linking customer portals, business apps and automated WhatsApp messaging workflows, lifting productivity by 90%+ through the customer portal.", "Implemented real-time device monitoring with anomaly alerts and Python weekly KPI reports for customers.", "Managed CI/CD pipelines across frontend, backend, APIs, databases and AWS."] },
  { role: "Software Developer", co: "Dixon Technologies, Noida", when: "May 2025 – May 2026", pts: ["Gathered requirements from plant and operations teams; built live production dashboards for Lenovo and Acer lines and a master form system covering all stages of manufacturing.", "Designed secure REST APIs in C# and .NET with MySQL, and built React.js front ends for enterprise workflows and daily line reporting.", "Optimized MySQL schemas, stored procedures and queries to improve responsiveness and reduce database load."] },
  { role: "Full Stack Developer", co: "Onremote Telecom, Noida", when: "Nov 2023 – Nov 2024", pts: ["Built responsive company websites with JavaScript, HTML, CSS and Bootstrap using reusable components.", "Developed an IP ping monitoring tool to track uptime and availability of network devices."] },
];

// t = title, co = company, d = description, up = latest update, tags = stack, link = live URL (optional)
const WORKS = [
  { t: "CRM Platform", co: "Onremote Telecom", d: "End-to-end in-house CRM built to centralize lead tracking, customer accounts, follow-ups, and sales pipelines for 70+ internal users with role-based access control.", up: "Replaced scattered spreadsheets with a unified SQL Server-backed workflow, improving pipeline visibility and daily sales coordination.", tags: ["React.js", "Node.js", "SQL Server", "RBAC", "CRM"], link: "https://crm.onremote.in/" },
  { t: "HR Management System", co: "Onremote Telecom", d: "Comprehensive HRMS web platform managing employee records, daily attendance logs, leave approval chains, and conveyance claim reimbursements across departments.", up: "Eliminated manual register and spreadsheet tracking by automating manager approvals, payroll-ready attendance summaries, and claim audits.", tags: ["React.js", "Node.js", "SQL Server", "HRMS", "Workflows"], link: "https://crm.onremote.in/" },
  { t: "HR Management App", co: "Onremote Telecom", d: "Dedicated employee self-service HR application for mobile and desktop featuring one-tap check-in/out, leave balance tracking, conveyance receipt uploads, and real-time approval status.", up: "Streamlined daily employee check-ins and field conveyance submissions with instant manager notifications and REST API sync to the core HRMS.", tags: ["React.js", "Node.js", "REST APIs", "SQL Server", "HR App"], link: "https://crm.onremote.in/" },
  { t: "Helpdesk and Ticket Management", co: "Onremote Telecom", d: "ITSM helpdesk platform supporting categorized ticket intake, automated department routing, priority queues, SLA timers, and multi-role access control.", up: "Automated ticket assignment and SLA tracking cut average ticket handling time by 80% while giving support leads real-time queue visibility.", tags: ["ITSM", "RBAC", "Auto Routing", "SLA", "REST APIs"], link: "https://helpdesk.onremote.in/" },
  { t: "SLA Escalation Matrix and Metrics Engine", co: "Onremote Telecom", d: "Automated multi-tier SLA escalation engine paired with scheduled Python reporting pipelines that aggregate ticket resolution times, breach alerts, and service KPIs.", up: "Weekly customer performance scorecards and breach summaries now generate and distribute automatically without manual data crunching.", tags: ["Python", "SLA", "KPI Reports", "Automation", "SQL"] },
  { t: "Customer Onboarding Portal", co: "Onremote Telecom", d: "Self-service customer onboarding portal built with React.js and Next.js, integrating REST APIs for document submission, KYC verification, and multi-step form validation.", up: "Self-service onboarding went live with automated form validation, lifting productivity by 90%+ and reducing data-entry errors.", tags: ["React.js", "Next.js", "REST APIs", "Validation"] },
  { t: "Inventory Management System", co: "Onremote Telecom", d: "Centralized inventory and asset tracking module built to monitor stock levels, hardware allocation, inward/outward movement, and low-stock thresholds across teams.", up: "Real-time stock visibility and audit trails significantly reduced inventory discrepancies and sped up equipment fulfillment.", tags: ["Inventory", "Live Stock", "SQL Server", "REST APIs"], link: "https://inventory.onremote.in/" },
  { t: "Company Website", co: "Onremote Telecom", d: "Responsive corporate web application engineered with Next.js and modular UI components to showcase telecom services, solutions, and lead-capture forms.", up: "Migrated the company presence to Next.js for faster page loads, cleaner SEO structure, and maintainable component-driven updates.", tags: ["Next.js", "React.js", "Responsive", "SEO"], link: "https://onremote.in/" },
  { t: "Lenovo Production Dashboard and Master Form", co: "Dixon Technologies", d: "Real-time manufacturing floor dashboard for the Lenovo assembly line, paired with a stage-wise master form capturing quality checks, unit throughput, and line status.", up: "Delivered live line visibility to plant and operations teams using C#/.NET APIs and optimized MySQL stored procedures for fast daily reporting.", tags: ["C#", ".NET", "React.js", "MySQL", "Master Form"] },
  { t: "Acer Production Dashboard and Master Form", co: "Dixon Technologies", d: "Live production monitoring dashboard for the Acer manufacturing line, integrated with an end-to-end master form tracking every assembly, testing, and dispatch stage.", up: "Enabled operations teams to track live Acer line output and bottlenecks in real time with optimized MySQL queries and secure .NET APIs.", tags: ["C#", ".NET", "React.js", "MySQL", "Master Form"] },
];

const SKILLS = [
  ["Languages", "C#, Python, JavaScript (ES6+), TypeScript, SQL"],
  ["Frameworks", ".NET Core, ASP.NET Core, Node.js, Express.js, React.js, Next.js, Angular, Bootstrap"],
  ["Data", "SQL Server, MySQL, Stored Procedures, Query Optimization, Database Design, Power BI"],
  ["Cloud and DevOps", "AWS, Docker, CI/CD, Git, Linux, REST APIs, Microservices, JWT, RBAC, Jira, Postman"],
  ["Consulting", "Requirements (BRD/FRD), Stakeholders, Process Automation, Root-Cause Analysis, SLA, KPI Reporting, CRM, ITSM"],
];
const TOC = ["About me", "Experience", "Works", "Education", "Skills", "Contact"];
const IDS = ["about", "exp", "works", "edu", "skills", "contact"];
const Title = ({ children }) => <h2 className="h"><span className="rv">.{children}</span></h2>;

const IconIn = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>;
const IconMail = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
const IconPhone = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
const IconCv = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /><path d="M12 15V3" /></svg>;

const ABOUT_IMG = "/images/about.png";

/* Cloud tiles. Every tile overlaps the previous one (see .cl in the CSS) and fades in over the overlap,
   so there is no seam. 1 = mirrored tile. Five tiles = two full periods plus one lead-in tile. */
const CLOUD_TILES = [1, 0, 1, 0, 1];

/* ---------- Fuse flicker ----------
   Each pattern is a list of [level, ms] steps. level 0 = lamp at full brightness, 1 = dead dark,
   negative = a short overbright pop as the filament catches again.
   The level is not applied directly: it is smoothed in the effect below, because a real filament
   cools slower (~45 ms) than it heats (~14 ms). That asymmetry is what makes it read as a bulb. */
const FUSE_PATTERNS = {
  stutter: [[0.55, 55], [0, 45], [0.85, 60], [0.1, 50], [0.45, 40], [0, 140], [0.7, 45]],
  brownout: [[0.3, 260], [0.12, 180], [0.42, 240], [0.2, 160], [0.5, 200]],
  burnout: [[0.35, 70], [0.95, 90], [0.2, 45], [1, 650], [0.65, 45], [1, 110], [0.3, 55], [1, 280], [0.55, 60], [-0.3, 90]],
};
const FUSE_PICK = ["stutter", "stutter", "brownout", "burnout"];

// logos drawn on a -30..30 box, one per plate on the round table
const PLATES = [
  ["React", <g key="r" fill="none" stroke="#149eca" strokeWidth="2.4"><ellipse rx="26" ry="10" /><ellipse rx="26" ry="10" transform="rotate(60)" /><ellipse rx="26" ry="10" transform="rotate(120)" /><circle r="4.2" fill="#149eca" stroke="none" /></g>],
  ["JavaScript", <g key="j"><rect x="-26" y="-26" width="52" height="52" fill="#f7df1e" /><text x="23" y="22" textAnchor="end" fontFamily="Helvetica,Arial,sans-serif" fontWeight="700" fontSize="24" fill="#111">JS</text></g>],
  ["AWS", <g key="a"><text y="-2" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontWeight="700" fontSize="30" fill="#111">aws</text><path d="M-22 11 Q0 28 22 11" fill="none" stroke="#ff9900" strokeWidth="3.6" strokeLinecap="round" /><path d="M22 11 l-6 -1 M22 11 l-1 6" stroke="#ff9900" strokeWidth="3.6" strokeLinecap="round" /></g>],
  ["Node.js", <g key="n"><polygon points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14" fill="#3c873a" /><text y="8" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontWeight="700" fontSize="22" fill="#fff">N</text></g>],
  ["Python", <g key="p"><rect x="-25" y="-26" width="31" height="30" rx="12" fill="#3776ab" /><rect x="-6" y="-4" width="31" height="30" rx="12" fill="#ffd43b" /><circle cx="-14" cy="-17" r="3" fill="#fff" /><circle cx="14" cy="17" r="3" fill="#fff" /></g>],
  ["C#", <g key="c"><polygon points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14" fill="#68217a" /><text y="8" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontWeight="700" fontSize="20" fill="#fff">C#</text></g>],
  ["SQL Server", <g key="s"><path d="M-20 -14 V14 A20 7 0 0 0 20 14 V-14" fill="#cc2927" /><ellipse cy="-14" rx="20" ry="7" fill="#e8625f" /><path d="M-20 -2 A20 7 0 0 0 20 -2 M-20 9 A20 7 0 0 0 20 9" fill="none" stroke="#efe6cf" strokeWidth="1.6" /></g>],
  ["Next.js", <g key="x"><circle r="26" fill="#111" /><text y="9" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontWeight="700" fontSize="28" fill="#fff">N</text></g>],
];

// Round table: "Table of Contents" in the centre, one plate per skill around it
const SkillsTable = () => (
  <div className="tbl">
    <svg viewBox="-300 -300 600 600" role="img" aria-label={"Table of contents. Round dinner table with plates of my skills: " + PLATES.map((p) => p[0]).join(", ")}>
      <defs>
        <radialGradient id="tw" cx="50%" cy="40%" r="65%"><stop offset="0" stopColor="#3b2417" /><stop offset=".7" stopColor="#1d120b" /><stop offset="1" stopColor="#0c0705" /></radialGradient>
        <radialGradient id="tc" cx="50%" cy="35%" r="75%"><stop offset="0" stopColor="#c9482b" /><stop offset=".6" stopColor="#9b2d19" /><stop offset="1" stopColor="#5a160b" /></radialGradient>
        <radialGradient id="tp" cx="36%" cy="30%" r="75%"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#e6dbc0" /></radialGradient>
        <radialGradient id="tk" cx="50%" cy="35%" r="75%"><stop offset="0" stopColor="#262220" /><stop offset="1" stopColor="#0a0908" /></radialGradient>
        <filter id="ps" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000" floodOpacity=".45" /></filter>
      </defs>

      <circle r="292" fill="url(#tw)" />
      <circle r="291" fill="none" stroke="#c9a55c" strokeOpacity=".35" />
      <circle r="278" fill="url(#tc)" />
      <circle r="270" fill="none" stroke="#d8b66a" strokeOpacity=".55" strokeWidth="1" />
      <circle r="262" fill="none" stroke="#efe6cf" strokeOpacity=".35" strokeWidth="1.2" strokeDasharray="1 7" strokeLinecap="round" />

      <g className="tbl-spin">
        {PLATES.map(([name, logo], i) => {
          const deg = -90 + i * (360 / PLATES.length);
          const a = (deg * Math.PI) / 180;
          return (
            <g key={name} transform={`translate(${(Math.cos(a) * 196).toFixed(2)} ${(Math.sin(a) * 196).toFixed(2)})`}>
              <g transform={`rotate(${deg - 90})`} fill="none" stroke="#f0e3bf" strokeOpacity=".6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M-72 -34 v16 q0 8 6 8 q6 0 6 -8 v-16 M-66 -34 v24 M-66 -2 v36" transform="translate(-4 0)" />
                <path d="M70 -34 q9 10 5 36 h-5 z M70 2 v32" fill="#f0e3bf" fillOpacity=".18" />
              </g>
              <g className="tbl-plate">
                <title>{name}</title>
                <circle r="54" fill="url(#tp)" filter="url(#ps)" />
                <circle r="54" fill="none" stroke="#c9a55c" strokeOpacity=".8" strokeWidth="1.2" />
                <circle r="47" fill="none" stroke="#111" strokeOpacity=".12" />
                <circle r="41" fill="none" stroke="#c9a55c" strokeOpacity=".5" strokeWidth=".8" strokeDasharray="1 3" />
                <g transform="translate(0 -7) scale(.68)">{logo}</g>
                <text className="tbl-l" y="31" textAnchor="middle" fontSize="7.5">{name}</text>
              </g>
            </g>
          );
        })}
      </g>

      <circle r="132" fill="url(#tk)" filter="url(#ps)" />
      <circle r="124" fill="none" stroke="#d8b66a" strokeOpacity=".8" strokeWidth="1.4" />
      <circle r="117" fill="none" stroke="#efe6cf" strokeOpacity=".25" strokeWidth="1" />
      <text className="tbl-it" textAnchor="middle" y="-10" fontSize="46">Table of</text>
      <text className="tbl-t" textAnchor="middle" y="38" fontSize="31">Contents</text>
      <line x1="-26" x2="26" y1="62" y2="62" stroke="#d8b66a" strokeOpacity=".7" />
      <text className="tbl-s" textAnchor="middle" y="86" fontSize="9">Pick a course</text>
    </svg>
  </div>
);

// Company heading followed by a slider of that company's projects
const ProjectSlider = ({ items }) => {
  const [i, setI] = useState(0);
  const n = items.length;
  const go = (d) => setI((v) => (v + d + n) % n);
  return (
    <div className="wk">
      <div className="wk-head"><span>Projects</span><span>{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span></div>
      <div className="wk-view">
        <div className="wk-track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {items.map((w, k) => (
            <article className="wk-slide" key={w.t} aria-hidden={k !== i}>
              <div className="wk-meta"><small>Project {String(k + 1).padStart(2, "0")}</small><h3>{w.t}</h3></div>
              <div className="wk-body">
                <p>{w.d}</p>
                <small className="up">Latest update</small>
                <p>{w.up}</p>
                <ul>{w.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                {w.link && (
                  <a
                    className="wk-link"
                    href={w.link}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={k === i ? 0 : -1}
                    data-cursor
                    aria-label={`Visit ${w.t} (opens in a new tab)`}
                    style={{ display: "inline-block", marginTop: "1rem", textDecoration: "underline", textUnderlineOffset: "4px" }}
                  >
                    Visit live ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
      {n > 1 && (
        <div className="wk-nav">
          <div className="wk-dots">{items.map((w, k) => <button type="button" key={w.t} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={`Show project ${k + 1}`} data-cursor />)}</div>
          <div className="wk-arrows">
            <button type="button" onClick={() => go(-1)} aria-label="Previous project" data-cursor>←</button>
            <button type="button" onClick={() => go(1)} aria-label="Next project" data-cursor>→</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default function Page() {
  const root = useRef();
  const load = useRef();
  const intro = useRef();
  const fx = useRef();
  const head = useRef();
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [discDocked, setDiscDocked] = useState(false);
  const [lightOn, setLightOn] = useState(false);

  // Scroll progress --p: 0 = small cover with CD inside, 1 = full cover with CD docked
  useEffect(() => {
    let target = 0, current = 0, raf = 0;
    const smooth = (x) => x * x * (3 - 2 * x);

    const tick = () => {
      const d = target - current;
      if (Math.abs(d) < 0.0005) { current = target; raf = 0; }
      else { current += d * 0.08; raf = requestAnimationFrame(tick); }

      const el = root.current;
      el?.style.setProperty("--p", current.toFixed(4));

      // The CD runs on a faster curve: slides out to the right, then drops to the corner
      const t = Math.min(1, current / 0.45);
      el?.style.setProperty("--pdx", (1 - Math.pow(1 - t, 3)).toFixed(4));
      el?.style.setProperty("--pdy", smooth(Math.min(1, Math.max(0, (t - 0.2) / 0.8))).toFixed(4));
      el?.style.setProperty("--pds", smooth(t).toFixed(4));
    };

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > 40) setDiscDocked(true);
      if (!ready) return;
      // One-way: scrolling back up never reverses the cover or the CD
      target = Math.max(target, Math.min(1, Math.max(0, y / Math.max(320, window.innerHeight * 0.65))));
      if (!raf) raf = requestAnimationFrame(tick);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [ready]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const cnt = { n: 0 };
      const nEl = load.current.querySelector(".n");
      const bar = load.current.querySelector(".bar");

      // Count to 100%, then slide the loader away
      gsap.timeline()
        .to(cnt, {
          n: 100, duration: reduce ? 0.2 : 2.2, ease: "power2.inOut",
          onUpdate: () => { nEl.textContent = Math.round(cnt.n) + "%"; bar.style.width = cnt.n + "%"; },
        })
        .to(load.current, { yPercent: -100, duration: 0.9, ease: "power4.inOut" })
        .call(() => setLoaded(true));

      // Cover reveal, played when Play is pressed
      intro.current = gsap.timeline({ paused: true })
        .from(".cv-top span, .cv-bot span, .cv-name", { opacity: 0, y: 14, stagger: 0.06, duration: 0.8, ease: "power4.out" });

      if (reduce) return;

      gsap.utils.toArray(".rv").forEach((el) =>
        gsap.from(el, { yPercent: 110, rotate: 4, duration: 1, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 90%" } }));

      gsap.utils.toArray(".job").forEach((el) => {
        gsap.from(el, { opacity: 0, y: 60, scrollTrigger: { trigger: el, start: "top 85%", end: "top 55%", scrub: true } });
        gsap.from(el.querySelectorAll("li"), { opacity: 0, x: 30, stagger: 0.1, scrollTrigger: { trigger: el, start: "top 75%" } });
      });

      gsap.utils.toArray(".co-block").forEach((el) =>
        gsap.from(el, { opacity: 0, y: 50, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } }));

      gsap.from(".about-img", { opacity: 0, duration: 1.6, ease: "power3.out", scrollTrigger: { trigger: "#about", start: "top 80%" } });
      gsap.from(".tbl", { scale: 0.7, rotate: -30, opacity: 0, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: ".tbl", start: "top 85%" } });
      gsap.to(".marq div", { xPercent: -50, ease: "none", scrollTrigger: { trigger: ".marq", scrub: 1, start: "top bottom", end: "bottom top" } });
    }, root);

    return () => ctx.revert();
  }, []);

  // Lock scrolling until Play is pressed
  useEffect(() => {
    document.body.style.overflow = ready ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [ready]);

  // Fuse flicker. While the light is on, every 6-13 s the lamp misbehaves.
  // A step pattern sets a target level; a per-frame filament model chases it (slow to cool, quick to heat),
  // and three CSS variables are derived from the result:
  //   --fuse  darkness 0..1        (blacks out the room, dims the lamp glow and the header glow)
  //   --ember orange cast, peaks halfway down, like a filament going red as it cools
  //   --flash brief overbright pop when the filament catches again
  useEffect(() => {
    const fxEl = fx.current, headEl = head.current;
    if (!lightOn || !fxEl || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cur = 0, target = 0, last = 0, raf = 0, running = false;
    const timers = [];

    const paint = (v) => {
      const dark = Math.max(0, v);
      const vars = {
        "--fuse": dark,
        "--flash": Math.max(0, -v),
        "--ember": Math.sin(Math.PI * Math.min(1, dark)),
      };
      [fxEl, headEl].forEach((el) => {
        if (el) Object.entries(vars).forEach(([k, x]) => el.style.setProperty(k, x.toFixed(3)));
      });
    };

    const frame = (now) => {
      const dt = Math.min(64, last ? now - last : 16);
      last = now;
      cur += (target - cur) * (1 - Math.exp(-dt / (target > cur ? 45 : 14)));
      if (!running && Math.abs(cur) < 0.003) { cur = 0; paint(0); raf = 0; last = 0; return; }
      paint(cur);
      raf = requestAnimationFrame(frame);
    };

    const play = (steps) => {
      running = true;
      let t = 0;
      steps.forEach(([level, ms]) => {
        timers.push(setTimeout(() => { target = level; }, t));
        t += ms * (0.8 + Math.random() * 0.4);
      });
      timers.push(setTimeout(() => { target = 0; running = false; }, t));
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const schedule = () => {
      timers.push(setTimeout(() => {
        play(FUSE_PATTERNS[FUSE_PICK[Math.floor(Math.random() * FUSE_PICK.length)]]);
        schedule();
      }, 6000 + Math.random() * 7000));
    };

    schedule();
    return () => { timers.forEach(clearTimeout); cancelAnimationFrame(raf); paint(0); };
  }, [lightOn]);

  const enter = () => {
    if (ready) return;
    setReady(true);
    intro.current?.play();
  };

  return (
    <main ref={root} className={scrolled && lightOn ? "night" : ""}>
      <Cursor />
      <div className="loader" ref={load}>
        <div className="n disp">0%</div>
        <div className="bar" />
      </div>

      <header ref={head} className={`cover-header ${scrolled ? "show" : ""} ${scrolled && lightOn ? "lit" : ""}`}>
        <a href="#" className="logo disp" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}><span>.</span>SAI</a>

        <div className="header-right">
          <div className="header-meta"><span>Software Developer</span><span>Technology Consultant</span></div>
          <a href="/cv.pdf" download className="cv-btn" data-cursor>Download CV <span aria-hidden="true">↓</span></a>
          <button type="button" role="switch" aria-checked={lightOn} className={`sw ${lightOn ? "on" : ""}`} onClick={() => setLightOn((v) => !v)} aria-label="Room light" title={lightOn ? "Light off" : "Light on"}>
            <span className="sw-knob" />
          </button>
        </div>
      </header>

      <section className="hero dark">
        <div className={`album-cover ${loaded ? "is-loaded" : ""}`}>
          {/* Cloud tiles overlap and cross-fade into each other: one continuous sky, no seam */}
          <div className="clouds-wrap" aria-hidden="true">
            <div className="clouds-track">
              {CLOUD_TILES.map((flip, k) => (
                <div className={`cl ${flip ? "flip" : ""}`} key={k}>
                  <img src="/images/clouds.png" alt="" draggable="false" />
                </div>
              ))}
            </div>
          </div>
          <div className="cv-blend" aria-hidden="true" />
          <div className="grain" aria-hidden="true" />

          <div className={`cv-content ${ready ? "is-open" : ""}`}>
            <div className="cv-top"><span>Portfolio</span><span>2026</span></div>
            <div className="cv-mid"><h1 className="cv-name"><span className="cv-dot">.</span>Sai Raj</h1></div>
            <div className="cv-bot"><span>Software Developer</span><span>Technology Consultant</span><span>Noida, IN</span></div>
          </div>

          {!ready && (
            <div className={`play-wrap ${loaded ? "is-visible" : ""}`}>
              <button type="button" className="play" data-cursor autoFocus={loaded} onClick={enter} aria-label="Play">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg>
              </button>
              <span className="play-label">Press play</span>
            </div>
          )}
        </div>
      </section>

      <div className="marq"><div>.Next.js .React .C# .NET Core .Python .SQL Server .AWS .Node.js .Docker .Next.js .React .C# .NET Core .Python .SQL Server .AWS .Node.js .Docker </div></div>

      <section className="toc">
        <h2 className="sr">Table of contents</h2>
        <div className="toc-left"><SkillsTable /></div>
        <ol>{TOC.map((t, i) => <li key={t} data-cursor onClick={() => document.getElementById(IDS[i])?.scrollIntoView({ behavior: "smooth" })}><span>{t}</span><span>0{i + 1}</span></li>)}</ol>
      </section>

      <section id="about" className="about dark">
        <div className="about-bg" aria-hidden="true">
          <img className="about-fill" src={ABOUT_IMG} alt="" draggable="false" />
          <img className="about-img" src={ABOUT_IMG} alt="" draggable="false" />
        </div>
        <div className="about-inner">
          <div className="about-kicker"><span>01</span><i /><span>Profile</span></div>
          <h2 className="about-h">
            <span className="rv">
              <span className="about-h-dot">.</span>About <em className="about-h-em">me</em>
            </span>
          </h2>
          <div className="about-copy">
            <p className="lead">Full stack software developer and techno-functional IT consultant with 2+ years of experience building enterprise web applications, CRM &amp; HR platforms, ITSM helpdesks, and manufacturing dashboards.</p>
            <p className="about-sub">I work from requirements gathering and REST API integration to database optimization and stakeholder collaboration, shipping practical systems across telecom and manufacturing.</p>
            <div className="about-sig">
              <b>Sai Raj</b>
              <span>Noida, India · Software Developer &amp; Consultant</span>
            </div>
          </div>
        </div>
      </section>

      <section id="exp">
        <Title>Experience</Title>
        {JOBS.map((j) => (
          <div className="job" key={j.role + j.when}>
            <div><h3>{j.role}</h3><small>{j.co}</small><small>{j.when}</small></div>
            <ul>{j.pts.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
      </section>

      <section id="works" className="dark">
        <Title>Works</Title>
        {[...new Set(WORKS.map((w) => w.co))].map((co) => {
          const items = WORKS.filter((w) => w.co === co);
          return (
            <div className="co-block" key={co}>
              <div className="co-head"><h3>{co}</h3><span>{String(items.length).padStart(2, "0")} {items.length === 1 ? "project" : "projects"}</span></div>
              <ProjectSlider items={items} />
            </div>
          );
        })}
      </section>

      <section id="edu" className="red">
        <Title>Education</Title>
        <div className="edu"><h3>Bachelor of Technology in Computer Science</h3><p>Galgotia College of Engineering and Technology, Noida</p><p>Aug 2019 – May 2023</p></div>
      </section>

      <section id="skills">
        <Title>Skills</Title>
        <div className="skills">
          <div className="sk"><div className="sk-track">{[...SKILLS, ...SKILLS].map(([k, v], idx) => <div className="sk-item" key={k + idx}><b>{k}</b>{v}</div>)}</div></div>
          <div className="stats">
            <div style={{ height: "40%" }}>80%<span>faster ticket handling</span></div>
            <div style={{ height: "70%" }}>70+<span>CRM users</span></div>
            <div style={{ height: "100%", background: "var(--red)", color: "var(--ink)" }}>2+<span>years building</span></div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact dark">
        <Title>Contact Me</Title>
        <a href="mailto:sairajpandiya@gmail.com">sairajpandiya@gmail.com</a>
        <a href="tel:+918887749394">+91 88877 49394</a>
        <a href="https://linkedin.com/in/sairaj05" target="_blank" rel="noreferrer">linkedin.com/in/sairaj05</a>
      </section>

      <footer className="foot">
        <div className="foot-clouds" aria-hidden="true"><img src="/images/clouds.png" alt="" draggable="false" /></div>
        <div className="foot-grain" aria-hidden="true" />
        <div className="foot-inner">
          <div className="foot-top"><span>Portfolio</span><span>2026</span></div>
          <div className="foot-main">
            <h2 className="foot-name">Thank <em>you</em></h2>
            <div className="foot-links">
              <small>Connect</small>
              <div className="foot-icons">
                <a href="https://linkedin.com/in/sairaj05" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn" data-cursor><IconIn /></a>
                <a href="mailto:sairajpandiya@gmail.com" aria-label="Email" title="Email" data-cursor><IconMail /></a>
                <a href="tel:+918887749394" aria-label="Call" title="Call" data-cursor><IconPhone /></a>
                <a href="/cv.pdf" download className="ico-cv" aria-label="Download CV" title="Download CV" data-cursor><IconCv /></a>
              </div>
            </div>
          </div>
          <div className="foot-bot">
            <span>Software Developer</span>
            <span>Technology Consultant</span>
            <span>Noida, IN</span>
          </div>
        </div>
      </footer>

      {/* Room light. --beat comes from the Player (bass hits); --fuse, --ember and --flash from the flicker effect above.
          Layers, bottom to top: vignette, warm glow, ember cast, restore flash, beat dip, blackout. */}
      <div ref={fx} className={`lightfx ${scrolled && lightOn ? "on" : ""}`} data-beat aria-hidden="true">
        <div className="lfx-room" />
        <div className="lfx-glow" />
        <div className="lfx-ember" />
        <div className="lfx-flash" />
        <div className="lfx-dimb" />
        <div className="lfx-blink" />
      </div>

      <Player ready={ready} docked={discDocked} />
    </main>
  );
}
