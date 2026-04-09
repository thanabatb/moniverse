import { createClient } from "@supabase/supabase-js";

import { env } from "@/lib/env";

export function createServerSupabaseClient() {
  if (!env.nextPublicSupabaseUrl || !env.supabaseServiceRoleKey) {
    throw new Error("Server Supabase environment variables are missing.");
  }

  return createClient(env.nextPublicSupabaseUrl, env.supabaseServiceRoleKey);
}

