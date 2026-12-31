import type { Figure } from "@/lib/data";

export default function ProjectFigure({ figure: f }: { figure: Figure }) {
  return (
    <figure className="figure">
      <figcaption>{f.title}</figcaption>

      {f.kind === "steps" && (
        <>
          <ol className="steps">
            {f.steps.map((s) => (
              <li key={s.name}>
                <b>{s.name}</b>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>
          {f.loop && <p className="note">{f.loop}</p>}
        </>
      )}

      {f.kind === "run" && (
        <div className="run">
          <p>{f.task}</p>
          <ol>
            {f.lines.map((l, i) => (
              <li key={i} data-state={l.state}>
                <span>{l.did}</span>
                <b>{l.result}</b>
              </li>
            ))}
          </ol>
        </div>
      )}

      {f.kind === "bars" && (
        <>
          <dl className="bars">
            {f.mark && (
              <div className="mark" aria-hidden="true">
                <span style={{ left: `${(f.mark.value / f.max) * 100}%` }}>{f.mark.label}</span>
              </div>
            )}
            {f.bars.map((b) => (
              <div key={b.label}>
                <dt>{b.label}</dt>
                <dd>
                  <i className={b.good ? "good" : undefined} style={{ width: `${(b.value / f.max) * 100}%` }}>
                    <b>{b.text}</b>
                  </i>
                  {f.mark && <s style={{ left: `${(f.mark.value / f.max) * 100}%` }} />}
                </dd>
              </div>
            ))}
          </dl>
          {f.note && <p className="note">{f.note}</p>}
        </>
      )}
    </figure>
  );
}
