import {
  achievements,
  certifications,
  education,
  type Credential,
} from "@/data/content";
import Reveal from "./Reveal";
import Section from "./Section";

const card = "h-full rounded-xl border border-border bg-surface p-6";
const heading = "mb-4 text-sm font-semibold uppercase tracking-widest text-accent";

function CredentialCard({ label, items }: { label: string; items: Credential[] }) {
  return (
    <div className={card}>
      <h3 className={heading}>{label}</h3>
      <ul className="space-y-5">
        {items.map((item) => (
          <li key={item.title}>
            <p className="text-sm font-semibold text-fg">{item.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
            {item.meta && <p className="mt-1 text-xs text-muted">{item.meta}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education & achievements">
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <CredentialCard label="Education" items={education} />
        </Reveal>
        <Reveal delay={80}>
          <CredentialCard label="Certifications" items={certifications} />
        </Reveal>
        <div className="md:col-span-2">
          <Reveal>
            <div className={card}>
              <h3 className={heading}>Achievements</h3>
              <ul className="list-disc space-y-2 pl-5 text-sm text-muted">
                {achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
