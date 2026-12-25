import React, { useState, useEffect } from "react";
import earth from "./earth.json";
import { guides, courses } from "./guides";
export const slugs = [
  "gulf-licensing",
  "nclex-rn",
  "dataflow",
  "uk-nursing",
  "pharmacy",
  "language-training",
];
const topics = [
  [
    "Choose a licensing authority",
    "Review the exam outline",
    "Practise timed MCQs",
    "Review errors and repeat the mock test",
  ],
  [
    "Baseline nursing assessment",
    "Topic-based questions",
    "Clinical judgement practice",
    "Timed exam and answer review",
  ],
  [
    "Qualification records",
    "Professional registration",
    "Employment history",
    "Verification follow-up",
  ],
  [
    "NMC pathway and English evidence",
    "CBT numeracy practice",
    "CBT clinical questions",
    "OSCE station practice",
  ],
  [
    "OPRA or PEBC pathway",
    "Pharmaceutical sciences",
    "Pharmacy practice questions",
    "Timed revision",
  ],
  [
    "Target test and score",
    "Listening and reading",
    "Writing and vocabulary",
    "Speaking practice",
  ],
];
const audience = [
  "Nurses, pharmacists and allied health professionals considering the Gulf",
  "Nurses exploring US registration",
  "Applicants preparing for primary source verification",
  "Nurses preparing for UK registration",
  "Pharmacists exploring Australia, New Zealand or Canada",
  "Healthcare professionals preparing for a language assessment",
];
const outlines = [
  [
    "Choose the destination before you buy an exam package. Dubai, Abu Dhabi and other Emirates can follow different registration processes.",
    "Practise with timed multiple-choice sets, then review weaker topics. Bring your intended job title and target exam month to counselling.",
    [0, 1, 2, 3, 4, 5],
  ],
  [
    "This route is for registered nursing applicants. Your intended nursing board determines the application requirements.",
    "Ask for an initial assessment and a sequence of topic tests. Keep an error log and revisit your reasoning after each mock test.",
    [8],
  ],
  [
    "Primary source verification checks records with the organisations that issued them. This is an application service rather than an exam.",
    "Check your name, dates and issuer contacts. Ask which documents apply to your authority before you pay. Never enter certificates or identity numbers in this form.",
    [0, 3, 4, 5, 7],
  ],
  [
    "Review the Nursing and Midwifery Council guidance for your application. English evidence and the Test of Competence are separate topics.",
    "Ask about online practice for computer-based questions or a practical rehearsal for your next OSCE station.",
    [9],
  ],
  [
    "OPRA and PEBC serve different destinations. Confirm the assessment route for your degree before choosing an exam.",
    "Bring the outcome of any previous eligibility assessment to your counselling conversation. Ask which topics to prioritise and how to time your revision.",
    [10, 11],
  ],
  [
    "Mednova offers OET, IELTS, PTE and German language training. Check the accepted tests for your destination before choosing.",
    "For OET, ask about healthcare scenarios and speaking practice. For other tests, identify the target score and the skill you most need to improve.",
    [],
  ],
];
export function CoursePage({ i }) {
  const [name, question, answer] = courses[i];
  return (
    <main className="detail">
      <header>
        <a href="/">✚ Mednova Healthcares</a>
        <a href="/#services">← All services</a>
      </header>
      <section>
        <span className="eyebrow">Mednova • Hyderabad</span>
        <h1>{name}</h1>
        <p>{audience[i]}</p>
        <a href={"/?course=" + slugs[i] + "#booking"} className="btn">
          Book counselling ↗
        </a>
      </section>
      <article>
        <div>
          <h2>{question}</h2>
          <p>{answer}</p>
          <h3>Who this is for</h3>
          <p>{outlines[i][0]}</p>
          <h3>How to prepare</h3>
          <p>{outlines[i][1]}</p>
          <h3>Before you start</h3>
          <p>
            Share your profession and destination. Ask about the next batch,
            class format and fees before enrolling.
          </p>
          <a href={"/?course=" + slugs[i] + "#planner"}>Build a study plan →</a>
        </div>
        <div className="paper">
          <h3>Suggested preparation</h3>
          <ol>
            {topics[i].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
          {outlines[i][2].length > 0 && (
            <>
              <h3>Official guidance</h3>
              {outlines[i][2].map((j) => {
                const [label, url] = Object.values(guides)[j];
                return (
                  <p key={url}>
                    <a href={url} target="_blank" rel="noreferrer">
                      {label} ↗
                    </a>
                  </p>
                );
              })}
            </>
          )}
        </div>
      </article>
    </main>
  );
}
export function MapView({ ci, choose }) {
  return (
    <div className="world">
      <svg viewBox="0 0 900 410" aria-hidden="true">
        <path d={earth.path} fill="#30606a" />
        {earth.pins.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill="#9bf0cf" />
        ))}
        <circle
          cx={earth.pins[ci][0]}
          cy={earth.pins[ci][1]}
          r="17"
          fill="none"
          stroke="#ffcd71"
          strokeWidth="3"
        />
      </svg>
      {[
        [11, "Canada"],
        [8, "USA"],
        [9, "UK"],
        [0, "Gulf"],
        [10, "AU / NZ"],
      ].map(([i, label]) => (
        <button
          key={label}
          aria-pressed={ci === i || (ci < 8 && !i)}
          style={{
            left: earth.pins[i][0] / 9 + "%",
            top: earth.pins[i][1] / 4.1 + "%",
          }}
          onClick={() => choose(i)}
        >
          {label}
        </button>
      ))}
      <small>Choose a region, then select your destination below.</small>
    </div>
  );
}
const professions = [
  "Nurse",
  "Pharmacist",
  "Doctor",
  "Dentist",
  "Allied health professional",
];
function Check({ C, ci, choose }) {
  const [result, set] = useState("");
  return (
    <form
      onChange={() => set("")}
      onSubmit={(e) => {
        e.preventDefault();
        const { job, dest, degree, years } = Object.fromEntries(
          new FormData(e.target),
        );
        const i = Number(dest),
          country = C[i];
        const mismatch =
          ((i === 8 || i === 9) && job !== "Nurse") ||
          (i >= 10 && job !== "Pharmacist");
        const action = mismatch
          ? "This guide covers another profession. Request a profession-specific review before choosing an exam."
          : degree === "Studying"
            ? "Start with study preparation. Ask the authority when your qualification can be assessed."
            : "Check your " +
              degree.toLowerCase() +
              " against the professional title requirements. " +
              guides[country[0]][2];
        set(
          <div className="outcome" role="status">
            <h3>
              {country[0]} · {mismatch ? "Individual review" : country[2]}
            </h3>
            <p>{action}</p>
            <p>
              {+years === 0
                ? "Ask about new graduate or internship requirements."
                : "Prepare dated employment records for your " +
                  years +
                  " year(s) of experience and check any practice gaps."}
            </p>
            {!mismatch && (
              <a href={guides[country[0]][1]} target="_blank" rel="noreferrer">
                Official guidance ↗
              </a>
            )}{" "}
            <a href="#booking" onClick={() => choose(i)}>
              Discuss my route →
            </a>
          </div>,
        );
      }}
    >
      <h3>Check your starting point</h3>
      <p>
        Preliminary guidance only. The licensing authority determines
        eligibility.
      </p>
      <div className="fields">
        <label>
          Profession
          <select name="job">
            {professions.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          Destination
          <select name="dest" defaultValue={ci}>
            {C.map(([v], i) => (
              <option key={v} value={i}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label>
          Qualification
          <select name="degree">
            {[
              "Bachelor’s degree",
              "Diploma",
              "Postgraduate degree",
              "Studying",
            ].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          Years of experience
          <input
            name="years"
            type="number"
            required
            min="0"
            step=".5"
            max="65"
          />
        </label>
      </div>
      <button className="btn">Check my route →</button>
      {result}
    </form>
  );
}
function Compare({ C }) {
  const [picked, set] = useState([0, 1, 2]);
  return (
    <div>
      <h3>Compare licensing routes</h3>
      <p>
        Deselect a route to replace it. Compare up to three routes. Exam
        requirements vary by profession.
      </p>
      <div className="filters">
        {C.map(([key, , exam], i) => (
          <button
            key={key}
            disabled={!picked.includes(i) && picked.length === 3}
            aria-pressed={picked.includes(i)}
            onClick={() =>
              set(
                picked.includes(i)
                  ? picked.filter((v) => v !== i)
                  : [...picked, i],
              )
            }
          >
            {exam}
          </button>
        ))}
      </div>
      <div className="compare">
        {picked.map((i) => {
          const [key, , exam, title] = C[i];
          return (
            <article key={key}>
              <small>{key}</small>
              <h3>{exam}</h3>
              <strong>{title}</strong>
              <p>{guides[key][2]}</p>
              <a href={guides[key][1]} target="_blank" rel="noreferrer">
                Official guide ↗
              </a>
            </article>
          );
        })}
      </div>
      {!picked.length && <p>Select an exam above to start.</p>}
    </div>
  );
}
const questions = [
  [
    "A practice session begins at 09:35 and lasts 80 minutes. When does it finish?",
    ["10:45", "10:55", "11:15"],
    1,
    "Add one hour and then 20 minutes.",
  ],
  [
    "Which volume is equal to 0.75 litres?",
    ["75 mL", "7,500 mL", "750 mL"],
    2,
    "One litre contains 1,000 millilitres.",
  ],
  [
    "Which handover note gives the most precise time?",
    ["At 14:10", "After lunch", "Earlier today"],
    0,
    "A clock time is unambiguous.",
  ],
  [
    "A learner answers 36 of 45 questions correctly. What is the score?",
    ["75%", "80%", "85%"],
    1,
    "Divide 36 by 45 and multiply by 100.",
  ],
  [
    "Which question invites a detailed answer?",
    [
      "Are you comfortable?",
      "Is it better?",
      "How have you felt since yesterday?",
    ],
    2,
    "The open question invites a description rather than yes or no.",
  ],
  [
    "A report lists 1.2 kg. How many grams is this?",
    ["1,200", "120", "12,000"],
    0,
    "Multiply kilograms by 1,000.",
  ],
  [
    "A practice set has 60 questions in 90 minutes. What is the average time per question?",
    ["60 seconds", "90 seconds", "120 seconds"],
    1,
    "90 minutes divided by 60 equals 1.5 minutes.",
  ],
  [
    "Which word means occurring twice a year?",
    ["Annual", "Weekly", "Semiannual"],
    2,
    "Semiannual means every six months.",
  ],
];
function Quiz() {
  const [end, start] = useState(null),
    [left, tick] = useState(300),
    [answers, answer] = useState({}),
    [n, go] = useState(0);
  useEffect(() => {
    if (!end) return;
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      tick(seconds);
      if (!seconds) start(0);
    }, 250);
    return () => clearInterval(timer);
  }, [end]);
  const begin = () => {
    answer({});
    go(0);
    tick(300);
    start(Date.now() + 300000);
  };
  if (end === null)
    return (
      <div>
        <h3>Free mini mock test</h3>
        <p>
          Eight original numeracy and English questions in five minutes. This is
          general practice, not an official exam or pass prediction. Switching
          tools ends this attempt.
        </p>
        <button className="btn" onClick={begin}>
          Start test →
        </button>
      </div>
    );
  if (!end)
    return (
      <div>
        <h3>
          Score · {questions.filter((q, i) => answers[i] === q[2]).length} / 8
        </h3>
        {questions.map(([q, opts, correct, why], i) => (
          <p key={q}>
            <b>
              {i + 1}. {q}
            </b>
            <br />
            Your answer: {opts[answers[i]] || "Skipped"} · Correct:{" "}
            {opts[correct]}
            <br />
            {why}
          </p>
        ))}
        <button className="btn" onClick={begin}>
          Try again
        </button>
      </div>
    );
  const [q, options] = questions[n];
  return (
    <div>
      <strong>
        Question {n + 1} of 8 · {Math.floor(left / 60)}:
        {String(left % 60).padStart(2, "0")} left
      </strong>
      <h3>{q}</h3>
      {options.map((v, i) => (
        <label className="option" key={v}>
          <input
            type="radio"
            checked={answers[n] === i}
            onChange={() => answer({ ...answers, [n]: i })}
            name="answer"
          />
          {v}
        </label>
      ))}
      <div className="actions">
        <button className="btn o" disabled={!n} onClick={() => go(n - 1)}>
          Back
        </button>
        <button
          className="btn"
          onClick={() => (n === 7 ? start(0) : go(n + 1))}
        >
          {n === 7 ? "Finish test" : "Next →"}
        </button>
      </div>
    </div>
  );
}
const day = 86400000;
const dateString = (time) => new Date(time).toISOString().slice(0, 10);
function Planner({ initial }) {
  const [rows, setRows] = useState([]);
  const today = dateString(Date.now() + 19800000);
  return (
    <form
      onChange={() => setRows([])}
      onSubmit={(e) => {
        e.preventDefault();
        const { track, date, hours } = Object.fromEntries(
          new FormData(e.target),
        );
        const days = Math.round((Date.parse(date) - Date.parse(today)) / day);
        setRows(
          Array.from({ length: days }, (_, i) => [
            dateString(Date.parse(today) + i * day),
            courses[track][0],
            i === days - 1
              ? "Light review and final checklist"
              : topics[track][Math.floor((i * 4) / days)],
            hours + " hours",
          ]),
        );
      }}
    >
      <h3>Make a daily study plan</h3>
      <p>
        Plan from today until the day before your target date, up to one year
        ahead. Dates follow India time.
      </p>
      <div className="fields">
        <label>
          Course
          <select name="track" defaultValue={Math.max(0, initial)}>
            {courses.map(([v], i) => (
              <option value={i} key={v}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label>
          Target date
          <input
            type="date"
            name="date"
            min={dateString(Date.parse(today) + day)}
            max={dateString(Date.parse(today) + 365 * day)}
            required
          />
        </label>
        <label>
          Hours per day
          <input
            type="number"
            min=".5"
            max="12"
            step=".5"
            defaultValue="2"
            name="hours"
            required
          />
        </label>
      </div>
      <button className="btn">Create plan →</button>
      {!!rows.length && (
        <div className="outcome">
          <strong>{rows.length} study days</strong>{" "}
          <a
            download="Mednova-study-plan.csv"
            href={
              "data:text/csv;charset=utf-8," +
              encodeURIComponent(
                "Date,Course,Focus,Duration\n" +
                  rows.map((r) => r.join(",")).join("\n"),
              )
            }
          >
            Download CSV ↓
          </a>
          <div className="schedule">
            {rows.map(([date, , topic, duration]) => (
              <p key={date}>
                {date} · {duration} · {topic}
              </p>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}
export function Tools(props) {
  const [tab, set] = useState(0);
  const views = [Check, Compare, Quiz, Planner];
  const View = views[tab];
  useEffect(() => {
    function update() {
      if (location.hash === "#check") set(0);
      if (location.hash === "#compare") set(1);
      if (location.hash === "#planner") set(3);
      if (location.hash === "#mock") set(2);
    }
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return (
    <section className="s toolkit" id="tools">
      <span id="check" />
      <span id="compare" />
      <span id="planner" />
      <span id="mock" />
      <span className="k">Student tools</span>
      <h2>Plan your next step</h2>
      <div className="toolgrid">
        <div className="toolnav">
          {[
            "Eligibility checker",
            "Compare exams",
            "Free mock test",
            "Study planner",
          ].map((label, i) => (
            <button
              key={label}
              aria-pressed={tab === i}
              onClick={() => {
                set(i);
                history.replaceState(
                  null,
                  "",
                  ["#check", "#compare", "#mock", "#planner"][i],
                );
              }}
            >
              <small>0{i + 1}</small>
              {label}
            </button>
          ))}
        </div>
        <div className="paper">
          <View key={tab === 3 ? props.initial : tab} {...props} />
        </div>
      </div>
    </section>
  );
}
export function Booking({ C, ci, course }) {
  const [slots, set] = useState([]),
    [date, daySelect] = useState(""),
    [slot, select] = useState(""),
    [state, status] = useState("Loading availability…"),
    [receipt, save] = useState(null);
  async function refresh(message = "") {
    try {
      const res = await fetch("/api/slots");
      const list = await res.json();
      if (!res.ok || !Array.isArray(list)) throw Error();
      set(list);
      daySelect(list[0]?.slice(0, 10) || "");
      select("");
      status(
        list.length
          ? message
          : "No appointments available. Use the email form below.",
      );
    } catch {
      status(
        "Appointment server unavailable. Please use the email form below.",
      );
    }
  }
  useEffect(() => {
    refresh();
  }, []);
  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    status("Saving…");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, slot }),
      });
      if (res.status === 409)
        return refresh("That slot was just taken. Choose another time.");
      if (!res.ok) throw Error();
      const { reference } = await res.json();
      save({
        reference,
        slot,
        destination: data.destination,
        topic: data.topic,
      });
      status("");
    } catch {
      status(
        "Could not confirm the reservation. Refresh availability and check your details.",
      );
    }
  }
  return (
    <section className="s booking" id="booking">
      <div>
        <span className="k">Counselling</span>
        <h2>Book a conversation</h2>
        <p>
          Choose a 30-minute session. Times are in India Standard Time
          (UTC+5:30).
        </p>
        <p className="sample">
          Local preview · Sample availability only. Use test details. No email
          or real appointment will be sent to Mednova.
        </p>
      </div>
      <div className="paper">
        {receipt ? (
          <div role="status">
            <h3>Preview slot reserved</h3>
            <p>
              {receipt.slot.replace("T", " · ")} IST · {receipt.destination} ·{" "}
              {receipt.topic}
            </p>
            <p>Reference {receipt.reference}</p>
            <button
              className="btn"
              onClick={() => {
                save(null);
                refresh();
              }}
            >
              Book another
            </button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <label>
              Destination
              <select name="destination" key={ci} defaultValue={C[ci][0]}>
                {C.map(([key]) => (
                  <option key={key}>{key}</option>
                ))}
              </select>
            </label>
            <label>
              Topic
              <select name="topic" key={course} defaultValue={course}>
                <option>General guidance</option>
                {courses.map(([c]) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              Appointment date
              <select
                value={date}
                onChange={(e) => {
                  daySelect(e.target.value);
                  select("");
                }}
              >
                {[...new Set(slots.map((s) => s.slice(0, 10)))].map((d) => (
                  <option key={d} value={d}>
                    {new Date(d + "T12:00:00").toLocaleDateString("en-IN", {
                      weekday: "long",
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </option>
                ))}
              </select>
            </label>
            <div className="filters">
              {date &&
                slots
                  .filter((s) => s.startsWith(date))
                  .map((t) => (
                    <button
                      type="button"
                      key={t}
                      aria-pressed={slot === t}
                      onClick={() => select(t)}
                    >
                      {t.slice(-5)}
                    </button>
                  ))}
            </div>
            <label>
              Name
              <input
                required
                name="name"
                maxLength={100}
                pattern=".*\S.*"
                placeholder="Your name"
              />
            </label>
            <label>
              Email
              <input
                required
                name="email"
                type="email"
                maxLength="254"
                placeholder="name@example.com"
              />
            </label>
            <button className="btn" disabled={!slot || state === "Saving…"}>
              Reserve preview slot →
            </button>
            <span role="status">{state}</span>
            {state && state !== "Saving…" && (
              <button className="btn o" type="button" onClick={() => refresh()}>
                Refresh availability
              </button>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
