import { person } from "../data/person.js";

// How you work, in one sentence. The second half is the quieter one.
export default function Belief() {
  const [first, second] = person.belief;
  return (
    <section className="belief" aria-label="How I work">
      <div className="wrap"><p>{first} <span>{second}</span></p></div>
    </section>
  );
}
