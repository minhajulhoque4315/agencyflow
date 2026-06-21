import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export type AgencyflowDatabaseClient = SupabaseClient<Database>;

export async function getDatabaseClient() {
  return createServerSupabaseClient();
}
