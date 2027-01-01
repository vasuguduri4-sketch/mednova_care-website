import React from "react";

export const flagCodes = {
  UAE: "AE",
  Dubai: "AE",
  "Saudi Arabia": "SA",
  Qatar: "QA",
  Oman: "OM",
  Bahrain: "BH",
  Kuwait: "KW",
  Germany: "DE",
  Norway: "NO",
  Poland: "PL",
  Netherlands: "NL",
  India: "IN",
  NMC: "GB",
  NMBI: "IE",
  "CGFNS (TruMerit)": "US",
  "AHPRA and ANMAC": "AU",
  MNMC: "MV",
  "DHA (Dubai)": "AE",
  "NMC (UK)": "GB",
  "NMBI (Ireland)": "IE",
  "AHPRA (Australia)": "AU",
  "ANMAC enquiries": "AU",
  "UK ENIC (UK NARIC)": "GB",
  "HCPC registration": "GB",
  "CORU registration": "IE",
  "College verification for the NMBI": "IE",
  "Hospital verification for the NMBI": "IE",
  "Canada credential evaluation (WES, ICAS, IQAS, ICES, CES)": "CA",
  NNAS: "CA",
  NZQA: "NZ",
  PEBC: "CA",
};

export function Flag({ code }) {
  return code ? (
    <i className="country-flag" aria-hidden="true">
      {String.fromCodePoint(
        ...Array.from(code, (letter) => 127397 + letter.charCodeAt(0)),
      )}
    </i>
  ) : null;
}

export function ServiceHero({
  category,
  title,
  description,
  photo,
  alt,
  destinations = [],
  enquiry,
  onEnquiry,
}) {
  return (
    <section className="service-detail-hero">
      <div>
        <span className="eyebrow">{category}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {!!destinations.length && (
          <ul
            className="service-destinations"
            aria-label="Relevant destinations"
          >
            {destinations.map(([code, name]) => (
              <li key={code}>
                <Flag code={code} />
                {name}
              </li>
            ))}
          </ul>
        )}
        <a className="btn" href={enquiry} onClick={onEnquiry}>
          Start my enquiry ↗
        </a>
      </div>
      <img
        src={photo}
        alt={alt}
        fetchPriority="high"
        width="680"
        height="490"
      />
    </section>
  );
}
