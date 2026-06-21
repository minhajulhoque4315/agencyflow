import type { AppRole } from "@/lib/auth/roles";
import { isAppRole } from "@/lib/auth/roles";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function assignUserRole(userId: string, role: AppRole) {
  if (!isAppRole(role)) {
    throw new Error(`Invalid role: ${role}`);
  }

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase.auth.admin.updateUserById(userId, {
    app_metadata: {
      role
    }
  });

  if (error) {
    throw new Error(error.message);
  }

  return data.user;
}
