"use client";

import { useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const nextActions = [
  { href: "/learn", label: "Find learning resources" },
  { href: "/build", label: "Explore project guides" },
  { href: "/tools", label: "Explore workflow tools" },
  { href: "/opportunities", label: "Browse opportunities" },
  { href: "/invest", label: "Explore finance foundations" },
];
const stages = [
  { title: "Skill", description: "Master a tool or concept.", action: "Choose one skill and practice it with a small exercise." },
  { title: "Portfolio", description: "Curate your best work.", action: "Collect a few examples that show what you can do." },
  { title: "Proof of work", description: "Document the how.", action: "Explain the problem, your approach and the result in a short case study." },
  { title: "Client", description: "Provide real value.", action: "Find a problem you can help someone solve and agree on a clear scope." },
  { title: "Income", description: "Get paid for capability.", action: "Deliver the agreed work, collect feedback and improve your process." },
];

export default function IncomeProgression() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <section className="income-progression" aria-labelledby="income-heading">
      <div className="eyebrow">The earning pathway</div>
      <h2 id="income-heading">From capability to income</h2>
      <p className="progression-intro">Explore each step in turning a skill into useful work.</p>
      <div className="income-stages" role="group" aria-label="Earning stages">
        <div className="income-track" aria-hidden="true"><span style={{ "--stage-progress": active / (stages.length - 1) } as CSSProperties} /></div>
        {stages.map((item, index) => (
          <button type="button" key={item.title} aria-pressed={active === index} aria-controls="income-panel" onClick={() => setActive(index)}>
            <span className="income-number">{String(index + 1).padStart(2, "0")}</span>
            <strong>{item.title}</strong><span className="income-description">{item.description}</span>
          </button>
        ))}
      </div>
      <div id="income-panel" className="income-panel" aria-live="polite">
        <div key={active} className="stage-content">
          <div className="meta-label">Step {active + 1} / {stages.length}</div>
          <h3>{stage.title}</h3><p>{stage.action}</p>
          <Link className="text-link" href={nextActions[active].href}>{nextActions[active].label} <ArrowRight size={16} /></Link>
        </div>
        {active < stages.length - 1 && <button type="button" className="button-quiet" onClick={() => setActive(active + 1)}>Next step <ArrowRight size={16} /></button>}
      </div>
    </section>
  );
}

