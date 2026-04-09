import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

import { env } from "@/lib/env";

export async function createServerSupabaseClient() {
  if (!env.nextPublicSupabaseUrl || !env.nextPublicSupabaseAnonKey) {
    throw new Error("Server Supabase environment variables are missing.");
  }

  const cookieStore = await cookies();

  return createServerClient(
    env.nextPublicSupabaseUrl,
    env.nextPublicSupabaseAnonKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Server Components cannot always mutate cookies during render.
          }
        },
      },
    },
  );
}

export function createAdminSupabaseClient() {
  if (!env.nextPublicSupabaseUrl || !env.supabaseServiceRoleKey) {
    throw new Error("Admin Supabase environment variables are missing.");
  }

  return createClient(env.nextPublicSupabaseUrl, env.supabaseServiceRoleKey);
}
