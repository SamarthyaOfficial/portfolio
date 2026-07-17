import { links, site } from "@/data/content";
import {
  ArrowIcon,
  FileIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "./icons";

const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-black transition-transform duration-200 hover:-translate-y-0.5 hover:bg-emerald-400 focus-visible:-translate-y-0.5";
const secondaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-fg transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[88vh] w-full max-w-content flex-col justify-center px-6 pb-16 pt-28 sm:px-8"
    >
      {/* Soft accent glow behind the hero — purely decorative. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]"
      />

      <div className="animate-fade-up">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Available for internships &amp; freelance
        </p>

        <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-fg sm:text-6xl">
          {site.name}
        </h1>

        <p className="mt-4 text-lg font-medium text-accent sm:text-xl">
          {site.title}
        </p>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {site.intro}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            className={primaryBtn}
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon width={18} height={18} />
            GitHub
          </a>
          <a
            className={secondaryBtn}
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedInIcon width={18} height={18} />
            LinkedIn
          </a>
          <a
            className={secondaryBtn}
            href={links.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileIcon width={18} height={18} />
            Resume
          </a>
          <a className={secondaryBtn} href={`mailto:${links.email}`}>
            <MailIcon width={18} height={18} />
            Email
          </a>
        </div>

        <a
          href="#projects"
          className="mt-12 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
        >
          See my work
          <ArrowIcon className="rotate-90" />
        </a>
      </div>
    </section>
  );
}
