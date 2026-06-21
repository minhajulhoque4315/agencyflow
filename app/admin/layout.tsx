import { AppShell } from "@/components/layout/app-shell";
import { adminRoles, requireRole } from "@/lib/auth";
import { adminNavigation, agencySettings } from "@/data/agency";
import { hasSupabaseConfig } from "@/lib/supabase";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (hasSupabaseConfig()) {
    await requireRole(adminRoles);
  }

  return (
    <AppShell navigation={adminNavigation} productName={agencySettings.name} portalLabel="Admin Panel">
      {children}
    </AppShell>
  );
}
