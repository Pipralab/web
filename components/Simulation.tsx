"use client";

import { useEffect, useRef, useState } from "react";
import { store } from "@/lib/scroll";
import { useReducedMotion } from "./Experience";

const STAGES = ["Input", "Knowledge retrieval", "Processing", "Decision", "Execution", "Feedback"] as const;

const SCENARIOS = [
  {
    id: "support",
    name: "Customer support request",
    steps: [
      "Ticket arrives: “My invoice shows the wrong VAT rate.”",
      "Pull the customer’s account, the invoice, billing policy and similar resolved tickets.",
      "Classify intent as a billing correction; extract invoice ID and the expected rate.",
      "Inside policy and high confidence → correct automatically. Otherwise → route to a person with a summary.",
      "Reissue the invoice through the billing API and reply with the corrected PDF.",
      "Customer confirms. The outcome is logged and sharpens future routing thresholds.",
    ],
  },
  {
    id: "docs",
    name: "Document processing",
    steps: [
      "A 40-page supplier contract lands as a scanned PDF.",
      "Load the clause library, approved terms and this supplier’s history.",
      "OCR, segment into clauses, extract parties, dates, payment and liability terms.",
      "Compare against standard terms; mark every deviation with its severity.",
      "Fill the contract register and send legal only the clauses that need a human.",
      "Legal’s accept / reject decisions feed back into the deviation rules.",
    ],
  },
  {
    id: "leads",
    name: "Lead qualification",
    steps: [
      "Inbound form: a 50-person logistics firm asking about route automation.",
      "Check CRM history, ideal-customer criteria and public company data.",
      "Score fit and intent; summarise the need in two lines for sales.",
      "High fit → book a discovery call. Low fit → helpful resources, no hard sell.",
      "Create the CRM record, propose meeting slots, assign an owner.",
      "Won / lost outcomes recalibrate the scoring weights each month.",
    ],
  },
  {
    id: "ops",
    name: "Workflow automation",
    steps: [
      "A new hire is added to the HR system.",
      "Fetch the role template, access policies and team equipment standards.",
      "Work out accounts, hardware, training and the order they depend on.",
      "Standard access → approve. Privileged access → escalate to an admin.",
      "Provision accounts, order the laptop, schedule onboarding sessions.",
      "Completion times are tracked; slow steps surface for redesign.",
    ],
  },
] as const;

// node centres in the 1000×440 drawing; orthogonal routes between them
const NODES: [number, number][] = [[90, 130], [290, 130], [490, 130], [690, 130], [890, 130], [490, 340]];
const EDGES = [
  "M90 130H290",
  "M290 130H490",
  "M490 130H690",
  "M690 130H890",
  "M890 130V340H490",
  "M490 340H290V130", // feedback re-enters at knowledge
];

export default function Simulation() {
  const [sc, setSc] = useState(0);
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  const [choice, setPlaying] = useState<boolean | null>(null);
  const playing = choice ?? !reduced; // autoplay unless the visitor asked for less motion
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const packet = useRef<SVGRectElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % 6), step === 5 ? 3200 : 2400);
    return () => clearTimeout(id);
  }, [playing, inView, step]);

  // packet travels the edge that led to the current stage
  useEffect(() => {
    const el = packet.current!;
    const place = (x: number, y: number) => el.setAttribute("transform", `translate(${x - 9} ${y - 9})`);
    if (step === 0) return place(...NODES[0]);
    const path = paths.current[step - 1]!;
    const len = path.getTotalLength();
    if (store.reduced) return place(...NODES[step]);
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 900);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      const p = path.getPointAtLength(len * e);
      place(p.x, p.y);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [step]);

  const S = SCENARIOS[sc];

  return (
    <div ref={root} className="grid gap-8 lg:grid-cols-[1fr_minmax(280px,360px)] items-start">
      <div>
        <fieldset className="flex flex-wrap gap-2 mb-6">
          <legend className="label mb-3 opacity-80">Select a business problem</legend>
          {SCENARIOS.map((s, i) => (
            <label key={s.id} className="chip" data-on={i === sc}>
              <input
                type="radio"
                name="scenario"
                className="sr-only"
                checked={i === sc}
                onChange={() => (setSc(i), setStep(0))}
              />
              {s.name}
            </label>
          ))}
        </fieldset>

        <svg viewBox="0 0 1000 440" className="hidden sm:block w-full h-auto" role="img" aria-label={`Workflow diagram, current stage: ${STAGES[step]}`}>
          {EDGES.map((d, i) => (
            <path
              key={i}
              ref={(el) => void (paths.current[i] = el)}
              d={d}
              fill="none"
              stroke="currentColor"
              strokeWidth={i < step || (step === 0 && i === 5) ? 3 : 1.5}
              strokeDasharray={i === 5 ? "6 8" : undefined}
              opacity={i < step ? 1 : 0.45}
            />
          ))}
          {NODES.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`} className="cursor-pointer" onClick={() => (setStep(i), setPlaying(false))}>
              <rect x={-30} y={-24} width={60} height={60} fill="#151515" />
              <rect x={-36} y={-36} width={60} height={60} fill={i === step ? "#D7F45B" : i < step ? "#FFFFFF" : "#3269F6"} stroke="#FFFFFF" strokeWidth={2} />
              <text x={-6} y={-2} textAnchor="middle" className="svg-mono" fontSize={13} fill={i === step || i < step ? "#151515" : "#FFFFFF"}>
                {String(i + 1).padStart(2, "0")}
              </text>
              <text x={-6} y={i === 5 ? 58 : -52} textAnchor="middle" className="svg-mono" fontSize={14} fill="currentColor">
                {STAGES[i].toUpperCase()}
              </text>
            </g>
          ))}
          <rect ref={packet} width={18} height={18} fill="#FF6334" stroke="#151515" strokeWidth={2} />
        </svg>
        {/* phones: the same pipeline as a vertical route */}
        <ol className="sm:hidden border-l-2 border-current ml-4" aria-hidden>
          {STAGES.map((st, i) => (
            <li key={st} className="relative -ml-[17px] flex items-center gap-4 py-2.5" onClick={() => (setStep(i), setPlaying(false))}>
              <span
                className="grid h-8 w-8 shrink-0 place-items-center border-2 border-white font-mono text-xs transition-colors"
                style={{ background: i === step ? "#D7F45B" : i < step ? "#FFFFFF" : "#3269F6", color: i <= step ? "#151515" : "#FFFFFF" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={`label ${i === step ? "" : "opacity-70"}`}>{st}</span>
              {i === step && <span className="ml-auto h-3 w-3 bg-orange border-2 border-carbon" />}
            </li>
          ))}
        </ol>
      </div>

      <div className="border-t-2 border-current pt-5" aria-live="polite">
        <p className="label opacity-80">
          Stage {step + 1} / 6 · {S.name}
        </p>
        <h3 className="mt-2 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-none font-semibold">{STAGES[step]}</h3>
        <p className="mt-4 text-lg leading-snug min-h-[5.5em]">{S.steps[step]}</p>
        <div className="mt-6 flex gap-2">
          <button className="btn-line" onClick={() => setStep((s) => (s + 5) % 6)} aria-label="Previous stage">←</button>
          <button className="btn-line" onClick={() => setPlaying(!playing)}>{playing ? "Pause" : "Play"}</button>
          <button className="btn-line" onClick={() => setStep((s) => (s + 1) % 6)} aria-label="Next stage">→</button>
        </div>
        <p className="mt-6 text-sm opacity-80 max-w-[34ch]">
          Illustrative workflow. A conceptual model of how we design these systems, not a live AI running in your browser.
        </p>
      </div>
    </div>
  );
}
