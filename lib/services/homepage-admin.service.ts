"use server";

import { revalidateTag } from "next/cache";
import { adminRoles, requireRole } from "@/lib/auth";
import { homepageCacheTag } from "@/lib/services/homepage.service";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { ContentBlockRow, PageSectionRow, TableInsert, TableUpdate } from "@/types/database";

function getAgencyIdFromMetadata(value: unknown) {
  return typeof value === "string" ? value : null;
}

async function getAuthorizedCmsContext() {
  const { user } = await requireRole(adminRoles);
  const agencyId = getAgencyIdFromMetadata(user.app_metadata.agency_id);

  if (!agencyId) {
    throw new Error("Missing agency_id in Supabase app_metadata.");
  }

  const supabase = await createServerSupabaseClient();

  return {
    agencyId,
    supabase
  };
}

function revalidateHomepage() {
  revalidateTag(homepageCacheTag);
}

export async function createHomepageSection(
  values: Omit<TableInsert<"page_sections">, "agency_id">
): Promise<PageSectionRow> {
  const { agencyId, supabase } = await getAuthorizedCmsContext();
  const { data, error } = await supabase
    .from("page_sections")
    .insert({
      ...values,
      agency_id: agencyId
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  revalidateHomepage();
  return data;
}

export async function updateHomepageSection(
  sectionId: string,
  values: TableUpdate<"page_sections">
): Promise<PageSectionRow> {
  const { agencyId, supabase } = await getAuthorizedCmsContext();
  const { data, error } = await supabase
    .from("page_sections")
    .update(values)
    .eq("id", sectionId)
    .eq("agency_id", agencyId)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  revalidateHomepage();
  return data;
}

export async function setHomepageSectionActive(sectionId: string, isActive: boolean): Promise<PageSectionRow> {
  return updateHomepageSection(sectionId, {
    is_active: isActive,
    updated_at: new Date().toISOString()
  });
}

export async function removeHomepageSection(sectionId: string): Promise<PageSectionRow> {
  return updateHomepageSection(sectionId, {
    deleted_at: new Date().toISOString(),
    is_active: false,
    updated_at: new Date().toISOString()
  });
}

export async function reorderHomepageSections(
  sections: Array<{
    id: string;
    order_index: number;
  }>
) {
  const { agencyId, supabase } = await getAuthorizedCmsContext();

  for (const section of sections) {
    const { error } = await supabase
      .from("page_sections")
      .update({
        order_index: section.order_index,
        updated_at: new Date().toISOString()
      })
      .eq("id", section.id)
      .eq("agency_id", agencyId);

    if (error) {
      throw new Error(error.message);
    }
  }

  revalidateHomepage();
}

export async function upsertHomepageContentBlock(
  values: TableInsert<"content_blocks">
): Promise<ContentBlockRow> {
  const { agencyId, supabase } = await getAuthorizedCmsContext();
  const { data, error } = await supabase
    .from("content_blocks")
    .upsert({
      ...values,
      agency_id: agencyId
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  revalidateHomepage();
  return data;
}

export async function removeHomepageContentBlock(blockId: string): Promise<ContentBlockRow> {
  const { agencyId, supabase } = await getAuthorizedCmsContext();
  const { data, error } = await supabase
    .from("content_blocks")
    .update({
      deleted_at: new Date().toISOString(),
      is_active: false,
      updated_at: new Date().toISOString()
    })
    .eq("id", blockId)
    .eq("agency_id", agencyId)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  revalidateHomepage();
  return data;
}
