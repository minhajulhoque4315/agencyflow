import { ModulePage } from "@/components/dashboard/module-page";
import { modules } from "@/data/agency";

export default function PackagesPage() {
  return <ModulePage module={modules.packages} />;
}
