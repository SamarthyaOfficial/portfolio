import { about } from "@/data/content";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="A bit about me">
      <div className="max-w-3xl space-y-5">
        {about.map((paragraph, i) => (
          <Reveal key={i} delay={i * 80}>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {paragraph}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
