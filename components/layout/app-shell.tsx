import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import type { NavGroup } from "@/types/agency";

export function AppShell({
  children,
  navigation,
  productName,
  portalLabel
}: {
  children: React.ReactNode;
  navigation: NavGroup[];
  productName: string;
  portalLabel: string;
}) {
  return (
    <div className="min-h-screen bg-shell text-ink">
      <div className="flex">
        <Sidebar navigation={navigation} productName={productName} portalLabel={portalLabel} />
        <div className="min-w-0 flex-1">
          <Topbar label={portalLabel} />
          <main className="px-4 py-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
