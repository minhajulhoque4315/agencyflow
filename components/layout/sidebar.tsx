"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ClipboardList,
  CreditCard,
  FileArchive,
  FileText,
  FolderKanban,
  Gauge,
  Handshake,
  Home,
  Inbox,
  LayoutDashboard,
  MessageSquareText,
  Package,
  PenLine,
  Quote,
  Receipt,
  Settings,
  Users
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavGroup } from "@/types/agency";

const iconMap = {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ClipboardList,
  CreditCard,
  FileArchive,
  FileText,
  FolderKanban,
  Gauge,
  Handshake,
  Home,
  Inbox,
  LayoutDashboard,
  MessageSquareText,
  Package,
  PenLine,
  Quote,
  Receipt,
  Settings,
  Users
};

export function Sidebar({
  navigation,
  productName,
  portalLabel
}: {
  navigation: NavGroup[];
  productName: string;
  portalLabel: string;
}) {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-72 shrink-0 border-r border-line bg-white lg:sticky lg:top-0 lg:block">
      <div className="flex h-full flex-col">
        <div className="border-b border-line px-6 py-5">
          <Link className="flex items-center gap-3" href="/">
            <span className="flex size-10 items-center justify-center rounded-md bg-forest text-sm font-black text-white">
              AF
            </span>
            <span>
              <strong className="block text-sm font-black">{productName}</strong>
              <span className="text-xs font-semibold text-stone-500">{portalLabel}</span>
            </span>
          </Link>
        </div>
        <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
          {navigation.map((group) => (
            <div key={group.label}>
              <p className="px-3 text-xs font-bold uppercase text-stone-400">{group.label}</p>
              <div className="mt-2 space-y-1">
                {group.items.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  const Icon = iconMap[item.icon as keyof typeof iconMap] ?? LayoutDashboard;

                  return (
                    <Link
                      className={cn(
                        "flex min-h-10 items-center justify-between rounded-md px-3 text-sm font-semibold transition",
                        active ? "bg-forest text-white" : "text-stone-600 hover:bg-shell hover:text-ink"
                      )}
                      href={item.href}
                      key={item.href}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={18} />
                        {item.label}
                      </span>
                      {item.badge ? (
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-xs",
                            active ? "bg-white/20 text-white" : "bg-shell text-stone-600"
                          )}
                        >
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
