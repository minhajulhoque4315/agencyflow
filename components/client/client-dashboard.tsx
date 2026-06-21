import { CalendarDays, Download, MessageSquareText, Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { clientActions, clientStats, invoices, projects } from "@/data/agency";
import { formatMoney } from "@/lib/utils";

export function ClientDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-clay">Client Portal</p>
          <h1 className="mt-2 text-3xl font-black tracking-normal text-ink">Welcome back, Acme Studio</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-stone-600">
            Review project progress, approve deliverables, upload assets, chat with your team, book meetings, and pay invoices.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button>
            <CalendarDays size={17} />
            Book Meeting
          </Button>
          <Button variant="secondary">
            <Upload size={17} />
            Upload File
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {clientStats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <Card>
          <CardHeader title="Pending Actions" description="Items waiting for your decision or input." />
          <div className="space-y-3">
            {clientActions.map((item) => (
              <div className="rounded-lg border border-line p-4" key={item.label}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-ink">{item.label}</h3>
                    <p className="mt-1 text-xs text-stone-500">{item.context}</p>
                  </div>
                  <Badge tone={item.tone}>{item.action}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Project Progress" description="Client-friendly phases and upcoming milestones." />
          <div className="space-y-4">
            {projects.map((project) => (
              <div className="rounded-lg border border-line p-4" key={project.id}>
                <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-bold text-ink">{project.name}</h3>
                    <p className="text-sm text-stone-600">
                      {project.phase} / Due {project.dueDate}
                    </p>
                  </div>
                  <Badge tone={project.health}>{project.status}</Badge>
                </div>
                <Progress value={project.progress} tone={project.health} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card>
          <CardHeader title="Recent Files" description="Deliverables and requested assets." />
          <div className="space-y-3 text-sm">
            {["Homepage concept.pdf", "Brand assets.zip", "SEO report June.pdf"].map((file) => (
              <div className="flex items-center justify-between rounded-md border border-line px-3 py-3" key={file}>
                <span className="font-semibold">{file}</span>
                <Button className="size-9 px-0" variant="ghost" aria-label={`Download ${file}`}>
                  <Download size={16} />
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Messages" description="Latest updates from your agency team." />
          <div className="space-y-4">
            {["Sarah shared the revised hero section.", "Leo requested product photos.", "Finance sent invoice INV-1024."].map((message) => (
              <div className="flex gap-3" key={message}>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-shell text-forest">
                  <MessageSquareText size={18} />
                </span>
                <p className="text-sm font-semibold leading-6 text-stone-700">{message}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Billing" description="Open invoices and payment status." />
          <div className="space-y-3">
            {invoices.map((invoice) => (
              <div className="rounded-lg border border-line p-4" key={invoice.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-ink">{invoice.number}</p>
                    <p className="text-sm text-stone-600">{invoice.project}</p>
                  </div>
                  <Badge tone={invoice.status === "Paid" ? "success" : "danger"}>{invoice.status}</Badge>
                </div>
                <p className="mt-3 text-xl font-black">{formatMoney(invoice.amountMinor, invoice.currencyCode)}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
