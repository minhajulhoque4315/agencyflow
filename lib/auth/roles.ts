import type { User } from "@supabase/supabase-js";

export const roles = ["super_admin", "admin", "client", "team_member"] as const;

export type AppRole = (typeof roles)[number];

export const adminRoles: AppRole[] = ["super_admin", "admin", "team_member"];
export const clientRoles: AppRole[] = ["client"];

export function isAppRole(value: unknown): value is AppRole {
  return typeof value === "string" && roles.includes(value as AppRole);
}

export function getUserRole(user: User | null): AppRole | null {
  const role = user?.app_metadata?.role;
  return isAppRole(role) ? role : null;
}

export function getDefaultPathForRole(role: AppRole | null) {
  if (role === "client") {
    return "/client/dashboard";
  }

  return "/admin/dashboard";
}

export function canAccessAdmin(role: AppRole | null) {
  return role ? adminRoles.includes(role) : false;
}

export function canAccessClient(role: AppRole | null) {
  return role ? clientRoles.includes(role) : false;
}
