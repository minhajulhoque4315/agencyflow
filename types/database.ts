export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type TableDefinition<TRow, TInsert = Partial<TRow>, TUpdate = Partial<TRow>> = {
  Row: TRow;
  Insert: TInsert;
  Update: TUpdate;
  Relationships: [];
};

export type AgencyStatus = "active" | "suspended" | "archived";
export type UserStatus = "invited" | "active" | "disabled";
export type UserType = "owner" | "admin" | "team" | "client";
export type PublishStatus = "draft" | "published" | "archived";
export type SectionType =
  | "hero"
  | "services"
  | "stats"
  | "testimonials"
  | "case_studies"
  | "pricing"
  | "blog_preview"
  | "cta"
  | "footer_cta";

type Timestamped = {
  created_at: string;
  updated_at: string;
};

type SoftDelete = {
  deleted_at: string | null;
};

type TenantRow = {
  agency_id: string;
};

export type AgencyRow = Timestamped &
  SoftDelete & {
    id: string;
    name: string;
    slug: string;
    logo_file_id: string | null;
    country: string | null;
    currency_code: string;
    timezone: string;
    status: AgencyStatus;
  };

export type AgencySettingsRow = Timestamped &
  TenantRow & {
    id: string;
    setting_key: string;
    setting_value: Json;
  };

export type UserRow = Timestamped &
  SoftDelete &
  TenantRow & {
    id: string;
    auth_user_id: string | null;
    full_name: string;
    email: string;
    avatar_file_id: string | null;
    user_type: UserType;
    status: UserStatus;
    last_login_at: string | null;
  };

export type ClientRow = Timestamped &
  SoftDelete &
  TenantRow & {
    id: string;
    name: string;
    email: string | null;
    phone: string | null;
    company_name: string | null;
    website: string | null;
    country: string | null;
    status: string;
    source: string | null;
    metadata: Json;
  };

export type ProjectRow = Timestamped &
  SoftDelete &
  TenantRow & {
    id: string;
    client_id: string;
    name: string;
    description: string | null;
    status: string;
    priority: string;
    start_date: string | null;
    due_date: string | null;
    completed_at: string | null;
    budget_minor: number | null;
    currency_code: string;
    metadata: Json;
    created_by_user_id: string | null;
  };

export type InvoiceRow = Timestamped &
  SoftDelete &
  TenantRow & {
    id: string;
    client_id: string;
    project_id: string | null;
    invoice_number: string;
    status: string;
    issue_date: string;
    due_date: string;
    subtotal_minor: number;
    tax_minor: number;
    discount_minor: number;
    total_minor: number;
    amount_paid_minor: number;
    currency_code: string;
    notes: string | null;
    terms: string | null;
  };

export type PageRow = Timestamped &
  SoftDelete &
  TenantRow & {
    id: string;
    slug: string;
    title: string | null;
    description: string | null;
    seo_title: string | null;
    seo_description: string | null;
    og_title: string | null;
    og_description: string | null;
    og_image_url: string | null;
    canonical_url: string | null;
    structured_data: Json;
    status: PublishStatus;
    is_active: boolean;
    published_at: string | null;
  };

export type PageSectionRow = Timestamped &
  SoftDelete &
  TenantRow & {
    id: string;
    page_id: string;
    type: SectionType;
    title: string | null;
    subtitle: string | null;
    description: string | null;
    media: Json;
    settings: Json;
    order_index: number;
    is_active: boolean;
  };

export type ContentBlockRow = Timestamped &
  SoftDelete &
  TenantRow & {
    id: string;
    page_id: string;
    section_id: string;
    block_key: string;
    type: string;
    title: string | null;
    subtitle: string | null;
    description: string | null;
    media: Json;
    label: string | null;
    value: string | null;
    url: string | null;
    settings: Json;
    order_index: number;
    is_active: boolean;
  };

export type ServiceRow = Timestamped &
  SoftDelete &
  TenantRow & {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    icon_url: string | null;
    image_url: string | null;
    base_price_minor: number | null;
    currency_code: string;
    status: PublishStatus;
    sort_order: number;
    metadata: Json;
  };

export type PackageRow = Timestamped &
  SoftDelete &
  TenantRow & {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    price_minor: number;
    currency_code: string;
    billing_cycle: string | null;
    features: Json;
    cta_label: string | null;
    cta_url: string | null;
    status: PublishStatus;
    sort_order: number;
    metadata: Json;
  };

export type TestimonialRow = Timestamped &
  SoftDelete &
  TenantRow & {
    id: string;
    client_id: string | null;
    client_name: string | null;
    client_title: string | null;
    company_name: string | null;
    avatar_url: string | null;
    rating: number | null;
    quote: string;
    status: PublishStatus;
    sort_order: number;
    metadata: Json;
  };

export type CaseStudyRow = Timestamped &
  SoftDelete &
  TenantRow & {
    id: string;
    title: string;
    slug: string;
    excerpt: string | null;
    description: string | null;
    image_url: string | null;
    client_name: string | null;
    results: Json;
    status: PublishStatus;
    sort_order: number;
    published_at: string | null;
    metadata: Json;
  };

export type BlogRow = Timestamped &
  SoftDelete &
  TenantRow & {
    id: string;
    author_user_id: string | null;
    title: string;
    slug: string;
    excerpt: string | null;
    content: Json;
    featured_image_url: string | null;
    status: PublishStatus;
    seo_title: string | null;
    seo_description: string | null;
    published_at: string | null;
    metadata: Json;
  };

export type Database = {
  public: {
    Tables: {
      agencies: TableDefinition<AgencyRow, Partial<AgencyRow> & Pick<AgencyRow, "name" | "slug">>;
      agency_settings: TableDefinition<
        AgencySettingsRow,
        Partial<AgencySettingsRow> & Pick<AgencySettingsRow, "agency_id" | "setting_key" | "setting_value">
      >;
      users: TableDefinition<UserRow, Partial<UserRow> & Pick<UserRow, "agency_id" | "full_name" | "email">>;
      clients: TableDefinition<ClientRow, Partial<ClientRow> & Pick<ClientRow, "agency_id" | "name">>;
      projects: TableDefinition<ProjectRow, Partial<ProjectRow> & Pick<ProjectRow, "agency_id" | "client_id" | "name">>;
      invoices: TableDefinition<
        InvoiceRow,
        Partial<InvoiceRow> & Pick<InvoiceRow, "agency_id" | "client_id" | "invoice_number" | "issue_date" | "due_date">
      >;
      pages: TableDefinition<PageRow, Partial<PageRow> & Pick<PageRow, "agency_id" | "slug">>;
      page_sections: TableDefinition<
        PageSectionRow,
        Partial<PageSectionRow> & Pick<PageSectionRow, "agency_id" | "page_id" | "type" | "order_index">
      >;
      content_blocks: TableDefinition<
        ContentBlockRow,
        Partial<ContentBlockRow> & Pick<ContentBlockRow, "agency_id" | "page_id" | "section_id" | "block_key" | "type" | "order_index">
      >;
      services: TableDefinition<ServiceRow, Partial<ServiceRow> & Pick<ServiceRow, "agency_id" | "title" | "slug">>;
      packages: TableDefinition<PackageRow, Partial<PackageRow> & Pick<PackageRow, "agency_id" | "name" | "slug">>;
      testimonials: TableDefinition<TestimonialRow, Partial<TestimonialRow> & Pick<TestimonialRow, "agency_id" | "quote">>;
      case_studies: TableDefinition<CaseStudyRow, Partial<CaseStudyRow> & Pick<CaseStudyRow, "agency_id" | "title" | "slug">>;
      blogs: TableDefinition<BlogRow, Partial<BlogRow> & Pick<BlogRow, "agency_id" | "title" | "slug">>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type TableName = keyof Database["public"]["Tables"];
export type TableRow<TTable extends TableName> = Database["public"]["Tables"][TTable]["Row"];
export type TableInsert<TTable extends TableName> = Database["public"]["Tables"][TTable]["Insert"];
export type TableUpdate<TTable extends TableName> = Database["public"]["Tables"][TTable]["Update"];
