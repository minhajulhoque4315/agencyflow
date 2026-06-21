import { ModulePage } from "@/components/dashboard/module-page";
import { modules } from "@/data/agency";

export default function TeamPage() {
  return <ModulePage module={modules.team} />;
}
