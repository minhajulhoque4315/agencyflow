import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { getSupabaseConfig, hasSupabaseConfig } from "@/lib/supabase";
import { CmsConfigurationError } from "@/lib/services/cms-errors";
import type {
  AgencySettingsRow,
  BlogRow,
  CaseStudyRow,
  ContentBlockRow,
  Database,
  PackageRow,
  PageRow,
  PageSectionRow,
  ServiceRow,
  TestimonialRow
} from "@/types/database";

export type HomepageSection = PageSectionRow & {
  blocks: ContentBlockRow[];
};

export type HomepageData = {
  page: PageRow;
  settings: AgencySettingsRow[];
  sections: HomepageSection[];
  services: ServiceRow[];
  packages: PackageRow[];
  testimonials: TestimonialRow[];
  caseStudies: CaseStudyRow[];
  blogs: BlogRow[];
};

const HOMEPAGE_SLUG = "home";
const HOMEPAGE_CACHE_KEY = ["homepage", HOMEPAGE_SLUG];
const HOMEPAGE_CACHE_TAG = "homepage";
const REVALIDATE_SECONDS = 60;

function createPublicCmsClient() {
  const { url, anonKey } = getSupabaseConfig();

  return createClient<Database>(url, anonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
}

async function queryHomepageData(): Promise<HomepageData | null> {
  if (!hasSupabaseConfig()) {
    throw new CmsConfigurationError();
  }

  const supabase = createPublicCmsClient();

  const { data: page, error: pageError } = await supabase
    .from("pages")
    .select("*")
    .eq("slug", HOMEPAGE_SLUG)
    .eq("status", "published")
    .eq("is_active", true)
    .is("deleted_at", null)
    .maybeSingle();

  if (pageError) {
    throw new Error(pageError.message);
  }

  if (!page) {
    return null;
  }

  const [
    settingsResult,
    sectionsResult,
    blocksResult,
    servicesResult,
    packagesResult,
    testimonialsResult,
    caseStudiesResult,
    blogsResult
  ] = await Promise.all([
    supabase.from("agency_settings").select("*").eq("agency_id", page.agency_id),
    supabase
      .from("page_sections")
      .select("*")
      .eq("page_id", page.id)
      .eq("is_active", true)
      .is("deleted_at", null)
      .order("order_index", { ascending: true }),
    supabase
      .from("content_blocks")
      .select("*")
      .eq("page_id", page.id)
      .eq("is_active", true)
      .is("deleted_at", null)
      .order("order_index", { ascending: true }),
    supabase
      .from("services")
      .select("*")
      .eq("agency_id", page.agency_id)
      .eq("status", "published")
      .is("deleted_at", null)
      .order("sort_order", { ascending: true }),
    supabase
      .from("packages")
      .select("*")
      .eq("agency_id", page.agency_id)
      .eq("status", "published")
      .is("deleted_at", null)
      .order("sort_order", { ascending: true }),
    supabase
      .from("testimonials")
      .select("*")
      .eq("agency_id", page.agency_id)
      .eq("status", "published")
      .is("deleted_at", null)
      .order("sort_order", { ascending: true }),
    supabase
      .from("case_studies")
      .select("*")
      .eq("agency_id", page.agency_id)
      .eq("status", "published")
      .is("deleted_at", null)
      .order("sort_order", { ascending: true }),
    supabase
      .from("blogs")
      .select("*")
      .eq("agency_id", page.agency_id)
      .eq("status", "published")
      .is("deleted_at", null)
      .order("published_at", { ascending: false })
  ]);

  const results = [
    settingsResult,
    sectionsResult,
    blocksResult,
    servicesResult,
    packagesResult,
    testimonialsResult,
    caseStudiesResult,
    blogsResult
  ];

  const error = results.find((result) => result.error)?.error;

  if (error) {
    throw new Error(error.message);
  }

  const blocksBySectionId = new Map<string, ContentBlockRow[]>();

  for (const block of blocksResult.data ?? []) {
    const currentBlocks = blocksBySectionId.get(block.section_id) ?? [];
    currentBlocks.push(block);
    blocksBySectionId.set(block.section_id, currentBlocks);
  }

  return {
    page,
    settings: settingsResult.data ?? [],
    sections: (sectionsResult.data ?? []).map((section) => ({
      ...section,
      blocks: blocksBySectionId.get(section.id) ?? []
    })),
    services: servicesResult.data ?? [],
    packages: packagesResult.data ?? [],
    testimonials: testimonialsResult.data ?? [],
    caseStudies: caseStudiesResult.data ?? [],
    blogs: blogsResult.data ?? []
  };
}

export const getHomepageData = unstable_cache(queryHomepageData, HOMEPAGE_CACHE_KEY, {
  revalidate: REVALIDATE_SECONDS,
  tags: [HOMEPAGE_CACHE_TAG]
});

export const homepageCacheTag = HOMEPAGE_CACHE_TAG;
export const homepageRevalidateSeconds = REVALIDATE_SECONDS;
