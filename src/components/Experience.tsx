import { experience } from "@/data/content";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <div className="space-y-6">
        {experience.map((job, i) => (
          <Reveal key={job.org} delay={i * 80}>
            <article className="rounded-xl border border-border bg-surface p-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl font-semibold tracking-tight text-fg">
                  {job.role}
                </h3>
                <p className="text-sm text-muted">{job.period}</p>
              </div>
              <p className="mt-1 text-sm font-medium text-accent">{job.org}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
