import React, { useState } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./style.css";
const G = [
    "Check eligibility",
    "Your qualification and work experience against the authority's rules.",
  ],
  V = [
    "Document verification",
    "Primary source verification of your certificates and experience.",
  ],
  E = ["Exam preparation", "Coaching for the licensing exam."],
  L = [
    "Exam & licence",
    "Pass the exam and complete licensing with the authority.",
  ];
const C = [
  ["Dubai", "UAE", "DHA", "Dubai Health Authority", [G, V, E, L]],
  [
    "Abu Dhabi",
    "UAE",
    "DOH",
    "Department of Health, Abu Dhabi (formerly HAAD)",
    [G, V, E, L],
  ],
  [
    "Other Emirates",
    "UAE",
    "MOHAP",
    "Ministry of Health and Prevention",
    [G, V, E, L],
  ],
  [
    "Saudi Arabia",
    "KSA",
    "SCFHS",
    "Saudi Commission for Health Specialties",
    [
      G,
      V,
      E,
      [
        "Exam & classification",
        "Pass the exam and complete professional classification.",
      ],
    ],
  ],
  [
    "Qatar",
    "QA",
    "DHP",
    "Department of Healthcare Professions (formerly QCHP)",
    [G, V, E, L],
  ],
  ["Oman", "OM", "OMSB", "Oman Medical Specialty Board", [G, V, E, L]],
  ["Kuwait", "KW", "MOH", "Ministry of Health, Kuwait", [G, V, E, L]],
  [
    "Bahrain",
    "BH",
    "NHRA",
    "National Health Regulatory Authority",
    [G, V, E, L],
  ],
  [
    "United States",
    "USA",
    "NCLEX-RN",
    "Licensing exam for registered nurses, through a US state board of nursing",
    [
      [
        "Credential evaluation",
        "Your nursing education evaluated for the state board.",
      ],
      [
        "Board application",
        "Apply to a state board of nursing and register for the exam.",
      ],
      ["NCLEX preparation", "Coaching for the NCLEX-RN exam."],
      ["Exam & licence", "Pass the NCLEX and receive your state licence."],
    ],
  ],
  [
    "United Kingdom",
    "UK",
    "NMC",
    "Nursing and Midwifery Council",
    [
      [
        "Overseas application",
        "Get guidance on qualification checks and documentation.",
      ],
      [
        "Language evidence",
        "Prepare for the OET or applicable English language requirements.",
      ],
      ["CBT", "Prepare for the computer-based nursing test."],
      ["OSCE", "Prepare for the practical assessment in the UK."],
    ],
  ],
  [
    "Australia / New Zealand",
    "AU / NZ",
    "OPRA",
    "Overseas Pharmacist Readiness Assessment",
    [
      [
        "Check your pathway",
        "Confirm eligibility and the English requirements for your destination.",
      ],
      ["OPRA coaching", "Prepare for registration as an overseas pharmacist."],
      [
        "Registration",
        "Check the remaining requirements with your pharmacy regulator.",
      ],
    ],
  ],
  [
    "Canada",
    "CA",
    "PEBC",
    "Pharmacy Examining Board of Canada",
    [
      ["Qualification evaluation", "Have your pharmacy credentials assessed."],
      ["Exam preparation", "Prepare for the applicable PEBC exams."],
      [
        "Certification",
        "Confirm provincial licensing requirements for practice.",
      ],
    ],
  ],
];
const email = "mednovahealthcares@gmail.com";
function compose(subject = "", body = "") {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: email, su: subject, body });
  return "https://mail.google.com/mail/?" + params;
}

function Navigation({ onNavigate }) {
  return (
      <nav aria-label="Main" onClick={onNavigate}>
        <a href="#top">
          <span>01</span>Home
        </a>
        <a href="#services">
          <span>02</span>Services
        </a>
        <a href="#recruitment">
          <span>03</span>HR Recruitment
        </a>
        <a href="#country">
          <span>04</span>More
        </a>
        <a href="#visit">
          <span>05</span>Contact Us
        </a>
      </nav>
  );
}

function Sidebar() {
  return (
    <aside className="side">
      <a className="logo" href="#top">
        <i>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </i>
        <span>
          <b>Mednova Healthcares</b>
          <small>Hyderabad, India</small>
        </span>
      </a>
      <Navigation />
      <div className="box">
        <small>Enquiries</small>
        <a className="ph" href={compose()} target="_blank" rel="noopener noreferrer">
          Email Mednova
        </a>
        <span className="live" id="live">
          <i></i>
          <span id="lt">Online and offline coaching</span>
        </span>
      </div>
    </aside>
  );
}
function Hero() {
  return (
    <section className="hero">
      <div>
        <span className="chip">
          For nurses, pharmacists &amp; allied health professionals
        </span>
        <h1>
          Your healthcare career abroad, <em>step by step.</em>
        </h1>
        <p>
          Prepare for DHA, HAAD, UAE MOH, Prometric, NCLEX-RN, OPRA and PEBC
          with Mednova Healthcares. Get support with exam registration,
          credential verification and DataFlow.
        </p>
        <div className="cta">
          <a className="btn" href="#counselling">
            Request counselling
          </a>
          <a className="btn o" href="#country">
            Which exam do I need?
          </a>
        </div>
      </div>
      <div className="who">
        <div>
          <b>Gulf, UK &amp; more</b>
          <span>Licensing exam coaching for healthcare professionals</span>
        </div>
        <div>
          <b>Online &amp; offline</b>
          <span>Coaching, mock tests and practice questions</span>
        </div>
        <div>
          <b>DataFlow</b>
          <span>Document verification and exam scheduling support</span>
        </div>
      </div>
    </section>
  );
}
function Services() {
  return (
    <section className="s" id="services">
      <span className="k">What we help with</span>
      <h2>Coaching plus procedures</h2>
      <p className="sub">
        Mednova provides coaching, exam registration and credential verification
        support for healthcare professionals.
      </p>
      <div className="svc">
        <div>
          <div className="ic">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z" />
            </svg>
          </div>
          <h3>Prometric exam coaching</h3>
          <p>
            DHA, HAAD, UAE MOH and Saudi, Qatar and Oman Prometric coaching with
            computer-based practice, mock tests and MCQ resources. Ask about
            regular and crash courses.
          </p>
        </div>
        <div>
          <div className="ic">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
          </div>
          <h3>NCLEX preparation</h3>
          <p>
            NCLEX-RN online classes with an initial assessment, topic tests,
            answer explanations and comprehensive practice. Ask about exam
            eligibility and US visa screening support.
          </p>
        </div>
        <div>
          <div className="ic">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6M8 13h8M8 17h5" />
            </svg>
          </div>
          <h3>Exam registration &amp; DataFlow</h3>
          <p>
            Support with exam scheduling, credentialing and primary source
            verification for the UAE, Saudi Arabia, Qatar, Oman and Bahrain. Ask
            which qualification, registration and experience documents apply to
            you.
          </p>
        </div>
        <div>
          <div className="ic">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
            </svg>
          </div>
          <h3>NMC CBT &amp; OSCE</h3>
          <p>
            UK nursing registration support, including CBT coaching, OSCE
            preparation, document guidance and English language preparation.
          </p>
        </div>
        <div>
          <div className="ic">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <rect x="3" y="8" width="18" height="12" rx="2" />
              <path d="M12 11v6M9 14h6M8 8V6a4 4 0 0 1 8 0v2" />
            </svg>
          </div>
          <h3>OPRA &amp; PEBC</h3>
          <p>
            OPRA preparation for overseas pharmacists pursuing registration in
            Australia or New Zealand, with a four- to six-month course. PEBC
            exam guidance for pharmacists pursuing Canadian certification.
          </p>
        </div>
        <div>
          <div className="ic">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <h3>Language training</h3>
          <p>
            OET, IELTS, PTE and German language training. OET practice uses
            healthcare scenarios to build the English skills used at work.
          </p>
        </div>
      </div>
    </section>
  );
}
function Recruitment() {
  return (
    <section className="s" id="recruitment">
      <span className="k">HR Recruitment</span>
      <h2>Healthcare recruitment enquiries</h2>
      <p className="sub">
        Contact the Mednova team to discuss healthcare recruitment and share
        your profession and preferred destination.
      </p>
      <a
        className="btn"
        href="#recruitment-enquiry"
      >
        Contact recruitment
      </a>
    </section>
  );
}
function Finder() {
  const [ci, setIndex] = useState(0);
  const c = C[ci];
  return (
    <section className="s" id="country">
      <span className="k">Country &amp; exam finder</span>
      <h2>Where do you want to work?</h2>
      <p className="sub">
        Pick a destination to see the licensing authority and the usual path for
        healthcare professionals.
      </p>
      <div className="finder">
        <div className="clist" role="tablist" id="clist">
          {C.map(([name, region], i) => (
            <button
              key={name}
              role="tab"
              id={"ct" + i}
              aria-selected={i === ci}
              aria-controls="cres"
              data-i={i}
              onClick={(e) => {
                setIndex(i);
                e.currentTarget.focus();
                if (matchMedia("(max-width: 860px)").matches) {
                  document.getElementById("cres").scrollIntoView({ block: "start" });
                }
              }}
            >
              {name}
              <span>{region}</span>
            </button>
          ))}
        </div>
        <div
          key={ci}
          className="cres"
          role="tabpanel"
          id="cres"
          aria-live="polite"
          aria-labelledby={"ct" + ci}
        >
          <small>{c[0]} · licensing authority</small>
          <h3>{c[2]}</h3>
          <p className="full">{c[3]}</p>
          <ol className="steps">
            {c[4].map(([title, detail]) => (
              <li key={title}>
                <div>
                  <b>{title}</b>
                  <span>{detail}</span>
                </div>
              </li>
            ))}
          </ol>
          <a className="btn" href="#counselling">
            Get guidance for {c[0]}
          </a>
        </div>
      </div>
      <p className="note">
        General guide only. Licensing rules, experience requirements and exam
        providers change, so always confirm the current requirements with the
        authority. We can help you check.
      </p>
    </section>
  );
}
function Contact() {
  const [recruitment, setRecruitment] = useState(false);
  React.useEffect(() => {
    function update() {
      setRecruitment(location.hash === "#recruitment-enquiry");
    }
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  function submit(e) {
    e.preventDefault();
    const $ = (id) => e.currentTarget.elements.namedItem(id);
    const subject = recruitment ? "HR Recruitment Enquiry" : "Counselling enquiry";
    const purpose = recruitment ? "recruitment opportunities" : "guidance";
    const body = `Hi, I'm ${$("nm").value}, a ${$("pr").value.toLowerCase()}. I'd like ${purpose} for ${$("ds").value}.`;
    window.open(compose(subject, body), "_blank", "noopener,noreferrer");
  }
  return (
    <section className="s" id="visit" style={{ border: "0" }}>
      <span className="k">Visit &amp; contact</span>
      <h2 style={{ marginBottom: "26px" }}>Talk to us before you decide</h2>
      <div className="split">
        <div className="panel">
          <h3 style={{ marginBottom: "6px" }}>Mednova Healthcares</h3>
          <address>Hyderabad, Telangana, India</address>
          <div className="map">
            <iframe
              title="Map of Hyderabad"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Hyderabad,Telangana&z=11&output=embed"
            ></iframe>
          </div>
          <div className="hrs" style={{ marginTop: "12px" }}>
            <div>
              <span>Learning options</span>
              <b>Online &amp; offline</b>
            </div>
            <div>
              <span>Email</span>
              <a
                href={compose()} target="_blank" rel="noopener noreferrer"
                style={{
                  fontWeight: "700",
                  color: "var(--teal2)",
                  textDecoration: "none",
                }}
              >
                mednovahealthcares@gmail.com
              </a>
            </div>
          </div>
        </div>
        <div className="panel enquiry" id="recruitment-enquiry">
          <h3 id="counselling">{recruitment ? "HR Recruitment Enquiry" : "Request counselling"}</h3>
          <p style={{ color: "var(--mute)", margin: "6px 0 0" }}>
            Share your profession and destination with the Mednova team.
          </p>
          <form id="f" onSubmit={submit}>
            <input
              id="nm"
              required
              autoComplete="name"
              placeholder="Your name"
              aria-label="Your name"
            />
            <select id="pr" aria-label="Profession">
              <option>Nurse</option>
              <option>Pharmacist</option>
              <option>Other healthcare professional</option>
            </select>
            <select id="ds" aria-label="Destination">
              {C.map(([name, , exam]) => (
                <option key={name}>
                  {name} ({exam})
                </option>
              ))}
            </select>
            <button className="btn" type="submit">
              Open enquiry in Gmail
            </button>
          </form>
        </div>
      </div>
      <footer>
        <span>© Mednova Healthcares · Hyderabad, India</span>
      </footer>
    </section>
  );
}
function QuickActions() {
  return (
    <nav className="mbar" aria-label="Quick actions">
      <a href={compose()} target="_blank" rel="noopener noreferrer">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        >
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
        </svg>
        Email
      </a>
      <a href="#visit">
        <svg viewBox="0 0 24 24" fill="#25d366">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
        </svg>
        Contact
      </a>
      <a className="go" href="#counselling">
        Counselling
      </a>
    </nav>
  );
}
function App() {
  React.useEffect(() => {
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let nextCard = 0;
    const observer = new IntersectionObserver(entries => {
      const now = performance.now();
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (entry.target.matches(".svc > div")) {
          const delay = Math.min(550, Math.max(0, nextCard - now));
          entry.target.style.setProperty("--card-delay", delay + "ms");
          nextCard = now + delay + 110;
        }
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".s .k, .s h2, .s .sub, .svc > div, .finder, .panel, #recruitment .btn")
      .forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  const [open, setOpen] = useState(false);
  const menu = React.useRef(null);
  function closeMenu() {
    setOpen(false);
  }
  return (
    <>
      <div className="demo">
        Online and offline coaching · Exam registration · DataFlow
      </div>

      <div className="mtop" onKeyDown={event => {
        if (event.key === "Escape") {
          closeMenu();
          menu.current.focus();
        }
      }} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}>
        <a className="logo" href="#top">
          <i>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </i>
          <b>Mednova Healthcares</b>
        </a>
        <button className="btn" ref={menu} aria-expanded={open} aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <div id="mobile-menu" hidden={!open}>
          <Navigation onNavigate={closeMenu} />
        </div>
      </div>

      <div className="layout">
        <Sidebar />
        <main id="top">
          <Hero />
          <Services />
          <Recruitment />
          <Finder />
          <Contact />
        </main>
      </div>
      <QuickActions />
    </>
  );
}
export function renderPage() {
  return <App />;
}

if (!import.meta.env.SSR) {
  const root = document.getElementById("root");
  if (root.hasChildNodes()) hydrateRoot(root, <App />);
  else createRoot(root).render(<App />);
}
