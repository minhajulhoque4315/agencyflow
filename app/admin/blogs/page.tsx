import { ModulePage } from "@/components/dashboard/module-page";
import { modules } from "@/data/agency";

export default function BlogsPage() {
  return <ModulePage module={modules.blogs} />;
}
