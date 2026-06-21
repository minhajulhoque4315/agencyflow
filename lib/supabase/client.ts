"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/types/database";
import { getOptionalSupabaseConfig } from "@/lib/supabase/config";

export function createClient() {
  const config = getOptionalSupabaseConfig();

  if (!config) {
    return null;
  }

  return createBrowserClient<Database>(config.url, config.anonKey);
}
