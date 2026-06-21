import type { ContentBlockRow, Json, PageSectionRow } from "@/types/database";

type JsonObject = Record<string, Json | undefined>;

export function asObject(value: Json): JsonObject {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

export function asArray(value: Json): Json[] {
  return Array.isArray(value) ? value : [];
}

export function getBlock(blocks: ContentBlockRow[], key: string) {
  return blocks.find((block) => block.block_key === key);
}

export function getBlocksByType(blocks: ContentBlockRow[], type: string) {
  return blocks.filter((block) => block.type === type);
}

export function getMediaUrl(media: Json) {
  const value = asObject(media).url;
  return typeof value === "string" ? safeUrl(value) : null;
}

export function getMediaAlt(media: Json) {
  const value = asObject(media).alt;
  return typeof value === "string" ? value : "";
}

export function getSectionLimit(section: PageSectionRow) {
  const value = asObject(section.settings).limit;
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

export function safeUrl(value: string | null) {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.toString() : null;
  } catch {
    return value.startsWith("/") ? value : null;
  }
}

export function getSectionAnchor(section: PageSectionRow) {
  const value = asObject(section.settings).anchor;
  return typeof value === "string" ? value : undefined;
}
