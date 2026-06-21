import { Bell, LogOut, Plus, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/auth/actions";
import { getCurrentUser } from "@/lib/auth/session";
import { hasSupabaseConfig } from "@/lib/supabase";

function getInitials(nameOrEmail: string | null | undefined) {
  if (!nameOrEmail) {
    return "AF";
  }

  const parts = nameOrEmail.split(/[ @.]+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export async function Topbar({ label }: { label: string }) {
  const user = hasSupabaseConfig() ? await getCurrentUser() : null;
  const displayName = user?.user_metadata?.full_name ?? user?.email ?? "AgencyFlow";
  const initials = getInitials(displayName);

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-shell/95 px-4 py-3 backdrop-blur lg:px-8">
      <div className="flex items-center gap-3">
        <div className="flex min-h-11 flex-1 items-center gap-3 rounded-md border border-line bg-white px-3 text-sm text-stone-500">
          <Search size={18} />
          <span>Search {label.toLowerCase()}...</span>
        </div>
        <Button className="hidden sm:inline-flex" variant="secondary">
          <Sparkles size={17} />
          AI
        </Button>
        <Button className="hidden sm:inline-flex">
          <Plus size={17} />
          Create
        </Button>
        <Button className="size-11 px-0" variant="secondary" aria-label="Notifications">
          <Bell size={18} />
        </Button>
        <div className="hidden min-w-0 text-right md:block">
          <p className="max-w-40 truncate text-sm font-bold text-ink">{displayName}</p>
          <p className="text-xs font-semibold text-stone-500">{label}</p>
        </div>
        <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-ink text-sm font-bold text-white">
          {initials}
        </div>
        <form action={signOut}>
          <Button className="size-11 px-0" variant="secondary" aria-label="Log out" type="submit">
            <LogOut size={18} />
          </Button>
        </form>
      </div>
    </header>
  );
}
