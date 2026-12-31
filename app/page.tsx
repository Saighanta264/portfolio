import ProjectFigure from "@/components/ProjectFigure";
import SideNav from "@/components/SideNav";
import { certifications, earlierProjects, education, experience, profile, projects, skills } from "@/lib/data";

const nav = [
  ...projects.map((p) => ({ id: p.id, label: p.name })),
  { id: "background", label: "Background" },
  { id: "contact", label: "Contact" },
];

function Out({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <div className="page" id="top">
      <header className="side">
        <div>
          <h1>{profile.name}</h1>
          <p className="role">
            {profile.title} in {profile.location}
          </p>
          <p className="intro">{profile.tagline}</p>
          <p className="buttons">
            <a className="btn main" href="#contact">
              Contact me
            </a>
            <Out className="btn" href={profile.github}>
              GitHub
            </Out>
            <Out className="btn" href={profile.linkedin}>
              LinkedIn
            </Out>
          </p>
        </div>
        <SideNav items={nav} />
      </header>

      <main>
        <h2 className="section-title">Projects</h2>
        {projects.map((p) => (
          <article key={p.id} id={p.id}>
            <h3>{p.name}</h3>
            <p className="summary">{p.summary}</p>
            <ProjectFigure figure={p.figure} />
            <ul className="points">
              {p.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="tools">Built with {p.tools}</p>
            <p className="links">
              {p.repo && <Out href={p.repo}>View code</Out>}
              {p.report && <Out href={p.report}>Read report</Out>}
              {!p.repo && <span>The code isn’t public. Ask me for a walkthrough.</span>}
            </p>
          </article>
        ))}

        <section id="background">
          <h2>Background</h2>
          <p className="summary">{profile.about}</p>

          {experience.length > 0 && (
            <>
              <h3>Experience</h3>
              {experience.map((j) => (
                <div className="row" key={`${j.company}-${j.period}`}>
                  <span>{j.period}</span>
                  <div>
                    <b>
                      {j.role}, {j.company}
                    </b>
                    <ul className="points">
                      {j.points.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </>
          )}

          <h3>Education</h3>
          {education.map((e) => (
            <p key={e.degree}>
              <b>{e.degree}</b>
              <br />
              {e.school}
              {e.period && `, ${e.period}`}
            </p>
          ))}

          <h3>Skills</h3>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>

          <h3>Courses</h3>
          <ul className="points">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <h3>Earlier projects</h3>
          {earlierProjects.map((p) => (
            <p key={p.repo}>
              <Out href={p.repo}>{p.name}</Out>
              <br />
              {p.note}
            </p>
          ))}
        </section>

        <footer id="contact">
          <h2>Contact</h2>
          <p className="summary">I’m looking for an AI or ML engineering role. Email is the best way to reach me.</p>
          <p className="mail">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <p>{profile.phone}</p>
        </footer>
      </main>
    </div>
  );
}
