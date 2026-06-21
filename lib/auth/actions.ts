"use server";

import { redirect } from "next/navigation";
import { getDefaultPathForRole, getUserRole } from "@/lib/auth/roles";
import { hasSupabaseConfig } from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function signInWithPassword(formData: FormData) {
  if (!hasSupabaseConfig()) {
    redirect("/login?error=supabase_not_configured");
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    redirect("/login?error=invalid_credentials");
  }

  const role = getUserRole(data.user);

  if (!role) {
    await supabase.auth.signOut();
    redirect("/login?error=missing_role");
  }

  redirect(getDefaultPathForRole(role));
}

export async function signOut() {
  if (!hasSupabaseConfig()) {
    redirect("/login");
  }

  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();
  redirect("/login");
}
