import Nav from "@/components/Nav";
import ProjectCard from "@/components/ProjectCard";
import {
  profile,
  projects,
  skills,
  education,
  certifications,
} from "@/lib/data";

export default function Home() {
  return (
    <div id="top" className="flex flex-1 flex-col">
      <Nav />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        {/* Hero */}
        <section className="flex min-h-[80vh] flex-col justify-center py-20">
          <p className="mb-4 font-mono text-sm text-teal-300">Hi, my name is</p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            {profile.name}
          </h1>
          <h2 className="mt-3 text-2xl font-semibold text-white/50 sm:text-4xl">
            {profile.title}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            {profile.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-400"
            >
              View my work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-white/80 transition-colors hover:border-white/40 hover:text-white"
            >
              Get in touch
            </a>
          </div>
        </section>

        {/* About */}
        <Section id="about" title="About" index="01">
          <p className="max-w-3xl text-base leading-relaxed text-white/70">
            {profile.about}
          </p>
        </Section>

        {/* Skills */}
        <Section id="skills" title="Skills" index="02">
          <div className="grid gap-5 sm:grid-cols-2">
            {skills.map((s) => (
              <div
                key={s.group}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
              >
                <h3 className="mb-3 text-sm font-semibold text-indigo-300">
                  {s.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <span
                      key={i}
                      className="rounded-md bg-white/[0.06] px-2.5 py-1 text-xs text-white/70"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Projects" index="03">
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </Section>

        {/* Education + Certifications */}
        <Section id="education" title="Education & Certifications" index="04">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-5">
              {education.map((e) => (
                <div
                  key={e.degree}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <h3 className="font-semibold text-white">{e.degree}</h3>
                  <p className="text-sm text-white/70">{e.school}</p>
                  {e.period && (
                    <p className="mt-1 font-mono text-xs text-teal-300">{e.period}</p>
                  )}
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <h3 className="mb-3 text-sm font-semibold text-indigo-300">
                Certifications
              </h3>
              <ul className="space-y-2.5">
                {certifications.map((c) => (
                  <li key={c} className="flex gap-2 text-sm text-white/70">
                    <span className="mt-0.5 text-teal-300">✓</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Get In Touch" index="05">
          <div className="max-w-xl">
            <p className="mb-6 text-base leading-relaxed text-white/70">
              I&apos;m actively looking for AI / ML engineering and research
              opportunities. Whether you have a role in mind or just want to talk
              shop, my inbox is always open.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <a
                href={`mailto:${profile.email}`}
                className="text-indigo-300 transition-colors hover:text-indigo-200"
              >
                {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-300 transition-colors hover:text-indigo-200"
              >
                LinkedIn
              </a>
              <span className="text-white/60">{profile.phone}</span>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-white/10 py-8">
        <p className="text-center font-mono text-xs text-white/40">
          Built by {profile.name} with Next.js & Tailwind CSS
        </p>
      </footer>
    </div>
  );
}

function Section({
  id,
  title,
  index,
  children,
}: {
  id: string;
  title: string;
  index: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-white/5 py-16">
      <div className="mb-8 flex items-center gap-3">
        <span className="font-mono text-sm text-teal-300">{index}.</span>
        <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        <div className="ml-4 h-px flex-1 bg-white/10" />
      </div>
      {children}
    </section>
  );
}
