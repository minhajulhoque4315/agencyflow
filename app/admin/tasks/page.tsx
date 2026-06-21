import { ModulePage } from "@/components/dashboard/module-page";
import { modules } from "@/data/agency";

export default function TasksPage() {
  return <ModulePage module={modules.tasks} />;
}
