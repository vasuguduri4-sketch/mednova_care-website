import React, { useState } from "react";

const gulf = [
  ["UAE", "DataFlow verification services for the UAE", "DHA, DOH, MOHAP and SHA"],
  ["Saudi Arabia", "DataFlow verification for Saudi Arabia", "Saudi Commission for Health Specialties (SCFHS) and Mumaris Plus"],
  ["Qatar", "DataFlow verification for Qatar", "Department of Healthcare Professions (DHP)"],
  ["Oman", "DataFlow verification for Oman", "Oman Ministry of Health"],
  ["Bahrain", "DataFlow verification for Bahrain", "National Health Regulatory Authority (NHRA)"],
  ["Kuwait", "Credential verification for Kuwait", "Kuwait Ministry of Health"],
];
const councils = [
  ["NMC", "NMC UK verification", "Nursing and Midwifery Council, UK"],
  ["NMBI", "NMBI Ireland verification", "Nursing and Midwifery Board of Ireland"],
  ["CGFNS (TruMerit)", "CGFNS council verification in India for nurses", "USA · Ask about credential evaluation for Canada and New Zealand"],
  ["AHPRA and ANMAC", "AHPRA and ANMAC verification", "Australian registration and skills assessment guidance for eligible applicants"],
  ["MNMC", "MNMC verification", "Maldives Nursing and Midwifery Council"],
];
const education = [
  "College verification", "WES verification", "UK ENIC (UK NARIC)",
  "HCPC registration", "CORU registration", "College verification for the NMBI",
  "Transcripts from Indian universities",
];
const international = ["Canada credential evaluation (WES, ICAS, IQAS, ICES, CES)", "NNAS", "NZQA", "PEBC"];
const stateCouncils = ["State nursing councils", "State medical and allied health councils"];
const hospitalChecks = ["Hospital verification", "Hospital verification for the NMBI"];
const standing = ["DHA (Dubai)", "NMC (UK)", "NMBI (Ireland)", "AHPRA (Australia)", "ANMAC enquiries"];
const extras = [...education, ...international, ...hospitalChecks, ...stateCouncils].map((name) => [name, name, "Credential documentation guidance"]);
const routes = [...gulf, ...councils, ...extras];
const attestation = [
  ["By office", ["State authorities", "MEA", "Embassy and consulate"]],
  ["By country", ["UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain", "Kuwait"]],
  ["Police Clearance Certificate (PCC)", ["Middle East · UAE (including Dubai), Saudi Arabia, Qatar, Oman and Bahrain", "Europe · Germany, Norway, Poland and the Netherlands"]],
  ["By document", ["Educational certificates", "Personal certificates", "Commercial documents"]],
];
const hospital = [
  ["Healthcare facility licensing", "Application and documentation guidance for healthcare facilities in India and the UAE."],
  ["Insurance empanelment support", "Help preparing facility information and documents for insurer network applications."],
  ["Healthcare marketing services", "Support with service communication and patient outreach."],
  ["Healthcare accreditation support", "Help organizing policies and evidence for accreditation readiness."],
];
const routeId = (name) => "verify-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function ServiceMenu({ type }) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const trigger = React.useRef(null);
  const label = { verification: "Verification", attestation: "Attestation", hospital: "Hospital services" }[type];
  const expanded = open || hover;
  function close() {
    setOpen(false);
    setHover(false);
  }
  function links(items) {
    return items.map((name) => <a key={name} href={"#" + routeId(name)} onClick={close}>{name}</a>);
  }
  return (
    <div className="service-menu"
      onMouseEnter={() => { if (type !== "hospital" && matchMedia("(hover: hover)").matches) setHover(true); }}
      onMouseLeave={() => { setHover(false); setOpen(false); }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
      onKeyDown={(event) => { if (event.key === "Escape" && expanded) { event.stopPropagation(); close(); trigger.current.focus(); } }}>
      <button type="button" ref={trigger} aria-expanded={expanded} onClick={() => { setOpen(hover || !open); setHover(false); }}>
        {label} <i aria-hidden="true">{expanded ? "⌃" : "⌄"}</i>
      </button>
      {expanded && <div className="service-dropdown">
        {type === "verification" && <>
          <div className="service-menu-intro">
            <h3>Credential verification</h3>
            <p>Get help confirming your qualifications, registration and experience with the institutions that issued them.</p>
            <a href="#counselling" onClick={close}>Start my enquiry →</a>
            <a href="#verification" onClick={close}>Browse verification services →</a>
          </div>
          <div><h3>Gulf countries · DataFlow</h3>{links(gulf.map(([name]) => name))}<h3>Council verification</h3>{links(councils.map(([name]) => name))}<h3>State councils</h3>{links(stateCouncils)}</div>
          <div><h3>College and university</h3>{links(education)}<h3>Hospital verification</h3>{links(hospitalChecks)}</div>
          <div><h3>Canada and New Zealand</h3>{links(international)}<h3>Good standing</h3>{standing.map((name) => <a key={name} href="#good-standing" onClick={close}>{name}</a>)}</div>
        </>}
        {type === "attestation" && attestation.map(([group, items]) => <div key={group}><h3>{group}</h3><ul>{items.map((name) => <li key={name}>{name}</li>)}</ul></div>)}
        {type === "hospital" && hospital.map(([name], index) => <a key={name} href={"#hospital-" + index} onClick={close}>{name}</a>)}
      </div>}
    </div>
  );
}

export function Credentials() {
  const [selected, setSelected] = useState(gulf[0][0]);
  React.useEffect(() => {
    function selectFromHash() {
      const route = routes.find(([name]) => "#" + routeId(name) === location.hash);
      if (route) {
        setSelected(route[0]);
        document.getElementById("verification-result")?.scrollIntoView({ block: "start" });
      }
    }
    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, []);
  const [, title, authority] = routes.find(([name]) => name === selected);
  const dataflow = gulf.some(([name]) => name === selected);
  return <>
    <section id="verification" className="s">
      <span className="k">Verification</span>
      <h2>Choose your verification service</h2>
      <div className="verification-layout">
        <div className="verification-options">
          {[["Gulf countries", gulf], ["Council verification", councils], ["Other verification services", extras]].map(([group, items]) =>
            <div key={group}><h3>{group}</h3><div className="filters">{items.map(([name]) =>
              <button id={routeId(name)} key={name} type="button" aria-pressed={selected === name} onClick={() => setSelected(name)}>{name}</button>
            )}</div></div>
          )}
        </div>
        <article id="verification-result" className="credential-card" aria-live="polite">
          <h3>{title}</h3>
          <p><strong>{authority}</strong></p>
          <p>{dataflow ? "For doctors, dentists, nurses, pharmacists and allied health professionals applying to work in the Gulf." : "Get help identifying the forms, transcripts and verification documents required for your application."}</p>
          {dataflow && <ul><li>Usually 30–35 working days</li><li>Fee confirmed before you start</li><li>Updates on WhatsApp</li></ul>}
          <h4>{dataflow ? "Your licence, step by step" : "How it works"}</h4>
          <ol>
            <li>Confirm the authority and document requirements.</li>
            <li>Prepare and submit your documents.</li>
            <li>Track verification and review the outcome.</li>
            {dataflow && <li>Continue with the applicable exam and licensing steps.</li>}
          </ol>
          <a className="btn" href="#counselling">Start my enquiry ↗</a>
        </article>
      </div>
    </section>
    <section className="s" id="good-standing">
      <h2>Good standing certificates</h2>
      <p className="sub">Get help identifying which authority issues your certificate or registration status and how to request it.</p>
      <ul className="credential-list">{standing.map((name) => <li key={name}>{name}</li>)}</ul>
      <a className="btn" href="#counselling">Ask about good standing ↗</a>
    </section>
    <section className="s" id="hospital-services">
      <h2>Hospital services</h2>
      <div className="hospital-grid">{hospital.map(([name, description], index) =>
        <article className="credential-card" key={name} id={"hospital-" + index}><h3>{name}</h3><p>{description}</p></article>
      )}</div>
    </section>
  </>;
}
