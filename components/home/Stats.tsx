import type { HomepageSection } from "@/lib/services/homepage.service";
import { getSectionAnchor } from "@/components/home/utils";

export function Stats({ section }: { section: HomepageSection }) {
  if (!section.blocks.length && !section.title && !section.description && !section.subtitle) {
    return null;
  }

  return (
    <section className="border-y border-line bg-white" id={getSectionAnchor(section)}>
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 max-w-3xl">
          {section.subtitle ? <p className="text-sm font-bold uppercase text-clay">{section.subtitle}</p> : null}
          {section.title ? <h2 className="mt-2 text-3xl font-black text-ink">{section.title}</h2> : null}
          {section.description ? <p className="mt-4 text-sm leading-6 text-stone-700">{section.description}</p> : null}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {section.blocks.map((block) => (
            <article className="rounded-lg border border-line bg-shell p-5" key={block.id}>
              {block.value ? <p className="text-4xl font-black text-forest">{block.value}</p> : null}
              {block.label ? <h3 className="mt-3 text-sm font-bold text-ink">{block.label}</h3> : null}
              {block.description ? <p className="mt-2 text-sm leading-6 text-stone-600">{block.description}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
