export type StatusTone = "neutral" | "success" | "warning" | "danger" | "info";

export type AgencySettings = {
  name: string;
  tagline: string;
  country: string;
  currencyCode: string;
  timezone: string;
  brand: {
    primary: string;
    secondary: string;
    accent: string;
    font: string;
  };
};

export type NavItem = {
  label: string;
  href: string;
  icon: string;
  badge?: string;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export type Stat = {
  label: string;
  value: string;
  change: string;
  tone: StatusTone;
};

export type ModuleSummary = {
  title: string;
  description: string;
  status: string;
  metric: string;
  href: string;
  records: Array<Record<string, string>>;
  actions: string[];
};

export type Project = {
  id: string;
  name: string;
  client: string;
  status: string;
  progress: number;
  phase: string;
  dueDate: string;
  health: StatusTone;
};

export type Invoice = {
  id: string;
  number: string;
  client: string;
  project: string;
  amountMinor: number;
  currencyCode: string;
  status: string;
  dueDate: string;
};

export type ClientAction = {
  label: string;
  context: string;
  action: string;
  tone: StatusTone;
};
