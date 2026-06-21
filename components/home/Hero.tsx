import Image from "next/image";
import Link from "next/link";
import type { HomepageSection } from "@/lib/services/homepage.service";
import { getBlock, getMediaAlt, getMediaUrl, safeUrl } from "@/components/home/utils";

export function Hero({ section }: { section: HomepageSection }) {
  const headline = getBlock(section.blocks, "headline")?.title ?? section.title;
  const subheadline = getBlock(section.blocks, "subheadline")?.description ?? section.description;
  const primaryCta = getBlock(section.blocks, "primary_cta");
  const secondaryCta = getBlock(section.blocks, "secondary_cta");
  const background = getBlock(section.blocks, "background_image");
  const backgroundUrl = getMediaUrl(background?.media ?? section.media);
  const ctas = [primaryCta, secondaryCta].filter((block) => block?.label && safeUrl(block.url));

  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-shell">
      {backgroundUrl ? (
        <Image
          alt={getMediaAlt(background?.media ?? section.media)}
          className="absolute inset-0 -z-10 object-cover opacity-20"
          fill
          priority
          src={backgroundUrl}
          sizes="100vw"
        />
      ) : null}
      <div className="absolute inset-0 -z-10 bg-shell/80" />
      <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-10 px-4 py-20">
        <div>
          {section.subtitle ? <p className="text-sm font-bold uppercase text-clay">{section.subtitle}</p> : null}
          {headline ? (
            <h1 className="mt-5 max-w-5xl text-5xl font-black tracking-normal text-ink md:text-7xl">
              {headline}
            </h1>
          ) : null}
          {subheadline ? <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-700">{subheadline}</p> : null}
          {ctas.length ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {ctas.map((cta) => {
                const href = safeUrl(cta?.url ?? null);
                return href && cta?.label ? (
                  <Link
                    className="inline-flex min-h-11 items-center justify-center rounded-md bg-forest px-5 text-sm font-semibold text-white transition hover:bg-ink"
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
      </div>
    </section>
  );
}
