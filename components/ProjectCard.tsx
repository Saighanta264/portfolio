import type { Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-indigo-400/40 hover:bg-white/[0.06]">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold text-white">{project.name}</h3>
      </div>

      {project.metric && (
        <span className="mb-3 w-fit rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 font-mono text-xs text-teal-200">
          {project.metric}
        </span>
      )}

      <p className="mb-4 text-sm leading-relaxed text-white/70">{project.blurb}</p>

      <ul className="mb-5 space-y-1.5">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-2 text-sm text-white/60">
            <span className="mt-1 text-indigo-400">▹</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <div className="mb-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-md bg-white/[0.06] px-2 py-1 font-mono text-[11px] text-white/60"
            >
              {s}
            </span>
          ))}
        </div>
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300 transition-colors hover:text-indigo-200"
        >
          View code
          <span aria-hidden>→</span>
        </a>
      </div>
    </article>
  );
}
