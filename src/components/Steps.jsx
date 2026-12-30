import "../styles/steps.css";
import Icon from "./Icon.jsx";

/*
  How a project works, step by step. A step with a stop sign is a check that can end it.
  look: "chain" (small steps that wrap like words), "flow" (boxes in a row when there is room, else a chain)
        and "list" (one under the other, on a card)
*/
function Step({ step: [name, note, check] }) {
  return (
    <span className={`step${check ? " check" : ""}`}>
      <b>{check ? <Icon name="stop" /> : null}{name}{check ? <span className="sr"> (check)</span> : null}</b>
      {note && <span>{note}</span>}
    </span>
  );
}

export default function Steps({ steps, look = "chain" }) {
  return (
    <ol className={`steps ${look}`}>
      {steps.map((s, i) => (
        <li key={i}>
          {i > 0 && look !== "list" && <Arrow />}
          {Array.isArray(s[0]) ? <span className="step-side">{s.map((x) => <Step key={x[0]} step={x} />)}</span> : <Step step={s} />}
        </li>
      ))}
    </ol>
  );
}

function Arrow() {
  return <svg className="arrow" viewBox="0 0 40 24" aria-hidden="true"><path d="M2 12h34M27 3l9 9-9 9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
