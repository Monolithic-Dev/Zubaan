import { DEMO_REFERENCE_DATE } from "../app/config";
export function Home({
  onPreflight,
  onHelp,
}: {
  onPreflight: () => void;
  onHelp: () => void;
}) {
  return (
    <section className="stack">
      <p className="eyebrow">Phase 01 · Voice feasibility</p>
      <h1>Speak. Understand. Agree. Track.</h1>
      <p>
        Zubaan is exploring clearer short daily-rate work arrangements. This
        screen checks browser voice capability only.
      </p>
      <div className="actions">
        <button onClick={onPreflight}>Check voice setup</button>
        <button className="secondary" onClick={onHelp}>
          How it works
        </button>
      </div>
      <article className="card">
        <strong>Synthetic example — not an agreement</strong>
        <p>Source: SAMPLE · Fixed demo reference date: {DEMO_REFERENCE_DATE}</p>
        <p>
          Fictional Raju and Suresh ji discuss painting for 3 days from 7 Dec
          2026 at ₹700 per day. Planned total if all days are worked: ₹2,100.
          ₹500 is a proposed advance, not money received. Payment due 13 Dec
          2026.
        </p>
      </article>
    </section>
  );
}
