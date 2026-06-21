import { ModulePage } from "@/components/dashboard/module-page";
import { modules } from "@/data/agency";

export default function SettingsPage() {
  return <ModulePage module={modules.settings} />;
}
