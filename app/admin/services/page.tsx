import { ModulePage } from "@/components/dashboard/module-page";
import { modules } from "@/data/agency";

export default function ServicesPage() {
  return <ModulePage module={modules.services} />;
}
