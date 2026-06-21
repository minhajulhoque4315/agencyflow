const SUPABASE_CONFIGURATION_ERROR =
  "Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local";

let hasLoggedSupabaseConfigError = false;

function readSupabaseEnv() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  };
}

function isValidSupabaseUrl(value: string | undefined) {
  if (!value || value.includes("your-project-ref")) {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.endsWith(".supabase.co");
  } catch {
    return false;
  }
}

function isValidSupabaseAnonKey(value: string | undefined) {
  return Boolean(value && value.length > 32 && !value.includes("your-supabase-anon-key"));
}

export function logSupabaseConfigurationError() {
  if (!hasLoggedSupabaseConfigError) {
    console.error(SUPABASE_CONFIGURATION_ERROR);
    hasLoggedSupabaseConfigError = true;
  }
}

export function hasSupabaseConfig() {
  const { url, anonKey } = readSupabaseEnv();
  const configured = isValidSupabaseUrl(url) && isValidSupabaseAnonKey(anonKey);

  if (!configured) {
    logSupabaseConfigurationError();
  }

  return configured;
}

export function getOptionalSupabaseConfig() {
  if (!hasSupabaseConfig()) {
    return null;
  }

  const { url, anonKey } = readSupabaseEnv();

  return {
    url: url as string,
    anonKey: anonKey as string
  };
}

export function getSupabaseConfig() {
  const config = getOptionalSupabaseConfig();

  if (!config) {
    throw new Error(SUPABASE_CONFIGURATION_ERROR);
  }

  return config;
}

export function getSupabaseServiceRoleConfig() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!serviceRoleKey) {
    throw new Error("Missing SUPABASE_SERVICE_ROLE_KEY");
  }

  return {
    ...getSupabaseConfig(),
    serviceRoleKey
  };
}

export { SUPABASE_CONFIGURATION_ERROR };
