import { person } from "../data/person.js";

// What is true today: three short answers, straight on the glass
export default function Now() {
  return (
    <dl className="now">
      {person.now.map(({ label, title, sub, href }) => {
        const away = href && !href.startsWith("#");
        return (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {href ? <a href={href} target={away ? "_blank" : undefined} rel="noreferrer">{title}{away && <span className="sr"> (opens in a new tab)</span>}</a> : <b>{title}</b>}
              <span>{sub}</span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
