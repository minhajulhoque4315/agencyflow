import { ModulePage } from "@/components/dashboard/module-page";
import { modules } from "@/data/agency";

export default function ProjectsPage() {
  return <ModulePage module={modules.projects} />;
}
