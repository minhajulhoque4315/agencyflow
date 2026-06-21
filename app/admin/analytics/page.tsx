import { ModulePage } from "@/components/dashboard/module-page";
import { modules } from "@/data/agency";

export default function AnalyticsPage() {
  return <ModulePage module={modules.analytics} />;
}
