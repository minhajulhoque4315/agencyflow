import Link from "next/link";
import type { HomepageSection } from "@/lib/services/homepage.service";
import { getBlocksByType, getSectionAnchor, safeUrl } from "@/components/home/utils";

export function CTA({ section }: { section: HomepageSection }) {
  const ctas = getBlocksByType(section.blocks, "cta").filter((block) => block.label && safeUrl(block.url));

  if (!ctas.length && !section.title && !section.description && !section.subtitle) {
    return null;
  }

  return (
    <section className="bg-ink px-4 py-16 text-white" id={getSectionAnchor(section)}>
      <div className="mx-auto max-w-4xl text-center">
        {section.subtitle ? <p className="text-sm font-bold uppercase text-white/70">{section.subtitle}</p> : null}
        {section.title ? <h2 className="mt-3 text-4xl font-black">{section.title}</h2> : null}
        {section.description ? <p className="mt-4 text-base leading-7 text-white/75">{section.description}</p> : null}
        {ctas.length ? (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {ctas.map((cta) => {
              const href = safeUrl(cta.url);
              return href && cta.label ? (
                <Link
                  className="inline-flex min-h-11 items-center justify-center rounded-md bg-white px-5 text-sm font-semibold text-ink"
                  href={href}
                  key={cta.id}
                >
                  {cta.label}
                </Link>
              ) : null;
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
