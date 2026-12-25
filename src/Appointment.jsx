import React, { useEffect, useState } from "react";
import { courses } from "./guides.js";
import { Booking } from "./student.jsx";

export function Appointment(props) {
  const { C, ci, course, compose } = props;
  const [local, setLocal] = useState(false);
  const [earliest, setEarliest] = useState("");
  const [draft, setDraft] = useState("");
  useEffect(() => {
    setLocal(["127.0.0.1", "localhost"].includes(location.hostname));
    setEarliest(new Date(Date.now() + 19800000).toISOString().slice(0, 10));
  }, []);
  if (local) return <Booking {...props} />;
  function request(event) {
    event.preventDefault();
    const { name, date, time, topic, destination } = Object.fromEntries(
      new FormData(event.currentTarget),
    );
    if (Date.parse(date + "T" + time + ":00+05:30") <= Date.now()) {
      event.currentTarget.elements.time.setCustomValidity(
        "Choose a future time in India.",
      );
      event.currentTarget.reportValidity();
      return;
    }
    const url = compose(
      "Counselling appointment request",
      `Hello Mednova,\n\nI’m ${name.trim()}. I would like to request counselling about ${topic} for ${destination}.\nPreferred date and time: ${date} at ${time} IST.\n\nPlease confirm availability or suggest another time. Thank you.`,
    );
    setDraft(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return (
    <section className="s booking" id="booking">
      <div>
        <span className="k">Counselling</span>
        <h2>Request an appointment</h2>
        <p>
          Choose a preferred date and time in India Standard Time (UTC+5:30).
        </p>
        <p className="sample">
          Review and send your request in Gmail. Your appointment is confirmed
          only when Mednova replies.
        </p>
        <p>Or email mednovahealthcares@gmail.com directly.</p>
      </div>
      <div className="paper">
        <form
          onSubmit={request}
          onChange={(e) => {
            e.currentTarget.elements.time.setCustomValidity("");
            setDraft("");
          }}
        >
          <label>
            Your name
            <input
              required
              name="name"
              maxLength="100"
              pattern=".*\S.*"
              autoComplete="name"
            />
          </label>
          <label>
            Destination
            <select key={ci} name="destination" defaultValue={C[ci][0]}>
              {C.map(([name]) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
          <label>
            Topic
            <select name="topic" key={course} defaultValue={course}>
              <option>General guidance</option>
              {courses.map(([name]) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
          <div className="fields">
            <label>
              Preferred date
              <input name="date" type="date" min={earliest} required />
            </label>
            <label>
              Preferred time (IST)
              <input name="time" type="time" required />
            </label>
          </div>
          <button className="btn">Open request in Gmail ↗</button>
          {draft && (
            <a href={draft} target="_blank" rel="noreferrer">
              Reopen your draft
            </a>
          )}
        </form>
      </div>
    </section>
  );
}
