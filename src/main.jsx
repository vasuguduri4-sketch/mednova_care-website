import { CredentialDetail, credentialPage, Credentials, ServiceMenu } from "./Credentials.jsx";
import { exams, examPath } from "./exams.js";
export { examPages } from "./ExamPage.jsx";
import { Appointment } from "./Appointment.jsx";
import { CoursePage, MapView, Tools, slugs } from "./student.jsx";
import { guides, courses } from "./guides.js";
import React, { useState } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./style.css";
import "./studio.css";
const G = [
    "Check eligibility",
    "Your qualification and work experience against the authority's rules.",
  ],
  V = [
    "Document verification",
    "Primary source verification of your certificates and experience.",
  ],
  E = [
    "Exam preparation",
    "Check whether an assessment applies and prepare for the relevant exam.",
  ],
  L = [
    "Exam & licence",
    "Complete any required assessment and confirm licensing steps with the authority.",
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
        "Complete any required assessment and apply for classification.",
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
      [
        "Exam & licence",
        "After the NCLEX, confirm any remaining requirements with your state board.",
      ],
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
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: email,
    su: subject,
    body,
  });
  return "https://mail.google.com/mail/?" + params;
}

function Navigation({ onNavigate }) {
  return (
    <nav aria-label="Main" onClick={(event) => { if (event.target.closest("a")) onNavigate?.(); }}>
      <a href="#top">Home</a>
      <a href="#services">Services</a>
      <ServiceMenu type="verification" />
      <ServiceMenu type="attestation" />
      <a href="#recruitment">HR Recruitment</a>
      <a href="#visit">Contact</a>
      <ServiceMenu type="hospital" />
    </nav>
  );
}

function Header() {
  return (
    <header className="desktop">
      <a className="logo" href="#top">
        <i>✚</i>
        <b>
          Mednova<small>Healthcares</small>
        </b>
      </a>
      <Navigation />
      <a className="btn" href="#counselling">
        Request counselling ↗
      </a>
    </header>
  );
}
function Hero({ choose }) {
  return (
    <>
      <section className="intro">
        <div className="portrait" aria-hidden="true" />
        <div className="copy">
          <div className="eyebrow">International licensing • Hyderabad</div>
          <h1>
            Take your skills
            <br />
            <em>across borders.</em>
          </h1>
          <p>
            Healthcare exam coaching for nurses, pharmacists and allied health
            professionals. Study online or in Hyderabad, with support from
            registration to exam day.
          </p>
          <div className="actions">
            <a className="btn" href="#check">
              Find my exam <span>→</span>
            </a>
            <a href="#services" className="btn o">
              Explore courses
            </a>
          </div>
        </div>
        <a className="ticket" href="#mock">
          <b>▷</b>
          <span>
            <strong>Try a free mock test</strong>
            <small>8 questions · 5 minutes</small>
          </span>
          ↗
        </a>
      </section>
      <div className="routes">
        <strong>Popular destinations</strong>
        {[
          [0, "🇦🇪", "Dubai"],
          [3, "🇸🇦", "Saudi Arabia"],
          [C.length - 3, "🇬🇧", "UK"],
          [C.length - 4, "🇺🇸", "USA"],
          [C.length - 1, "🇨🇦", "Canada"],
        ].map(([i, flag, label]) => (
          <a key={label} href="#country" onClick={() => choose(i)}>
            <span>{flag}</span>
            {label}
          </a>
        ))}
        <a href="#country">View all ↗</a>
      </div>
    </>
  );
}
function Questions() {
  return (
    <section className="s faq" id="questions">
      <span className="k">Before you enrol</span>
      <h2>Common questions</h2>
      {[
        [
          "Where do I find fees and batch dates?",
          "Select a service in the counselling form and ask for the next available batch, class format and fee breakdown. Check exam and verification charges separately.",
        ],
        [
          "What does DataFlow verify?",
          "Primary source verification checks information with the organisations that issued your records. Your regulator decides which records need verification.",
        ],
        [
          "Can I attend classes online?",
          "Yes. Mednova offers online coaching and classroom sessions in Hyderabad. Ask the team for timings for your exam.",
        ],
        [
          "How long are the DHA and MOH courses?",
          "The DHA and MOH crash courses run for 15 to 20 days. Regular MOH coaching takes 30 to 45 working days. Confirm the next batch dates with Mednova.",
        ],
        [
          "What can I practise before the exam?",
          "DHA and MOH preparation includes computer-based mock tests, online practice questions and multiple-choice reference books.",
        ],
        [
          "What should I share for counselling?",
          "Start with your profession and preferred destination. In the email, you can add your qualification, experience and the exam you are considering.",
        ],
        [
          "Does coaching guarantee a licence or a job?",
          "No. Licensing authorities assess applications and employers make hiring decisions. Recruitment enquiries are handled separately.",
        ],
      ].map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
function CourseInfo({ index, selectCourse }) {
  const [name, question, answer] = courses[index];
  return (
    <>
      <a className="more" href={"#program-" + slugs[index]}>
        View {name} <span>↗</span>
      </a>
      <details className="course-info">
        <summary>{question}</summary>
        <p>{answer}</p>
        <a href="#counselling" onClick={() => selectCourse(name, index)}>
          Ask about {name} →
        </a>
      </details>
    </>
  );
}

function Preparation() {
  const items = [
    "Check the spelling of your name against your ID.",
    "List your qualification, awarding institution and graduation date.",
    "Note your registration authority and renewal date, if applicable.",
    "List employers, job titles and employment dates.",
    "Write down your preferred destination and target exam month.",
  ];
  const [done, setDone] = useState([]);
  return (
    <section className="prep" id="preparation">
      <div>
        <span className="eyebrow">Before counselling</span>
        <h2>Get ready for your first conversation</h2>
        <p>
          Use this checklist to organise your questions. Your regulator will
          confirm the documents you need.
        </p>
        <small>
          No uploads. Your ticks stay on this page until you reload.
        </small>
      </div>
      <div className="list">
        <div>
          <strong aria-live="polite">
            {done.length} of {items.length} ready
          </strong>
          <button type="button" onClick={() => setDone([])}>
            Reset
          </button>
        </div>
        <progress
          value={done.length}
          max={items.length}
          aria-label="Preparation progress"
        />
        {items.map((item, i) => (
          <label key={item}>
            <input
              type="checkbox"
              checked={done.includes(i)}
              onChange={() =>
                setDone((old) =>
                  old.includes(i) ? old.filter((x) => x !== i) : [...old, i],
                )
              }
            />
            {item}
          </label>
        ))}
      </div>
    </section>
  );
}
function Services({ selectCourse }) {
  const [filter, setFilter] = useState("All services");
  const groups = {
    "All services": [0, 1, 2, 3, 4, 5],
    Doctors: [0, 2, 5],
    Nursing: [0, 1, 2, 3, 5],
    Pharmacy: [0, 2, 4, 5],
    "Allied health": [0, 2, 5],
  };

  return (
    <section className="s" id="services">
      <span className="k">Our services</span>
      <h2>Exam coaching &amp; licensing support</h2>
      <p className="sub">
        Mednova provides coaching, exam registration and credential verification
        support for nurses, pharmacists, doctors and allied health
        professionals.
      </p>
      <div className="filters" role="group" aria-label="Filter by profession">
        {Object.keys(groups).map((name) => (
          <button
            key={name}
            aria-pressed={name === filter}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="svc">
        <div hidden={!groups[filter].includes(0)}>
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
          <CourseInfo index={0} selectCourse={selectCourse} />
        </div>
        <div hidden={!groups[filter].includes(1)}>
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
          <CourseInfo index={1} selectCourse={selectCourse} />
        </div>
        <div hidden={!groups[filter].includes(2)}>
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
          <CourseInfo index={2} selectCourse={selectCourse} />
        </div>
        <div hidden={!groups[filter].includes(3)}>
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
          <CourseInfo index={3} selectCourse={selectCourse} />
        </div>
        <div hidden={!groups[filter].includes(4)}>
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
          <CourseInfo index={4} selectCourse={selectCourse} />
        </div>
        <div hidden={!groups[filter].includes(5)}>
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
          <CourseInfo index={5} selectCourse={selectCourse} />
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
      <a className="btn" href="#recruitment-enquiry">
        Contact recruitment
      </a>
    </section>
  );
}
function Finder({ ci, setIndex }) {
  const c = C[ci];
  const [label, url, tip] = guides[c[0]];
  return (
    <section className="s" id="country">
      <span className="k">Country &amp; exam finder</span>
      <h2>Where do you want to work?</h2>
      <p className="sub">
        Pick a destination to see the licensing authority and the usual path for
        healthcare professionals.
      </p>
      <MapView ci={ci} choose={setIndex} />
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
                  document
                    .getElementById("cres")
                    .scrollIntoView({ block: "start" });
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
          <small>{c[0]} · exam &amp; registration guide</small>
          <h3>{c[2]}</h3>
          <p className="full">{c[3]}</p>
          <div className="guide">
            <p>{tip}</p>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {label} ↗
            </a>
            {["MOHAP", "MOH"].includes(c[2]) && (
              <a
                href={
                  "https://www.google.com/search?q=" +
                  encodeURIComponent(
                    c[2] === "MOHAP"
                      ? "site:mohap.gov.ae Evaluation of Health Professional"
                      : "site:e.gov.kw private sector professional nursing licence",
                  )
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Search the official site ↗
              </a>
            )}
            {c[2] === "OPRA" && (
              <a
                href="https://www.pharmacycouncil.org.au/pharmacist/skills-assessment/new-zealand-opra-exam/"
                target="_blank"
                rel="noopener noreferrer"
              >
                New Zealand OPRA ↗
              </a>
            )}
          </div>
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
function Counselling({
  ci,
  setIndex,
  course,
  selectCourse,
  profession,
  setProfession,
}) {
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
    const subject = recruitment
      ? "HR Recruitment Enquiry"
      : "Counselling enquiry";
    const purpose = recruitment ? "recruitment opportunities" : "guidance";
    const body = `Hi, I'm ${$("nm").value}, ${/^[aeiou]/i.test(profession) ? "an" : "a"} ${profession.toLowerCase()}. I'd like ${purpose} for ${C[ci][0]}.${recruitment ? "" : " My enquiry is about " + course + "."}`;
    window.open(compose(subject, body), "_blank", "noopener,noreferrer");
  }
  return (
    <section className="s counselling-section">
        <div className="panel enquiry" id="recruitment-enquiry">
          <h3 id="counselling">
            {recruitment ? "HR Recruitment Enquiry" : "Request counselling"}
          </h3>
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
            <select
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              id="pr"
              aria-label="Profession"
            >
              <option>Nurse</option>
              <option>Pharmacist</option>
              <option>Doctor</option>
              <option>Dentist</option>
              <option>Allied health professional</option>
              <option>Other healthcare professional</option>
            </select>
            <select
              id="ds"
              value={C[ci][0]}
              onChange={(e) =>
                setIndex(C.findIndex((c) => c[0] === e.target.value))
              }
              aria-label="Destination"
            >
              {C.map(([name, , exam]) => (
                <option key={name} value={name}>
                  {name} ({exam})
                </option>
              ))}
            </select>
            {!recruitment && (
              <select
                aria-label="Course or service"
                value={course}
                onChange={(e) => selectCourse(e.target.value)}
              >
                <option>General guidance</option>
                {course !== "General guidance" && !courses.some(([name]) => name === course) &&
                  <option>{course}</option>}
                {courses.map(([name]) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            )}
            {!recruitment &&
              ((ci >= 10 && profession !== "Pharmacist") ||
                ([8, 9].includes(ci) && profession !== "Nurse")) && (
                <small>
                  Our published guide for this destination covers{" "}
                  {ci >= 10 ? "pharmacists" : "nurses"}. Ask the team to check
                  the route for your profession.
                </small>
              )}
            <small>Gmail opens a draft for you to review and send.</small>
            <button className="btn" type="submit">
              Open enquiry in Gmail
            </button>
          </form>
        </div>
    </section>
  );
}
function Contact() {
  return (
    <section className="s contact-section" id="visit" style={{ border: "0" }}>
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
                href={compose()}
                target="_blank"
                rel="noopener noreferrer"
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
      </div>
      <footer>
        <div className="exam-links" role="navigation" aria-label="Exam coaching in Hyderabad">
          {Object.entries(exams).map(([key, label]) => (
            <a key={key} href={examPath(key)}>{label} coaching</a>
          ))}
        </div>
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
      <a className="go" href="#booking">
        Counselling
      </a>
    </nav>
  );
}
function App() {
  const [detail, setDetail] = useState("");
  const detailSection = React.useRef(null);
  React.useEffect(() => {
    function syncDetail() {
      const hash = location.hash.slice(1);
      if (hash === "counselling") return;
      setDetail(hash.startsWith("service-") || hash.startsWith("program-") ? hash : "");
    }
    syncDetail();
    window.addEventListener("hashchange", syncDetail);
    return () => window.removeEventListener("hashchange", syncDetail);
  }, []);
  React.useEffect(() => {
    detailSection.current?.scrollIntoView({ block: "start" });
  }, [detail]);
  const detailCourse = detail.startsWith("program-") ? slugs.indexOf(detail.slice(8)) : -1;
  const detailService = detail.startsWith("service-") ? credentialPage(detail.slice(8)) : null;
  const [ci, setIndex] = useState(0);
  const [course, setCourse] = useState("General guidance");
  const [profession, setProfession] = useState("Nurse");
  function chooseDestination(index) {
    setIndex(index);
    if (["OPRA", "PEBC"].includes(C[index][2])) setProfession("Pharmacist");
    if (["NCLEX-RN", "NMC"].includes(C[index][2])) setProfession("Nurse");
    setCourse("General guidance");
  }
  function selectCourse(name, index) {
    setCourse(name);
    if (index === 1 || index === 3) {
      setProfession("Nurse");
      setIndex(C.findIndex((c) => c[2] === (index === 1 ? "NCLEX-RN" : "NMC")));
    } else if (index === 4) {
      setProfession("Pharmacist");
      if (!["PEBC", "OPRA"].includes(C[ci][2]))
        setIndex(C.findIndex((c) => c[2] === "OPRA"));
    } else if (index === 0 && ci >= 8) setIndex(0);
  }
  React.useEffect(() => {
    if (
      !window.IntersectionObserver ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let nextCard = 0;
    const observer = new IntersectionObserver(
      (entries) => {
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
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document
      .querySelectorAll(
        ".s .k, .s h2, .s .sub, .svc > div, .finder, .panel, #recruitment .btn",
      )
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  React.useEffect(() => {
    const index = slugs.indexOf(
      new URLSearchParams(location.search).get("course"),
    );
    if (index >= 0) selectCourse(courses[index][0], index);
    const enquiry = new URLSearchParams(location.search).get("enquiry");
    if (enquiry) setCourse(enquiry);
    const destination = new URLSearchParams(location.search).get("destination");
    const target = C.findIndex(([name]) => name === destination);
    if (index === 0 && target >= 0 && target < 8) setIndex(target);
  }, []);
  const [open, setOpen] = useState(false);
  const menu = React.useRef(null);
  function closeMenu() {
    setOpen(false);
  }
  return (
    <>
      <Header />
      <div
        className="mtop"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            closeMenu();
            menu.current.focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
        }}
      >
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
        <button
          className="btn"
          ref={menu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <div id="mobile-menu" hidden={!open}>
          <Navigation onNavigate={closeMenu} />
        </div>
      </div>

      <div className="layout">
        <main id="top">
          <Hero choose={chooseDestination} />
          <Services selectCourse={selectCourse} />
          {(detailService || detailCourse >= 0) && (
            <section className="inline-service" ref={detailSection} aria-label="Selected service">
              <a className="service-return" href="#services">← All services</a>
              {detailService
                ? <CredentialDetail page={detailService} onEnquiry={() => setCourse(detailService.title)} />
                : <CoursePage i={detailCourse} onEnquiry={() => selectCourse(courses[detailCourse][0], detailCourse)} />}
            </section>
          )}
          <Credentials />
          <Finder ci={ci} setIndex={chooseDestination} />
          <Tools
            C={C}
            ci={ci}
            choose={chooseDestination}
          />
          <Counselling
            profession={profession}
            setProfession={setProfession}
            course={course}
            selectCourse={setCourse}
            ci={ci}
            setIndex={setIndex}
          />
          <Preparation />
          <Recruitment />
          <Questions />
          <Appointment compose={compose} C={C} ci={ci} course={course} />
          <Contact />
        </main>
      </div>
      <QuickActions />
    </>
  );
}
export { slugs };
export function renderPage(slug) {
  const i = slugs.indexOf(slug);
  return i < 0 ? <App /> : <CoursePage i={i} />;
}

if (!import.meta.env.SSR) {
  const root = document.getElementById("root");
  const page = renderPage(
    location.pathname.match(/course-([a-z-]+)\.html$/)?.[1],
  );
  const program = new URLSearchParams(location.search).get("program");
  const service = credentialPage(new URLSearchParams(location.search).get("service"));
  if (service || slugs.includes(program)) {
    const url = new URL(location.href);
    url.searchParams.delete("service");
    url.searchParams.delete("program");
    url.hash = service
      ? "service-" + new URLSearchParams(location.search).get("service")
      : "program-" + program;
    history.replaceState(null, "", url);
  }
  if (root.hasChildNodes()) hydrateRoot(root, page);
  else createRoot(root).render(page);
}
