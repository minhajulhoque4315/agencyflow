export { assignUserRole } from "@/lib/auth/admin";
export { signInWithPassword, signOut } from "@/lib/auth/actions";
export {
  adminRoles,
  canAccessAdmin,
  canAccessClient,
  clientRoles,
  getDefaultPathForRole,
  getUserRole,
  isAppRole,
  roles
} from "@/lib/auth/roles";
export type { AppRole } from "@/lib/auth/roles";
export { getCurrentUser, getCurrentUserRole, requireRole, requireUser } from "@/lib/auth/session";
