import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CmsSetupRequired } from "@/components/home/CmsSetupRequired";
import { HomeRenderer } from "@/components/home/HomeRenderer";
import { asObject } from "@/components/home/utils";
import { CmsConfigurationError } from "@/lib/services/cms-errors";
import { getHomepageData, type HomepageData } from "@/lib/services/homepage.service";
import type { Json } from "@/types/database";

export const revalidate = 60;

function getSettingValue(data: HomepageData, key: string) {
  return data.settings.find((setting) => setting.setting_key === key)?.setting_value;
}

function getSettingString(data: HomepageData, key: string, property: string) {
  const value = asObject(getSettingValue(data, key) ?? null)[property];
  return typeof value === "string" ? value : undefined;
}

function toMetadataUrl(value: string | null | undefined) {
  if (!value) {
    return undefined;
  }

  try {
    return new URL(value);
  } catch {
    return undefined;
  }
}

function serializeJsonLd(value: Json) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getHomepageData().catch((error: unknown) => {
    if (error instanceof CmsConfigurationError) {
      return null;
    }

    throw error;
  });

  if (!data) {
    return {};
  }

  const title = data.page.seo_title ?? data.page.title ?? getSettingString(data, "seo", "title");
  const description =
    data.page.seo_description ?? data.page.description ?? getSettingString(data, "seo", "description");
  const ogTitle = data.page.og_title ?? title;
  const ogDescription = data.page.og_description ?? description;
  const ogImage = data.page.og_image_url ?? getSettingString(data, "seo", "og_image_url");
  const canonical = data.page.canonical_url ?? getSettingString(data, "seo", "canonical_url");

  return {
    title,
    description,
    alternates: canonical
      ? {
          canonical
        }
      : undefined,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      images: ogImage ? [{ url: ogImage }] : undefined,
      url: canonical,
      siteName: getSettingString(data, "agency_profile", "name")
    },
    metadataBase: toMetadataUrl(canonical)
  };
}

export default async function HomePage() {
  const data = await getHomepageData().catch((error: unknown) => {
    if (error instanceof CmsConfigurationError) {
      return null;
    }

    throw error;
  });

  if (!data) {
    return (
      <CmsSetupRequired
        description="The homepage is CMS-driven and cannot render until Supabase environment variables and published homepage records exist."
        items={[
          "Create .env.local from .env.example",
          "Set NEXT_PUBLIC_SUPABASE_URL",
          "Set NEXT_PUBLIC_SUPABASE_ANON_KEY",
          "Create pages.slug = home",
          "Create active page_sections and content_blocks"
        ]}
        title="CMS setup required"
      />
    );
  }

  if (!data.sections.length) {
    notFound();
  }

  const structuredData = data.page.structured_data;

  return (
    <>
      <HomeRenderer data={data} />
      {structuredData ? (
        <script
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(structuredData)
          }}
          type="application/ld+json"
        />
      ) : null}
    </>
  );
}
