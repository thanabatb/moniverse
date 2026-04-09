"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { formatCurrency } from "@/lib/finance/summary";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import {
  calculateSetupSummary,
  createEmptyExpense,
  createEmptyOtherIncome,
  type SetupExpenseLine,
  type SetupOtherIncome,
} from "@/lib/setup/planning";

const steps = [
  { id: 1, label: "Set Up Income" },
  { id: 2, label: "Add Expense" },
  { id: 3, label: "Summary" },
];

export default function SetupPage() {
  const [activeStep, setActiveStep] = useState(1);
  const [primaryIncome, setPrimaryIncome] = useState(0);
  const [workingDays, setWorkingDays] = useState(22);
  const [otherIncomes, setOtherIncomes] = useState<SetupOtherIncome[]>([
    createEmptyOtherIncome(),
  ]);
  const [expenses, setExpenses] = useState<SetupExpenseLine[]>([
    createEmptyExpense(),
  ]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [saveState, setSaveState] = useState<{
    status: "idle" | "saving" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const summary = useMemo(
    () =>
      calculateSetupSummary({
        primaryIncome,
        workingDays,
        withholdingRate: 0.03,
        otherIncomes,
        expenses,
      }),
    [expenses, otherIncomes, primaryIncome, workingDays],
  );

  useEffect(() => {
    let cancelled = false;

    async function loadProfile() {
      try {
        const supabase = createBrowserSupabaseClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          if (!cancelled) {
            setIsAuthenticated(false);
          }
          return;
        }

        if (!cancelled) {
          setIsAuthenticated(true);
        }

        const response = await fetch("/api/setup", { cache: "no-store" });
        const result = (await response.json()) as {
          profile?: {
            primaryIncome: number;
            workingDays: number;
            withholdingRate: number;
            otherIncomes: SetupOtherIncome[];
            expenses: SetupExpenseLine[];
          } | null;
        };

        if (cancelled || !result.profile) {
          return;
        }

        setPrimaryIncome(result.profile.primaryIncome);
        setWorkingDays(result.profile.workingDays);
        setOtherIncomes(
          result.profile.otherIncomes.length > 0
            ? result.profile.otherIncomes
            : [createEmptyOtherIncome()],
        );
        setExpenses(
          result.profile.expenses.length > 0
            ? result.profile.expenses
            : [createEmptyExpense()],
        );
      } catch {
        // Keep the client-side defaults if no saved setup is available.
      } finally {
        if (!cancelled) {
          setIsLoadingProfile(false);
        }
      }
    }

    void loadProfile();

    return () => {
      cancelled = true;
    };
  }, []);

  if (isAuthenticated === false) {
    return (
      <main className="min-h-screen px-6 py-10 text-[var(--color-text)]">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
          <section className="rounded-[36px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(242,244,232,0.96))] p-8 shadow-[var(--shadow-lg)]">
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
              Setup
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">
              Sign in before starting setup.
            </h1>
            <p className="mt-4 max-w-2xl text-[var(--color-text-muted)]">
              Setup data is now linked to your user profile, so onboarding needs
              an authenticated account.
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                href="/auth"
                className="rounded-2xl border border-[rgba(200,255,0,0.38)] bg-[linear-gradient(180deg,var(--color-primary),var(--color-primary-hover))] px-5 py-3 text-sm font-semibold text-[var(--color-text)] shadow-[var(--shadow-accent)] transition hover:brightness-[1.02]"
              >
                Sign In
              </Link>
              <Link
                href="/"
                className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.82)] px-5 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-[rgba(255,255,255,0.96)]"
              >
                Back Home
              </Link>
            </div>
          </section>
        </div>
      </main>
    );
  }

  function updateOtherIncome(
    id: number,
    field: keyof Omit<SetupOtherIncome, "id">,
    value: string | number,
  ) {
    setOtherIncomes((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: field === "amount" ? Number(value) || 0 : value } : item,
      ),
    );
  }

  function updateExpense(
    id: number,
    field: keyof Omit<SetupExpenseLine, "id">,
    value: string | number,
  ) {
    setExpenses((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: field === "amount" ? Number(value) || 0 : value } : item,
      ),
    );
  }

  function addOtherIncomeLine() {
    setOtherIncomes((current) => [
      ...current,
      createEmptyOtherIncome(),
    ]);
  }

  function removeOtherIncomeLine(id: number) {
    setOtherIncomes((current) => {
      if (current.length === 1) {
        return [{ id: current[0].id, label: "", amount: 0 }];
      }

      return current.filter((item) => item.id !== id);
    });
  }

  function addExpenseLine() {
    setExpenses((current) => [
      ...current,
      createEmptyExpense(),
    ]);
  }

  function removeExpenseLine(id: number) {
    setExpenses((current) => {
      if (current.length === 1) {
        return [{ id: current[0].id, label: "", amount: 0 }];
      }

      return current.filter((item) => item.id !== id);
    });
  }

  function nextStep() {
    setActiveStep((step) => Math.min(3, step + 1));
  }

  function prevStep() {
    setActiveStep((step) => Math.max(1, step - 1));
  }

  async function saveSetup() {
    setSaveState({ status: "saving" });

    try {
      const response = await fetch("/api/setup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          primaryIncome,
          workingDays,
          withholdingRate: 0.03,
          otherIncomes,
          expenses,
        }),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        setSaveState({
          status: "error",
          message: result.message ?? "Failed to save setup.",
        });
        return;
      }

      setSaveState({
        status: "success",
        message: "Setup saved to database.",
      });
    } catch {
      setSaveState({
        status: "error",
        message: "Failed to save setup.",
      });
    }
  }

  const incomeSummary = {
    primaryGross: summary.primaryGross,
    withholding: summary.withholding,
    otherIncomeTotal: summary.otherIncomeTotal,
    totalAfterWithholding: summary.totalAfterWithholding,
  };
  const totalExpense = summary.totalExpense;
  const estimatedRemaining = summary.estimatedRemaining;

  return (
    <main className="min-h-screen px-6 py-10 text-[var(--color-text)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <section className="rounded-[36px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(242,244,232,0.96))] p-8 shadow-[var(--shadow-lg)]">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Setup
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight">
                Get Moniverse ready in three steps.
              </h1>
              <p className="mt-4 max-w-2xl text-[var(--color-text-muted)]">
                Start with income and working days, list the expenses you expect,
                then review the full estimate before using the dashboard daily.
              </p>
              {isLoadingProfile ? (
                <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                  Loading saved setup...
                </p>
              ) : null}
            </div>
            <Link
              href="/"
              className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.82)] px-5 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-[rgba(255,255,255,0.96)]"
            >
              Back Home
            </Link>
          </div>
        </section>

        <section className="rounded-[32px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.76),rgba(242,244,232,0.88))] p-6 shadow-[var(--shadow-md)]">
          <div className="grid gap-3 md:grid-cols-3">
            {steps.map((step) => (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(step.id)}
                className={`rounded-[24px] border px-5 py-4 text-left transition ${
                  activeStep === step.id
                    ? "border-[rgba(200,255,0,0.34)] bg-[linear-gradient(180deg,rgba(200,255,0,0.3),rgba(255,255,255,0.9))] shadow-[var(--shadow-sm)]"
                    : "border-[rgba(127,131,119,0.18)] bg-white/70"
                }`}
              >
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                  Step {step.id}
                </p>
                <p className="mt-2 text-lg font-semibold">{step.label}</p>
              </button>
            ))}
          </div>
        </section>

        {activeStep === 1 ? (
          <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-[32px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(242,244,232,0.92))] p-6 shadow-[var(--shadow-md)]">
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Step 1
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                Set up income
              </h2>

              <div className="mt-6 space-y-5">
                <label className="flex flex-col gap-2 text-sm text-[var(--color-text)]">
                  Primary Income Per Working Day
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={primaryIncome}
                    onChange={(event) => setPrimaryIncome(Number(event.target.value) || 0)}
                    className="rounded-2xl border border-[var(--color-border)] bg-white/90 px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
                  />
                </label>

                <label className="flex max-w-xs flex-col gap-2 text-sm text-[var(--color-text)]">
                  Working Days
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={workingDays}
                    onChange={(event) => setWorkingDays(Number(event.target.value) || 0)}
                    className="rounded-2xl border border-[var(--color-border)] bg-white/90 px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
                  />
                </label>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-[var(--color-text)]">
                      Other Incomes
                    </p>
                    <button
                      type="button"
                      onClick={addOtherIncomeLine}
                      className="rounded-xl border border-[rgba(127,131,119,0.24)] bg-white/80 px-3 py-2 text-sm font-medium text-[var(--color-text)] transition hover:bg-white"
                    >
                      Add Line
                    </button>
                  </div>

                  {otherIncomes.map((item) => (
                    <div
                      key={item.id}
                      className="grid gap-3 md:grid-cols-[1fr_180px_120px]"
                    >
                      <input
                        type="text"
                        value={item.label}
                        onChange={(event) =>
                          updateOtherIncome(item.id, "label", event.target.value)
                        }
                        placeholder="Other income source"
                        className="rounded-2xl border border-[var(--color-border)] bg-white/90 px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
                      />
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.amount}
                        onChange={(event) =>
                          updateOtherIncome(item.id, "amount", event.target.value)
                        }
                        placeholder="0.00"
                        className="rounded-2xl border border-[var(--color-border)] bg-white/90 px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
                      />
                      <button
                        type="button"
                        onClick={() => removeOtherIncomeLine(item.id)}
                        className="rounded-2xl border border-[rgba(127,131,119,0.24)] bg-white/80 px-4 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-white"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <article className="rounded-[32px] border border-[rgba(200,255,0,0.28)] bg-[linear-gradient(180deg,rgba(200,255,0,0.3),rgba(255,255,255,0.94))] p-6 shadow-[var(--shadow-md)]">
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Income Summary
              </p>
              <div className="mt-6 grid gap-4">
                <div className="rounded-[24px] border border-[rgba(127,131,119,0.18)] bg-white/82 p-4">
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Main Income ({formatCurrency(primaryIncome)} × {workingDays} days)
                  </p>
                  <p className="mt-2 text-2xl font-semibold">
                    {formatCurrency(incomeSummary.primaryGross)}
                  </p>
                </div>

                <div className="rounded-[24px] border border-[rgba(127,131,119,0.18)] bg-white/82 p-4">
                  <p className="text-sm text-[var(--color-text-muted)]">
                    3% Withholding Tax
                  </p>
                  <p className="mt-2 text-2xl font-semibold">
                    {formatCurrency(incomeSummary.withholding)}
                  </p>
                </div>

                <div className="rounded-[24px] border border-[rgba(127,131,119,0.18)] bg-white/82 p-4">
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Other Income Total
                  </p>
                  <p className="mt-2 text-2xl font-semibold">
                    {formatCurrency(incomeSummary.otherIncomeTotal)}
                  </p>
                </div>

                <div className="rounded-[24px] border border-[rgba(127,131,119,0.18)] bg-[rgba(34,39,21,0.94)] p-4 text-[var(--color-text-on-dark)]">
                  <p className="text-sm text-[rgba(245,247,236,0.76)]">
                    Total After Withholding
                  </p>
                  <p className="mt-2 text-3xl font-semibold">
                    {formatCurrency(incomeSummary.totalAfterWithholding)}
                  </p>
                </div>
              </div>
            </article>
          </section>
        ) : null}

        {activeStep === 2 ? (
          <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-[32px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(242,244,232,0.92))] p-6 shadow-[var(--shadow-md)]">
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Step 2
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                Add expense
              </h2>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-[var(--color-text)]">
                    Planned Expenses
                  </p>
                  <button
                    type="button"
                    onClick={addExpenseLine}
                    className="rounded-xl border border-[rgba(127,131,119,0.24)] bg-white/80 px-3 py-2 text-sm font-medium text-[var(--color-text)] transition hover:bg-white"
                  >
                    Add Line
                  </button>
                </div>

                {expenses.map((item) => (
                  <div
                    key={item.id}
                    className="grid gap-3 md:grid-cols-[1fr_180px_120px]"
                  >
                    <input
                      type="text"
                      value={item.label}
                      onChange={(event) => updateExpense(item.id, "label", event.target.value)}
                      placeholder="Expense name"
                      className="rounded-2xl border border-[var(--color-border)] bg-white/90 px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
                    />
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.amount}
                      onChange={(event) => updateExpense(item.id, "amount", event.target.value)}
                      placeholder="0.00"
                      className="rounded-2xl border border-[var(--color-border)] bg-white/90 px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
                    />
                    <button
                      type="button"
                      onClick={() => removeExpenseLine(item.id)}
                      className="rounded-2xl border border-[rgba(127,131,119,0.24)] bg-white/80 px-4 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-white"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[32px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.78),rgba(242,244,232,0.9))] p-6 shadow-[var(--shadow-md)]">
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Expense Summary
              </p>
              <div className="mt-6 rounded-[24px] border border-[rgba(127,131,119,0.18)] bg-white/82 p-5">
                <p className="text-sm text-[var(--color-text-muted)]">Total Planned Expense</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight">
                  {formatCurrency(totalExpense)}
                </p>
              </div>
            </article>
          </section>
        ) : null}

        {activeStep === 3 ? (
          <div className="space-y-6">
            <section className="grid gap-6 md:grid-cols-3">
              <article className="rounded-[32px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(242,244,232,0.92))] p-6 shadow-[var(--shadow-md)]">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                  Summary
                </p>
                <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                  Total After Withholding
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-tight">
                  {formatCurrency(incomeSummary.totalAfterWithholding)}
                </p>
              </article>

              <article className="rounded-[32px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(242,244,232,0.92))] p-6 shadow-[var(--shadow-md)]">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                  Summary
                </p>
                <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                  Planned Expense
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-tight">
                  {formatCurrency(totalExpense)}
                </p>
              </article>

              <article className="rounded-[32px] border border-[rgba(200,255,0,0.28)] bg-[linear-gradient(180deg,rgba(200,255,0,0.3),rgba(255,255,255,0.94))] p-6 shadow-[var(--shadow-md)]">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                  Summary
                </p>
                <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                  Estimated Remaining
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-tight">
                  {formatCurrency(estimatedRemaining)}
                </p>
              </article>
            </section>

            <section className="rounded-[32px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.78),rgba(242,244,232,0.9))] p-6 shadow-[var(--shadow-md)]">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                    Save Setup
                  </p>
                  <p className="mt-2 text-[var(--color-text-muted)]">
                    Save this setup to the database so the next session can load
                    your current baseline automatically.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={saveSetup}
                  disabled={saveState.status === "saving"}
                  className="rounded-2xl border border-[rgba(200,255,0,0.38)] bg-[linear-gradient(180deg,var(--color-primary),var(--color-primary-hover))] px-5 py-3 text-sm font-semibold text-[var(--color-text)] shadow-[var(--shadow-accent)] transition hover:brightness-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saveState.status === "saving" ? "Saving..." : "Save to Database"}
                </button>
              </div>

              {saveState.status === "success" ? (
                <p className="mt-4 rounded-2xl border border-[rgba(127,131,119,0.18)] bg-white/80 px-4 py-3 text-sm text-[var(--color-text)]">
                  {saveState.message}
                </p>
              ) : null}

              {saveState.status === "error" ? (
                <p className="mt-4 rounded-2xl border border-[rgba(122,46,46,0.25)] bg-[rgba(122,46,46,0.08)] px-4 py-3 text-sm text-[var(--color-danger)]">
                  {saveState.message}
                </p>
              ) : null}
            </section>
          </div>
        ) : null}

        <section className="flex items-center justify-between rounded-[28px] border border-[var(--card-border)] bg-[rgba(255,255,255,0.68)] p-5 shadow-[var(--shadow-sm)]">
          <button
            type="button"
            onClick={prevStep}
            disabled={activeStep === 1}
            className="rounded-2xl border border-[var(--color-border)] bg-white/80 px-5 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <div className="text-sm text-[var(--color-text-muted)]">
            Step {activeStep} of 3
          </div>

          <button
            type="button"
            onClick={nextStep}
            disabled={activeStep === 3}
            className="rounded-2xl border border-[rgba(200,255,0,0.38)] bg-[linear-gradient(180deg,var(--color-primary),var(--color-primary-hover))] px-5 py-3 text-sm font-semibold text-[var(--color-text)] shadow-[var(--shadow-accent)] transition hover:brightness-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </section>
      </div>
    </main>
  );
}
