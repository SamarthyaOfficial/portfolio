import Reveal from "./Reveal";

/**
 * Shared section wrapper: consistent vertical rhythm, max width, and an
 * accessible heading (each section is a landmark with an aria-labelledby link).
 */
export default function Section({
  id,
  title,
  eyebrow,
  children,
}: {
  id: string;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="mx-auto w-full max-w-content scroll-mt-20 px-6 py-20 sm:px-8 sm:py-28"
    >
      <Reveal>
        <div className="mb-10 sm:mb-14">
          {eyebrow && (
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
              {eyebrow}
            </p>
          )}
          <h2
            id={headingId}
            className="text-3xl font-bold tracking-tight text-fg sm:text-4xl"
          >
            {title}
          </h2>
        </div>
      </Reveal>
      {children}
    </section>
  );
}
