import { links } from "@/data/content";
import Reveal from "./Reveal";
import Section from "./Section";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something">
      <Reveal>
        <div className="max-w-2xl rounded-2xl border border-border bg-surface p-8 sm:p-10">
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m open to internships, freelance work, and interesting
            collaborations. The fastest way to reach me is email — I usually
            reply within a day.
          </p>

          <a
            href={`mailto:${links.email}`}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-black transition-transform duration-200 hover:-translate-y-0.5 hover:bg-emerald-400"
          >
            <MailIcon width={18} height={18} />
            {links.email}
          </a>

          <div className="mt-8 flex items-center gap-3 border-t border-border pt-6">
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-border p-2.5 text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <GitHubIcon />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-border p-2.5 text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
