import { Activity, AlertTriangle, CalendarClock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { activityFeed, adminStats, permissions, projects } from "@/data/agency";

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-clay">Command Center</p>
          <h1 className="mt-2 text-3xl font-black tracking-normal text-ink">Agency operations dashboard</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-stone-600">
            Monitor sales, delivery, billing, team workload, content health, and risk signals from one tenant-aware workspace.
          </p>
        </div>
        <Badge tone="success">All systems operational</Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {adminStats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <Card>
          <CardHeader title="Revenue Trend" description="Monthly booked revenue, collections, and forecast health." />
          <div className="grid h-72 items-end gap-3 sm:grid-cols-6">
            {[46, 62, 58, 74, 69, 88].map((height, index) => (
              <div className="flex h-full flex-col justify-end gap-3" key={height}>
                <div className="rounded-md bg-forest" style={{ height: `${height}%` }} />
                <span className="text-center text-xs font-semibold text-stone-500">M{index + 1}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="CRM Pipeline" description="$312K active pipeline across open deals." />
          <div className="space-y-4">
            {[
              ["New", 34, "info"],
              ["Qualified", 52, "success"],
              ["Proposal", 41, "warning"],
              ["Negotiation", 27, "danger"]
            ].map(([label, value, tone]) => (
              <div key={label as string}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-semibold text-ink">{label}</span>
                  <span className="text-stone-500">{value}%</span>
                </div>
                <Progress value={value as number} tone={tone as "info" | "success" | "warning" | "danger"} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            title="Projects At A Glance"
            description="Delivery health, client context, and current phase."
          />
          <div className="space-y-4">
            {projects.map((project) => (
              <div className="rounded-lg border border-line p-4" key={project.id}>
                <div className="mb-3 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-bold">{project.name}</h3>
                    <p className="text-sm text-stone-600">{project.client} / {project.phase}</p>
                  </div>
                  <Badge tone={project.health}>{project.status}</Badge>
                </div>
                <Progress value={project.progress} tone={project.health} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Recent Activity" description="Auditable operational events." />
          <div className="space-y-4">
            {activityFeed.map((item) => {
              const Icon = item.icon;
              return (
                <div className="flex gap-3" key={item.title}>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-shell text-forest">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink">{item.title}</p>
                    <p className="text-xs text-stone-500">{item.meta}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card>
          <CardHeader title="Risk Signals" />
          <div className="space-y-3 text-sm">
            <p className="flex items-center gap-2 font-semibold text-amber-800">
              <AlertTriangle size={17} /> 7 projects require manager review
            </p>
            <p className="flex items-center gap-2 font-semibold text-red-800">
              <CalendarClock size={17} /> 5 invoices are overdue
            </p>
            <p className="flex items-center gap-2 font-semibold text-sky-800">
              <Activity size={17} /> 12 leads have no follow-up
            </p>
          </div>
        </Card>

        <Card>
          <CardHeader title="Team Utilization" />
          <div className="space-y-4">
            {["Sarah Chen", "Leo Morgan", "Ava Brooks"].map((name, index) => (
              <div key={name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-semibold">{name}</span>
                  <span className="text-stone-500">{[82, 76, 44][index]}%</span>
                </div>
                <Progress value={[82, 76, 44][index]} tone={index === 2 ? "info" : "success"} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Permission Snapshot" />
          <div className="space-y-3">
            {permissions.slice(0, 4).map((permission) => (
              <div className="flex items-center justify-between rounded-md border border-line px-3 py-2" key={permission.module}>
                <span className="text-sm font-semibold">{permission.module}</span>
                <Badge tone={permission.edit ? "success" : "warning"}>{permission.special}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
