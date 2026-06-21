import { ArrowRight, LockKeyhole } from "lucide-react";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { signInWithPassword } from "@/lib/auth/actions";
import { getDefaultPathForRole, getUserRole } from "@/lib/auth/roles";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { hasSupabaseConfig } from "@/lib/supabase";

const errorMessages: Record<string, string> = {
  invalid_credentials: "Invalid email or password.",
  missing_role: "Your account does not have an assigned AgencyFlow role.",
  supabase_not_configured: "Supabase environment variables are not configured."
};

type LoginPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const resolvedSearchParams = await searchParams;
  const supabaseConfigured = hasSupabaseConfig();
  const errorKey = resolvedSearchParams?.error;
  const errorMessage = errorKey ? errorMessages[errorKey] ?? "Unable to sign in." : null;

  if (supabaseConfigured) {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (user) {
      const role = getUserRole(user);

      if (!role) {
        await supabase.auth.signOut();
        redirect("/login?error=missing_role");
      }

      redirect(getDefaultPathForRole(role));
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-shell px-4">
      <form action={signInWithPassword} className="w-full max-w-md rounded-lg border border-line bg-white p-6 shadow-soft">
        <div className="flex size-12 items-center justify-center rounded-md bg-forest text-white">
          <LockKeyhole size={22} />
        </div>
        <h1 className="mt-6 text-3xl font-black text-ink">Sign in</h1>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          Access AgencyFlow OS with your Supabase email and password.
        </p>
        {errorMessage ? (
          <div className="mt-5 rounded-md border border-red-200 bg-red-50 px-3 py-3 text-sm font-semibold text-red-800">
            {errorMessage}
          </div>
        ) : null}
        <div className="mt-6 space-y-4">
          <label className="block text-sm font-semibold text-ink">
            Email
            <input
              className="focus-ring mt-2 min-h-11 w-full rounded-md border border-line px-3 text-sm"
              name="email"
              placeholder="you@example.com"
              required
              type="email"
            />
          </label>
          <label className="block text-sm font-semibold text-ink">
            Password
            <input
              className="focus-ring mt-2 min-h-11 w-full rounded-md border border-line px-3 text-sm"
              name="password"
              placeholder="********"
              required
              type="password"
            />
          </label>
        </div>
        <div className="mt-6 flex">
          <Button className="w-full" disabled={!supabaseConfigured} type="submit">
            Continue
            <ArrowRight size={17} />
          </Button>
        </div>
      </form>
    </main>
  );
}
