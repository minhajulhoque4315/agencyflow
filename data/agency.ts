import {
  Activity,
  Bell,
  Receipt,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import type { AgencySettings, ClientAction, Invoice, ModuleSummary, NavGroup, Project, Stat } from "@/types/agency";

export const agencySettings: AgencySettings = {
  name: "AgencyFlow OS",
  tagline: "One operating system for agency growth, delivery, billing, and client collaboration.",
  country: "United States",
  currencyCode: "USD",
  timezone: "America/New_York",
  brand: {
    primary: "#24463a",
    secondary: "#6f8f72",
    accent: "#ba7055",
    font: "Inter"
  }
};

export const adminNavigation: NavGroup[] = [
  {
    label: "Overview",
    items: [{ label: "Dashboard", href: "/admin/dashboard", icon: "LayoutDashboard" }]
  },
  {
    label: "Website",
    items: [
      { label: "Website CMS", href: "/admin/cms", icon: "Home" },
      { label: "Services", href: "/admin/services", icon: "BriefcaseBusiness" },
      { label: "Packages", href: "/admin/packages", icon: "Package" },
      { label: "Blogs", href: "/admin/blogs", icon: "PenLine" },
      { label: "Testimonials", href: "/admin/testimonials", icon: "Quote" }
    ]
  },
  {
    label: "Sales",
    items: [
      { label: "Leads", href: "/admin/leads", icon: "Inbox", badge: "12" },
      { label: "CRM", href: "/admin/crm", icon: "Handshake" },
      { label: "Clients", href: "/admin/clients", icon: "Building2" }
    ]
  },
  {
    label: "Delivery",
    items: [
      { label: "Projects", href: "/admin/projects", icon: "FolderKanban" },
      { label: "Tasks", href: "/admin/tasks", icon: "ClipboardList" },
      { label: "Team Members", href: "/admin/team", icon: "Users" }
    ]
  },
  {
    label: "Business",
    items: [
      { label: "Billing", href: "/admin/billing", icon: "Receipt" },
      { label: "Analytics", href: "/admin/analytics", icon: "BarChart3" },
      { label: "Settings", href: "/admin/settings", icon: "Settings" }
    ]
  }
];

export const clientNavigation: NavGroup[] = [
  {
    label: "Portal",
    items: [
      { label: "Dashboard", href: "/client/dashboard", icon: "Gauge" },
      { label: "Projects", href: "/client/projects", icon: "FolderKanban" },
      { label: "Files", href: "/client/files", icon: "FileArchive" },
      { label: "Invoices", href: "/client/invoices", icon: "CreditCard" },
      { label: "Messages", href: "/client/messages", icon: "MessageSquareText", badge: "3" },
      { label: "Meetings", href: "/client/meetings", icon: "CalendarDays" },
      { label: "Reports", href: "/client/reports", icon: "FileText" },
      { label: "Settings", href: "/client/settings", icon: "Settings" }
    ]
  }
];

export const adminStats: Stat[] = [
  { label: "Monthly revenue", value: "$84.2K", change: "+18.4%", tone: "success" },
  { label: "Active projects", value: "26", change: "7 at risk", tone: "warning" },
  { label: "New leads", value: "58", change: "+12 this week", tone: "info" },
  { label: "Open invoices", value: "$21.9K", change: "5 overdue", tone: "danger" }
];

export const clientStats: Stat[] = [
  { label: "Active projects", value: "3", change: "2 on track", tone: "success" },
  { label: "Pending approvals", value: "4", change: "Needs review", tone: "warning" },
  { label: "Unread messages", value: "3", change: "From delivery team", tone: "info" },
  { label: "Open balance", value: "$4.8K", change: "Due Jul 10", tone: "danger" }
];

export const projects: Project[] = [
  {
    id: "p_website",
    name: "Website Redesign",
    client: "Acme Studio",
    status: "Active",
    progress: 68,
    phase: "Development",
    dueDate: "Jul 15",
    health: "success"
  },
  {
    id: "p_growth",
    name: "Growth Campaign",
    client: "Northstar Labs",
    status: "Review",
    progress: 82,
    phase: "Creative QA",
    dueDate: "Jul 05",
    health: "warning"
  },
  {
    id: "p_brand",
    name: "Brand System",
    client: "Harbor Health",
    status: "Planning",
    progress: 24,
    phase: "Discovery",
    dueDate: "Aug 02",
    health: "info"
  }
];

export const invoices: Invoice[] = [
  {
    id: "inv_1024",
    number: "INV-1024",
    client: "Acme Studio",
    project: "Website Redesign",
    amountMinor: 480000,
    currencyCode: "USD",
    status: "Due",
    dueDate: "Jul 10"
  },
  {
    id: "inv_1025",
    number: "INV-1025",
    client: "Northstar Labs",
    project: "Growth Campaign",
    amountMinor: 720000,
    currencyCode: "USD",
    status: "Paid",
    dueDate: "Jun 28"
  }
];

export const clientActions: ClientAction[] = [
  { label: "Approve homepage concept", context: "Website Redesign", action: "Review", tone: "warning" },
  { label: "Upload product photography", context: "Website Redesign", action: "Upload", tone: "info" },
  { label: "Pay invoice INV-1024", context: "Billing", action: "Pay", tone: "danger" },
  { label: "Book July review meeting", context: "Meetings", action: "Book", tone: "neutral" }
];

export const modules: Record<string, ModuleSummary> = {
  cms: {
    title: "Website CMS",
    description: "Build dynamic pages, navigation, SEO metadata, media, and reusable sections.",
    status: "8 published pages",
    metric: "97% content health",
    href: "/admin/cms",
    actions: ["New Page", "Manage Navigation", "Preview Site"],
    records: [
      { Page: "Home", Status: "Published", Updated: "Today" },
      { Page: "Services", Status: "Published", Updated: "Yesterday" },
      { Page: "Case Studies", Status: "Draft", Updated: "Jun 18" }
    ]
  },
  services: {
    title: "Services",
    description: "Manage the agency service catalog used by the website, CRM, packages, and invoices.",
    status: "14 active services",
    metric: "4 featured",
    href: "/admin/services",
    actions: ["Add Service", "Reorder", "Publish"],
    records: [
      { Service: "Web Design", Price: "From $3,500", Status: "Published" },
      { Service: "SEO Retainer", Price: "From $1,200/mo", Status: "Published" },
      { Service: "Paid Ads", Price: "Custom", Status: "Draft" }
    ]
  },
  packages: {
    title: "Packages",
    description: "Bundle services into sellable offers with pricing, billing cycles, and revision limits.",
    status: "6 packages",
    metric: "2 best sellers",
    href: "/admin/packages",
    actions: ["Add Package", "Compare", "Publish"],
    records: [
      { Package: "Launch Sprint", Price: "$6,500", Cycle: "One time" },
      { Package: "Growth Partner", Price: "$4,800", Cycle: "Monthly" },
      { Package: "Brand Foundation", Price: "$9,200", Cycle: "One time" }
    ]
  },
  leads: {
    title: "Leads",
    description: "Capture, qualify, assign, and convert leads into clients and projects.",
    status: "58 open leads",
    metric: "$312K pipeline",
    href: "/admin/leads",
    actions: ["Add Lead", "Import", "Assign"],
    records: [
      { Lead: "Mira Patel", Source: "Website", Stage: "Qualified" },
      { Lead: "Vertex Finance", Source: "Referral", Stage: "Proposal" },
      { Lead: "Bluebird Foods", Source: "LinkedIn", Stage: "New" }
    ]
  },
  crm: {
    title: "CRM Pipeline",
    description: "Operate sales stages, deal value, follow-ups, proposals, and conversion workflows.",
    status: "18 active deals",
    metric: "31% win rate",
    href: "/admin/crm",
    actions: ["Add Deal", "Forecast", "Activities"],
    records: [
      { Stage: "New", Deals: "12", Value: "$74K" },
      { Stage: "Proposal", Deals: "7", Value: "$138K" },
      { Stage: "Won", Deals: "3", Value: "$42K" }
    ]
  },
  projects: {
    title: "Projects",
    description: "Plan delivery, assign teams, expose client-visible progress, and track project health.",
    status: "26 active projects",
    metric: "73% on track",
    href: "/admin/projects",
    actions: ["New Project", "Templates", "Capacity"],
    records: projects.map((project) => ({
      Project: project.name,
      Client: project.client,
      Status: project.status
    }))
  },
  tasks: {
    title: "Tasks",
    description: "Manage team execution across boards, lists, deadlines, approvals, and client actions.",
    status: "214 open tasks",
    metric: "16 due today",
    href: "/admin/tasks",
    actions: ["New Task", "Board View", "Calendar"],
    records: [
      { Task: "Homepage QA", Project: "Website Redesign", Status: "Review" },
      { Task: "Ad copy variants", Project: "Growth Campaign", Status: "In progress" },
      { Task: "Brand interview", Project: "Brand System", Status: "Todo" }
    ]
  },
  clients: {
    title: "Clients",
    description: "Manage client profiles, contacts, portal access, relationship history, and billing context.",
    status: "42 active clients",
    metric: "93% retention",
    href: "/admin/clients",
    actions: ["Add Client", "Invite", "Export"],
    records: [
      { Client: "Acme Studio", Projects: "3", Balance: "$4.8K" },
      { Client: "Northstar Labs", Projects: "2", Balance: "$0" },
      { Client: "Harbor Health", Projects: "1", Balance: "$12.2K" }
    ]
  },
  team: {
    title: "Team Members",
    description: "Invite users, assign roles, monitor workload, and manage access permissions.",
    status: "18 team members",
    metric: "81% utilization",
    href: "/admin/team",
    actions: ["Invite Member", "Roles", "Workload"],
    records: [
      { Name: "Sarah Chen", Role: "Project Manager", Workload: "82%" },
      { Name: "Leo Morgan", Role: "Designer", Workload: "76%" },
      { Name: "Ava Brooks", Role: "Finance", Workload: "44%" }
    ]
  },
  billing: {
    title: "Billing",
    description: "Create invoices, collect payments, track overdue balances, and manage receipts.",
    status: "$84.2K this month",
    metric: "92% collected",
    href: "/admin/billing",
    actions: ["New Invoice", "Record Payment", "Export"],
    records: invoices.map((invoice) => ({
      Invoice: invoice.number,
      Client: invoice.client,
      Status: invoice.status
    }))
  },
  analytics: {
    title: "Analytics",
    description: "Monitor revenue, lead conversion, project delivery, team utilization, and client health.",
    status: "Live dashboards",
    metric: "+18.4% growth",
    href: "/admin/analytics",
    actions: ["Revenue", "Projects", "Team"],
    records: [
      { Metric: "Lead conversion", Value: "31%", Trend: "+4.1%" },
      { Metric: "Project margin", Value: "42%", Trend: "+2.8%" },
      { Metric: "Collection rate", Value: "92%", Trend: "-1.2%" }
    ]
  },
  blogs: {
    title: "Blogs",
    description: "Draft, schedule, optimize, and publish thought leadership from the CMS.",
    status: "24 posts",
    metric: "6 scheduled",
    href: "/admin/blogs",
    actions: ["New Post", "Categories", "SEO"],
    records: [
      { Post: "How Agencies Scale Delivery", Status: "Published", Author: "Editorial" },
      { Post: "Client Portal Best Practices", Status: "Scheduled", Author: "Sarah Chen" },
      { Post: "CRM Hygiene Guide", Status: "Draft", Author: "Sales Ops" }
    ]
  },
  testimonials: {
    title: "Testimonials",
    description: "Manage client quotes, ratings, logos, and website display ordering.",
    status: "19 testimonials",
    metric: "4.9 avg rating",
    href: "/admin/testimonials",
    actions: ["Add Testimonial", "Reorder", "Publish"],
    records: [
      { Client: "Acme Studio", Rating: "5", Status: "Published" },
      { Client: "Northstar Labs", Rating: "5", Status: "Published" },
      { Client: "Harbor Health", Rating: "4", Status: "Review" }
    ]
  },
  settings: {
    title: "Settings",
    description: "Control branding, domains, currency, roles, notifications, integrations, and audit logs.",
    status: "Enterprise ready",
    metric: "RBAC enabled",
    href: "/admin/settings",
    actions: ["Branding", "Permissions", "Integrations"],
    records: [
      { Area: "Branding", Status: "Configured", Owner: "Admin" },
      { Area: "Currency & Tax", Status: "Configured", Owner: "Finance" },
      { Area: "Audit Logs", Status: "Active", Owner: "Owner" }
    ]
  }
};

export const permissions = [
  { module: "Website CMS", view: true, create: true, edit: true, delete: false, special: "Publish" },
  { module: "CRM", view: true, create: true, edit: true, delete: false, special: "Convert" },
  { module: "Projects", view: true, create: true, edit: true, delete: false, special: "Assign" },
  { module: "Billing", view: true, create: true, edit: false, delete: false, special: "Send invoices" },
  { module: "Settings", view: true, create: false, edit: true, delete: false, special: "Audit access" }
];

export const activityFeed = [
  { icon: Bell, title: "Homepage design approved", meta: "Acme Studio, 18 min ago" },
  { icon: ShieldCheck, title: "Role permissions updated", meta: "Admin role, 1 hr ago" },
  { icon: Receipt, title: "Invoice INV-1025 paid", meta: "Northstar Labs, 2 hrs ago" },
  { icon: Sparkles, title: "AI summarized project risk", meta: "Growth Campaign, 4 hrs ago" },
  { icon: Activity, title: "New lead captured", meta: "Website form, today" }
];

export const websiteSections = [
  "Hero",
  "Services",
  "Packages",
  "Selected work",
  "Testimonials",
  "Insights",
  "Contact"
];
