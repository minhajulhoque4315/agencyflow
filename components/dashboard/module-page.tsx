import { ArrowUpRight, Filter, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import type { ModuleSummary } from "@/types/agency";

export function ModulePage({ module }: { module: ModuleSummary }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-clay">Admin Module</p>
          <h1 className="mt-2 text-3xl font-black tracking-normal text-ink">{module.title}</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-stone-600">{module.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {module.actions.map((action, index) => (
            <Button key={action} variant={index === 0 ? "primary" : "secondary"}>
              {action}
              {index === 0 ? <ArrowUpRight size={16} /> : null}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <p className="text-sm font-semibold text-stone-500">Current status</p>
          <p className="mt-3 text-3xl font-black text-ink">{module.status}</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-stone-500">Primary metric</p>
          <p className="mt-3 text-3xl font-black text-ink">{module.metric}</p>
        </Card>
      </div>

      <Card>
        <CardHeader
          title={`${module.title} Records`}
          description="Search, filter, create, edit, archive, and audit records from this operational table."
          action={<Badge tone="info">Tenant scoped</Badge>}
        />
        <div className="mb-4 flex flex-col gap-3 md:flex-row">
          <div className="flex min-h-11 flex-1 items-center gap-3 rounded-md border border-line px-3 text-sm text-stone-500">
            <Search size={18} />
            <span>Search records</span>
          </div>
          <Button variant="secondary">
            <Filter size={17} />
            Filters
          </Button>
        </div>
        <DataTable rows={module.records} />
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader title="Workflow" />
          <ol className="space-y-3 text-sm text-stone-700">
            <li>1. Create or import record</li>
            <li>2. Validate required fields</li>
            <li>3. Assign owner and visibility</li>
            <li>4. Publish, convert, approve, or archive</li>
          </ol>
        </Card>
        <Card>
          <CardHeader title="Permissions" />
          <div className="space-y-2 text-sm text-stone-700">
            <p>Role-based access controls determine visible actions.</p>
            <p>Critical updates are recorded in audit logs.</p>
          </div>
        </Card>
        <Card>
          <CardHeader title="Automation Hooks" />
          <div className="space-y-2 text-sm text-stone-700">
            <p>Status changes can trigger notifications and background jobs.</p>
            <p>AI summaries can be generated with permission-aware context.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
