import { CalendarDays, Download, MessageSquareText, Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";

const clientModules: Record<string, { title: string; description: string; rows: Array<Record<string, string>> }> = {
  projects: {
    title: "Projects",
    description: "Track phase, progress, upcoming milestones, approvals, and client-visible tasks.",
    rows: [
      { Project: "Website Redesign", Phase: "Development", Progress: "68%", Due: "Jul 15" },
      { Project: "Growth Campaign", Phase: "Creative QA", Progress: "82%", Due: "Jul 05" },
      { Project: "Brand System", Phase: "Discovery", Progress: "24%", Due: "Aug 02" }
    ]
  },
  files: {
    title: "Files",
    description: "Upload assets, download deliverables, review file status, and request revisions.",
    rows: [
      { File: "Homepage concept.pdf", Project: "Website Redesign", Status: "Needs Review", Action: "Review" },
      { File: "Brand assets.zip", Project: "Website Redesign", Status: "Uploaded", Action: "Download" },
      { File: "SEO report June.pdf", Project: "Growth Campaign", Status: "Final", Action: "Download" }
    ]
  },
  invoices: {
    title: "Invoices",
    description: "View open balances, download receipts, and pay bills securely.",
    rows: [
      { Invoice: "INV-1024", Project: "Website Redesign", Amount: "$4,800", Status: "Due" },
      { Invoice: "INV-1025", Project: "Growth Campaign", Amount: "$7,200", Status: "Paid" }
    ]
  },
  messages: {
    title: "Messages",
    description: "Chat with the agency team by project, file, invoice, or general account topic.",
    rows: [
      { Conversation: "Website Redesign", Latest: "Revised hero section shared", Status: "Unread" },
      { Conversation: "Invoice Question", Latest: "Payment link is active", Status: "Read" },
      { Conversation: "Monthly Report", Latest: "June report is ready", Status: "Unread" }
    ]
  },
  meetings: {
    title: "Meetings",
    description: "Book kickoff calls, reviews, revision discussions, and report walkthroughs.",
    rows: [
      { Meeting: "Homepage Review", Date: "Jul 02", Host: "Sarah Chen", Status: "Booked" },
      { Meeting: "Monthly Report", Date: "Jul 08", Host: "Leo Morgan", Status: "Open" }
    ]
  },
  reports: {
    title: "Reports",
    description: "Access monthly performance, SEO, ads, project status, and custom reports.",
    rows: [
      { Report: "June SEO Report", Period: "June", Status: "Published", Action: "Download" },
      { Report: "Project Status", Period: "Week 26", Status: "Published", Action: "View" }
    ]
  },
  settings: {
    title: "Settings",
    description: "Manage profile, notification preferences, company contacts, security, and billing contacts.",
    rows: [
      { Setting: "Profile", Status: "Complete", Owner: "Client Owner" },
      { Setting: "Notifications", Status: "Email enabled", Owner: "Client Owner" },
      { Setting: "Billing Contact", Status: "Configured", Owner: "Finance" }
    ]
  }
};

export function ClientModulePage({ slug }: { slug: keyof typeof clientModules }) {
  const currentModule = clientModules[slug];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-clay">Client Workspace</p>
          <h1 className="mt-2 text-3xl font-black tracking-normal">{currentModule.title}</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-stone-600">{currentModule.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button>
            {slug === "meetings" ? <CalendarDays size={17} /> : <Upload size={17} />}
            {slug === "meetings" ? "Book Meeting" : "Upload"}
          </Button>
          <Button variant="secondary">
            {slug === "messages" ? <MessageSquareText size={17} /> : <Download size={17} />}
            {slug === "messages" ? "New Message" : "Download"}
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader
          title={currentModule.title}
          description="Every record is scoped to the authenticated client organization and agency workspace."
          action={<Badge tone="success">Client visible</Badge>}
        />
        <DataTable rows={currentModule.rows} />
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader title="Notifications" />
          <p className="text-sm leading-6 text-stone-700">
            Clients receive in-app and email updates when this area changes or requires action.
          </p>
        </Card>
        <Card>
          <CardHeader title="Approvals" />
          <p className="text-sm leading-6 text-stone-700">
            Approvals, payments, downloads, revision requests, and uploads are recorded for audit history.
          </p>
        </Card>
        <Card>
          <CardHeader title="Team Access" />
          <p className="text-sm leading-6 text-stone-700">
            Client owners can invite billing contacts, managers, and viewers with scoped permissions.
          </p>
        </Card>
      </div>
    </div>
  );
}
