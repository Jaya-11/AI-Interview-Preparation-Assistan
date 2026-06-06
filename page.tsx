"use client";

import { useMemo, useState } from "react";

type Role = "Frontend Engineer" | "Backend Engineer" | "Data Analyst" | "Product Manager";
type Level = "Junior" | "Mid" | "Senior";

type CoachOutput = {
  title: string;
  summary: string;
  questions: string[];
  strengths: string[];
  gaps: string[];
  answerFrame: string[];
};

const rolePlaybooks: Record<Role, { focus: string; questions: string[]; strengths: string[]; gaps: string[] }> = {
  "Frontend Engineer": {
    focus: "UI systems, performance, accessibility, and component reasoning.",
    questions: [
      "How would you prevent unnecessary rerenders in a complex dashboard?",
      "Walk me through a time you improved accessibility for keyboard users.",
      "How do you structure reusable components without over-engineering them?",
    ],
    strengths: ["component architecture", "accessibility", "design-system thinking"],
    gaps: ["state boundaries", "perf tradeoffs", "testing edge cases"],
  },
  "Backend Engineer": {
    focus: "API design, reliability, scaling, and data modeling.",
    questions: [
      "How would you design a rate-limited API for a bursty workload?",
      "Tell me about a production incident you helped resolve.",
      "How do you choose between synchronous and asynchronous processing?",
    ],
    strengths: ["system design", "reliability", "database reasoning"],
    gaps: ["failure modes", "observability", "capacity planning"],
  },
  "Data Analyst": {
    focus: "metric clarity, experimentation, insights, and stakeholder communication.",
    questions: [
      "How would you investigate a drop in conversion after a UI release?",
      "Explain how you would validate a metric definition with product and engineering.",
      "What do you do when the data is incomplete but a decision is needed?",
    ],
    strengths: ["SQL", "experimentation", "storytelling"],
    gaps: ["causality vs correlation", "dashboard hygiene", "sampling bias"],
  },
  "Product Manager": {
    focus: "customer needs, prioritization, execution, and cross-functional leadership.",
    questions: [
      "How do you decide which feature to cut when scope is too large?",
      "Tell me about a time you disagreed with engineering or design.",
      "How do you measure whether a feature truly delivered value?",
    ],
    strengths: ["prioritization", "communication", "product discovery"],
    gaps: ["success metrics", "tradeoff framing", "roadmap discipline"],
  },
};

function buildCoachOutput(role: Role, level: Level, resumeText: string): CoachOutput {
  const playbook = rolePlaybooks[role];
  const keywordHints = resumeText
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 4)
    .slice(0, 5);

  const seniorityNote =
    level === "Junior"
      ? "Keep answers direct, show coachability, and lean on projects or internships."
      : level === "Mid"
        ? "Balance depth with delivery impact and show good judgment under constraints."
        : "Lead with strategy, tradeoffs, and measurable impact across teams and systems.";

  return {
    title: `${level} ${role} interview plan`,
    summary: `${playbook.focus} ${seniorityNote}`,
    questions: [...playbook.questions, `Based on your notes, expect follow-ups around ${keywordHints[0] ?? "your most recent project"}.`],
    strengths: [...playbook.strengths, keywordHints[0] ? `resume signal: ${keywordHints[0]}` : "clear project narrative"],
    gaps: playbook.gaps,
    answerFrame: [
      "State the outcome first, then the actions you took, then the measurable result.",
      "Use one concise example, one tradeoff, and one reflection on what you would improve.",
      "Close with why this experience makes you stronger for the target role.",
    ],
  };
}

function scoreReadiness(resumeText: string) {
  const lengthScore = Math.min(35, resumeText.trim().length / 15);
  const bulletScore = (resumeText.match(/[-*•]/g) ?? []).length * 8;
  const actionScore = (resumeText.match(/\b(built|led|improved|shipped|designed|owned|reduced|increased)\b/gi) ?? []).length * 10;
  return Math.min(100, Math.round(lengthScore + bulletScore + actionScore + 20));
}

export default function Home() {
  const [role, setRole] = useState<Role>("Frontend Engineer");
  const [level, setLevel] = useState<Level>("Mid");
  const [resumeText, setResumeText] = useState(
    "Built a customer-facing dashboard, improved load time, and collaborated with design to refine the flow."
  );

  const output = useMemo(() => buildCoachOutput(role, level, resumeText), [role, level, resumeText]);
  const readiness = useMemo(() => scoreReadiness(resumeText), [resumeText]);

  return (
    <main className="shell">
      <section className="hero">
        <div className="badge">AI Interview Preparation Assistant</div>
        <h1>Prep like the interview is tomorrow.</h1>
        <p className="lede">
          Generate role-specific mock questions, sharpen your stories, and get a practical answer frame without needing a backend or API key.
        </p>
      </section>

      <section className="grid">
        <div className="panel editor">
          <div className="panel-head">
            <div>
              <h2>Interview Profile</h2>
              <p>Set the role, level, and a short resume summary.</p>
            </div>
            <div className="score">Readiness {readiness}/100</div>
          </div>

          <label>
            Target role
            <select value={role} onChange={(event) => setRole(event.target.value as Role)}>
              {Object.keys(rolePlaybooks).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <label>
            Experience level
            <div className="segmented">
              {(["Junior", "Mid", "Senior"] as Level[]).map((item) => (
                <button
                  key={item}
                  className={item === level ? "segment active" : "segment"}
                  onClick={() => setLevel(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </label>

          <label>
            Resume summary
            <textarea
              value={resumeText}
              onChange={(event) => setResumeText(event.target.value)}
              rows={7}
              placeholder="Paste 3-5 lines about your recent work, projects, and impact."
            />
          </label>

          <div className="hint-box">
            <strong>Focus area</strong>
            <span>{rolePlaybooks[role].focus}</span>
          </div>
        </div>

        <div className="panel coach">
          <div className="panel-head">
            <div>
              <h2>{output.title}</h2>
              <p>{output.summary}</p>
            </div>
            <div className="score accent">Live coach</div>
          </div>

          <div className="card-stack">
            <article className="card">
              <h3>Mock questions</h3>
              <ul>
                {output.questions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ul>
            </article>

            <article className="card two-col">
              <div>
                <h3>Your strengths</h3>
                <ul>
                  {output.strengths.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Gaps to close</h3>
                <ul>
                  {output.gaps.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="card">
              <h3>Answer frame</h3>
              <ol>
                {output.answerFrame.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </article>
          </div>
        </div>
      </section>

      <section className="footer-strip">
        <div>
          <h3>Suggested next step</h3>
          <p>Run through the questions out loud, then tighten each answer to under 90 seconds.</p>
        </div>
        <div className="pill-row">
          <span className="pill">Role-specific</span>
          <span className="pill">Instant feedback</span>
          <span className="pill">No API key required</span>
        </div>
      </section>
    </main>
  );
}
