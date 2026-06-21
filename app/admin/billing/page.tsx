import { ModulePage } from "@/components/dashboard/module-page";
import { modules } from "@/data/agency";

export default function BillingPage() {
  return <ModulePage module={modules.billing} />;
}
