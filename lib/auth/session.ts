import { redirect } from "next/navigation";
import type { AppRole } from "@/lib/auth/roles";
import { getDefaultPathForRole, getUserRole } from "@/lib/auth/roles";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function getCurrentUser() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error
  } = await supabase.auth.getUser();

  if (error) {
    return null;
  }

  return user;
}

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function getCurrentUserRole() {
  const user = await getCurrentUser();
  return getUserRole(user);
}

export async function requireRole(allowedRoles: AppRole[]) {
  const user = await requireUser();
  const role = getUserRole(user);

  if (!role || !allowedRoles.includes(role)) {
    redirect(getDefaultPathForRole(role));
  }

  return {
    user,
    role
  };
}
