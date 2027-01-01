import React from "react";
import { exams, examPath } from "./exams.js";
import { guides } from "./guides.js";

const content = {
  dha: {
    summary:
      "Prepare for Dubai’s DHA assessment with Mednova Healthcares in Hyderabad. Explore online or classroom coaching, timed MCQs and Sheryan registration support.",
    lead: "Planning to work in Dubai? Start with your professional title, then choose practice questions that match the assessment you need.",
    question: "Do I need a DHA exam?",
    answer:
      "Use the Dubai Health Authority’s Sheryan self-assessment to check your route. A nurse and a pharmacist applying to the same hospital may have different assessment requirements. Bring the title shown in your assessment to counselling.",
    focus: "Preparing for Dubai",
    practice:
      "Try a timed set for your profession. After each missed question, write down the clue you overlooked. If you are revising nursing scenarios, for example, separate questions about the first action from those asking about longer-term care.",
    steps: [
      "Confirm the Dubai job title you plan to apply for.",
      "Check which credentials need verification.",
      "Compare your topic scores in two timed practice sets.",
      "Ask about registration support before booking an assessment.",
    ],
    sources: ["Dubai"],
    destination: "Dubai",
    ask: "Can I start while I collect my documents?",
    reply:
      "You can begin topic revision while checking your documents. Confirm the assessment route in Sheryan before paying for a test or choosing an exam date.",
  },
  haad: {
    summary:
      "Explore HAAD coaching in Hyderabad for Abu Dhabi’s DoH route. Review qualification requirements, plan mock tests and ask Mednova about online and offline classes.",
    lead: "Prepare for Abu Dhabi’s Department of Health (DoH) assessment with a study plan based on your qualification and intended role.",
    question: "Is HAAD the same as DoH Abu Dhabi?",
    answer:
      "HAAD is the former name of Abu Dhabi’s health authority. If you see HAAD in an older study guide, check the current DoH qualification requirements for your professional category before using its syllabus.",
    focus: "Matching your experience to the role",
    practice:
      "Make a timeline of your qualification, registration and employment dates. Compare it with the entry for your intended title. Bring any gaps or differences in job titles to counselling so you can separate application questions from exam preparation.",
    steps: [
      "Find your profession in the DoH qualification requirements.",
      "Confirm whether an assessment applies to your title.",
      "Take a baseline mock and identify two topics to revise.",
      "Repeat a timed set after reviewing your weakest topic.",
    ],
    sources: ["Abu Dhabi"],
    destination: "Abu Dhabi",
    ask: "Should I choose DHA or HAAD coaching?",
    reply:
      "Choose based on where you intend to work. For an Abu Dhabi position, check DoH requirements. For Dubai, start with DHA. If you have an offer, confirm the licensing authority with the employer.",
  },
  prometric: {
    summary:
      "Compare Gulf healthcare exam routes with Prometric coaching in Hyderabad. Mednova offers timed practice, mock tests and guidance for Saudi Arabia, Qatar and Oman.",
    lead: "Choose the right Gulf healthcare exam before you start practising. Mednova helps nurses, pharmacists and allied health professionals plan their preparation.",
    question: "Which Prometric exam should I prepare for?",
    answer:
      "Prometric delivers tests for different organisations. Your destination and professional category determine which exam to look for. Start with the regulator’s requirements and check the current testing provider before scheduling.",
    focus: "Practising under time pressure",
    practice:
      "Divide the time available in a practice set by the number of questions. Check your pace halfway through. When you review the set, mark each missed item as a knowledge gap, a misread question or a timing problem. Use that breakdown to plan the next session.",
    steps: [
      "Choose a destination and confirm the regulator.",
      "Match the exam name to your professional category.",
      "Practise subject questions before attempting a timed mock.",
      "Check the booking confirmation and identification instructions.",
    ],
    sources: ["Saudi Arabia", "Qatar", "Oman"],
    destination: "Saudi Arabia",
    ask: "Can I use one question bank for multiple countries?",
    reply:
      "Use shared topics for revision, then compare each exam outline with your practice material. Ask which country and professional title a mock test covers before enrolling.",
  },
  nclex: {
    summary:
      "Explore NCLEX coaching in Hyderabad for nurses preparing for the NCLEX-RN. Ask Mednova about online classes, clinical judgment practice and mock test reviews.",
    lead: "Build your NCLEX-RN study plan around nursing case studies, clinical judgment and feedback from topic tests.",
    question: "Where do I start with NCLEX-RN?",
    answer:
      "For US nursing registration, choose your nursing regulatory body and review its application requirements. The application for licensure and registration for the exam are separate steps. Wait for your Authorization to Test before scheduling.",
    focus: "Learning from a nursing case study",
    practice:
      "Read a case in stages. Write down the cues that matter, decide which problem takes priority and explain your choice before checking the answer. As the case changes, identify what would tell you whether the action was effective.",
    steps: [
      "Take an initial assessment and review the current NCLEX-RN test plan.",
      "Choose one weak content area for each study session.",
      "Practise case studies and explain each decision.",
      "Review mock test rationales and repeat missed concepts.",
    ],
    sources: ["United States"],
    destination: "United States",
    ask: "Can I prepare around nursing shifts?",
    reply:
      "Ask about current online batch times. A practical starting schedule is a short topic set on workdays and a longer case review on a day off. Adjust the plan after your first assessment.",
  },
};

export function examPages() {
  return Object.entries(content).map(([key, c]) => {
    const name = exams[key] + " Coaching in Hyderabad";
    const query =
      "/?course=" +
      (key === "nclex" ? "nclex-rn" : "gulf-licensing") +
      "&destination=" +
      encodeURIComponent(c.destination);
    return {
      path: examPath(key),
      name,
      description: c.summary,
      view: (
        <main className="detail exam">
          <header>
            <a href="/">✚ Mednova Healthcares</a>
            <a href="/#services">← All services</a>
          </header>
          <section>
            <span className="eyebrow">Mednova • Hyderabad</span>
            <h1>{name}</h1>
            <p>{c.lead}</p>
            <a className="btn" href={query + "#counselling"}>
              Ask about {exams[key]} classes ↗
            </a>
          </section>
          <article>
            <div>
              <h2>{c.question}</h2>
              <p>{c.answer}</p>
              <h3>{c.focus}</h3>
              <p>{c.practice}</p>
              <h3>{c.ask}</h3>
              <p>{c.reply}</p>
              <h3>Classes and fees</h3>
              <p>
                Share your profession and target exam month with Mednova
                Healthcares. Ask about{" "}
                {key === "nclex"
                  ? "online NCLEX-RN batches"
                  : "classroom batches in Hyderabad or online coaching"}
                , fees and how many mock reviews are included.
              </p>
              <a href={query + "#counselling"}>Request counselling →</a>
            </div>
            <div className="paper">
              <h3>Preparation checklist</h3>
              <ol>
                {c.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <h3>Official guidance</h3>
              {c.sources.map((s) => (
                <p key={s}>
                  <a href={guides[s][1]}>{guides[s][0]} ↗</a>
                </p>
              ))}
              <h3>Explore other exams</h3>
              {Object.keys(exams)
                .filter((k) => k !== key)
                .map((k) => (
                  <p key={k}>
                    <a href={examPath(k)}>{exams[k]} coaching →</a>
                  </p>
                ))}
            </div>
          </article>
        </main>
      ),
    };
  });
}
