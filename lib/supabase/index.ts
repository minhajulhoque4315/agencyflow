export { createSupabaseAdminClient } from "@/lib/supabase/admin";
export { createClient } from "@/lib/supabase/client";
export {
  getOptionalSupabaseConfig,
  getSupabaseConfig,
  getSupabaseServiceRoleConfig,
  hasSupabaseConfig,
  logSupabaseConfigurationError,
  SUPABASE_CONFIGURATION_ERROR
} from "@/lib/supabase/config";
export { updateSession } from "@/lib/supabase/middleware";
export { createServerSupabaseClient } from "@/lib/supabase/server";
