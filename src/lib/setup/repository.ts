import { hasServerSupabaseEnv } from "@/lib/env";
import { getCurrentUser } from "@/lib/auth/server";
import { calculateSetupSummary, type SetupDraft } from "@/lib/setup/planning";
import { createServerSupabaseClient } from "@/lib/supabase/server";

type SetupProfileRow = {
  user_id: string | null;
  primary_income: number | string;
  working_days: number;
  withholding_rate: number | string;
  other_incomes: SetupDraft["otherIncomes"];
  planned_expenses: SetupDraft["expenses"];
  total_after_withholding: number | string;
  total_expense: number | string;
  estimated_remaining: number | string;
  updated_at: string;
};

export type SavedSetupProfile = SetupDraft & {
  updatedAt: string;
  totalAfterWithholding: number;
  totalExpense: number;
  estimatedRemaining: number;
};

function mapSetupProfile(row: SetupProfileRow): SavedSetupProfile {
  return {
    primaryIncome: Number(row.primary_income),
    workingDays: Number(row.working_days),
    withholdingRate: Number(row.withholding_rate),
    otherIncomes: row.other_incomes ?? [],
    expenses: row.planned_expenses ?? [],
    totalAfterWithholding: Number(row.total_after_withholding),
    totalExpense: Number(row.total_expense),
    estimatedRemaining: Number(row.estimated_remaining),
    updatedAt: row.updated_at,
  };
}

export async function getSetupProfile() {
  if (!hasServerSupabaseEnv()) {
    return null;
  }

  const user = await getCurrentUser();
  if (!user) {
    return null;
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("setup_profiles")
    .select(
      "user_id, primary_income, working_days, withholding_rate, other_incomes, planned_expenses, total_after_withholding, total_expense, estimated_remaining, updated_at",
    )
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to load setup profile: ${error.message}`);
  }

  if (!data) {
    return null;
  }

  return mapSetupProfile(data as SetupProfileRow);
}

export async function saveSetupProfile(draft: SetupDraft) {
  if (!hasServerSupabaseEnv()) {
    return {
      ok: false as const,
      message:
        "Server Supabase configuration is missing. Add the server key to continue.",
    };
  }

  const summary = calculateSetupSummary(draft);
  const user = await getCurrentUser();
  if (!user) {
    return {
      ok: false as const,
      message: "Please sign in before saving setup.",
    };
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("setup_profiles").upsert(
    {
      user_id: user.id,
      primary_income: draft.primaryIncome,
      working_days: draft.workingDays,
      withholding_rate: draft.withholdingRate,
      other_incomes: draft.otherIncomes,
      planned_expenses: draft.expenses,
      total_after_withholding: summary.totalAfterWithholding,
      total_expense: summary.totalExpense,
      estimated_remaining: summary.estimatedRemaining,
    },
    { onConflict: "user_id" },
  );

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
