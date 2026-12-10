/**
 * Temporary page body used while a route waits for its build phase.
 * Removed as each page is built.
 */
export function PagePlaceholder({
  eyebrow,
  title,
  phase,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  phase: number;
  dark?: boolean;
}) {
  return (
    <section
      data-theme={dark ? "dark" : "light"}
      className={`section-pad ${dark ? "bg-charcoal text-cream" : "bg-cream text-ink"}`}
    >
      <div className="site-container min-h-[50vh]">
        <p className={`eyebrow ${dark ? "text-orange" : "text-orange-text"}`}>{eyebrow}</p>
        <h1 className="display mt-6 max-w-[900px] text-h1">{title}</h1>
        <p className={`mt-8 max-w-[520px] text-[17px] ${dark ? "text-cream/68" : "text-ink-body"}`}>
          [PLACEHOLDER] This page is built in phase {phase}.
        </p>
      </div>
    </section>
  );
}
