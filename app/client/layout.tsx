import { AppShell } from "@/components/layout/app-shell";
import { agencySettings, clientNavigation } from "@/data/agency";
import { clientRoles, requireRole } from "@/lib/auth";
import { hasSupabaseConfig } from "@/lib/supabase";

export default async function ClientLayout({ children }: { children: React.ReactNode }) {
  if (hasSupabaseConfig()) {
    await requireRole(clientRoles);
  }

  return (
    <AppShell navigation={clientNavigation} productName={agencySettings.name} portalLabel="Client Portal">
      {children}
    </AppShell>
  );
}
