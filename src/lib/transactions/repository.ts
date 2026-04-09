import { env, hasServerSupabaseEnv } from "@/lib/env";
import { getCurrentUser } from "@/lib/auth/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Transaction, TransactionInsert } from "@/types/database";

type TransactionRow = {
  id: string;
  user_id: string | null;
  date: string;
  type: "income" | "expense";
  amount: number | string;
  category: string;
  name: string;
  note: string | null;
  subscription_id: string | null;
  is_recurring_candidate: boolean;
  withholding_rate: number | string;
};

function mapTransactionRow(row: TransactionRow): Transaction {
  return {
    id: row.id,
    userId: row.user_id,
    date: row.date,
    type: row.type,
    amount: Number(row.amount),
    category: row.category,
    name: row.name,
    note: row.note,
    subscriptionId: row.subscription_id,
    isRecurringCandidate: row.is_recurring_candidate,
    withholdingRate: Number(row.withholding_rate),
  };
}

export async function listTransactions(limit = 100): Promise<Transaction[]> {
  if (!hasServerSupabaseEnv()) {
    return [];
  }

  const user = await getCurrentUser();
  if (!user) {
    return [];
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("transactions")
    .select(
      "id, user_id, date, type, amount, category, name, note, subscription_id, is_recurring_candidate, withholding_rate",
    )
    .eq("user_id", user.id)
    .order("date", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(`Failed to load transactions: ${error.message}`);
  }

  return (data ?? []).map((row) => mapTransactionRow(row as TransactionRow));
}

export async function createTransaction(input: TransactionInsert) {
  if (!hasServerSupabaseEnv()) {
    return {
      ok: false as const,
      message:
        "Server Supabase configuration is missing. Add the server key to continue.",
    };
  }

  const user = await getCurrentUser();
  if (!user) {
    return {
      ok: false as const,
      message: "Please sign in before adding transactions.",
    };
  }

  const supabase = await createServerSupabaseClient();
  const payload = {
    user_id: user.id,
    date: input.date,
    type: input.type,
    amount: input.amount,
    category: input.category,
    name: input.name,
    note: input.note,
    subscription_id: input.subscriptionId,
    is_recurring_candidate: input.isRecurringCandidate,
    withholding_rate: input.withholdingRate,
  };

  const { error } = await supabase.from("transactions").insert(payload);

  if (error) {
    return {
      ok: false as const,
      message: error.message,
    };
  }

  return {
    ok: true as const,
  };
}

export function getSupabaseProjectHost() {
  if (!env.nextPublicSupabaseUrl) {
    return null;
  }

  return new URL(env.nextPublicSupabaseUrl).host;
}
