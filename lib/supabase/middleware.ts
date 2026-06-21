import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  canAccessAdmin,
  canAccessClient,
  getDefaultPathForRole,
  getUserRole
} from "@/lib/auth/roles";
import type { Database } from "@/types/database";
import { getSupabaseConfig, hasSupabaseConfig } from "@/lib/supabase/config";

export async function updateSession(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isLoginRoute = pathname === "/login";
  const isAdminRoute = pathname.startsWith("/admin");
  const isClientRoute = pathname.startsWith("/client");

  let response = NextResponse.next({
    request
  });

  response.headers.set("x-agencyflow-path", pathname);

  if (!hasSupabaseConfig()) {
    if (isAdminRoute || isClientRoute) {
      return NextResponse.redirect(new URL("/login?error=supabase_not_configured", request.url));
    }

    response.headers.set("x-agencyflow-authenticated", "false");
    response.headers.set("x-agencyflow-supabase", "not-configured");
    return response;
  }

  const { url, anonKey } = getSupabaseConfig();

  const supabase = createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({
          request
        });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      }
    }
  });

  const {
    data: { user }
  } = await supabase.auth.getUser();

  const role = getUserRole(user);

  if (!user && (isAdminRoute || isClientRoute)) {
    const redirectUrl = new URL("/login", request.url);
    redirectUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  if (user && isLoginRoute && role) {
    return NextResponse.redirect(new URL(getDefaultPathForRole(role), request.url));
  }

  if (user && !role && (isAdminRoute || isClientRoute)) {
    return NextResponse.redirect(new URL("/login?error=missing_role", request.url));
  }

  if (user && isAdminRoute && !canAccessAdmin(role)) {
    return NextResponse.redirect(new URL(getDefaultPathForRole(role), request.url));
  }

  if (user && isClientRoute && !canAccessClient(role)) {
    return NextResponse.redirect(new URL(getDefaultPathForRole(role), request.url));
  }

  response.headers.set("x-agencyflow-authenticated", user ? "true" : "false");
  response.headers.set("x-agencyflow-supabase", "configured");
  response.headers.set("x-agencyflow-role", role ?? "none");

  return response;
}
