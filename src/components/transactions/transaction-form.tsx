"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import {
  type CreateTransactionActionState,
} from "@/app/transactions/actions";

type TransactionFormProps = {
  action: (
    state: CreateTransactionActionState,
    payload: FormData,
  ) => Promise<CreateTransactionActionState>;
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-2xl border border-[rgba(200,255,0,0.38)] bg-[linear-gradient(180deg,var(--color-primary),var(--color-primary-hover))] px-5 py-3 text-sm font-semibold text-[var(--color-text)] shadow-[var(--shadow-accent-strong)] transition hover:brightness-[1.02] disabled:cursor-not-allowed disabled:border-transparent disabled:bg-[var(--color-surface-muted)] disabled:text-[rgba(34,39,21,0.7)] disabled:shadow-none"
    >
      {pending ? "Saving..." : "Save Transaction"}
    </button>
  );
}

export function TransactionForm({ action }: TransactionFormProps) {
  const [state, formAction] = useActionState(action, { status: "idle" });

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-[var(--color-text)]">
          Date
          <input
            required
            type="date"
            name="date"
            className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.92)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-[var(--color-text)]">
          Type
          <select
            name="type"
            defaultValue="expense"
            className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.92)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-[var(--color-text)]">
          Amount
          <input
            required
            min="0.01"
            step="0.01"
            type="number"
            name="amount"
            placeholder="0.00"
            className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.92)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-[var(--color-text)]">
          Category
          <input
            required
            type="text"
            name="category"
            placeholder="Salary, Food, Housing..."
            className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.92)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm text-[var(--color-text)]">
        Name
        <input
          required
          type="text"
          name="name"
          placeholder="April Salary, Rent, Spotify..."
          className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.92)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-[var(--color-text)]">
        Note
        <textarea
          name="note"
          rows={4}
          placeholder="Optional context for this transaction"
          className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.92)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
        />
      </label>

      <label className="flex max-w-xs flex-col gap-2 text-sm text-[var(--color-text)]">
        Withholding Rate
        <input
          min="0"
          max="1"
          step="0.01"
          type="number"
          name="withholdingRate"
          defaultValue="0.03"
          className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.92)] px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
        />
        <span className="text-xs text-[var(--color-text-muted)]">
          Keep `0.03` for 3% income withholding. Expense entries will store `0`.
        </span>
      </label>

      {state.status === "error" ? (
        <p className="rounded-2xl border border-[rgba(122,46,46,0.25)] bg-[rgba(122,46,46,0.08)] px-4 py-3 text-sm text-[var(--color-danger)]">
          {state.message}
        </p>
      ) : null}

      <SubmitButton />
    </form>
  );
}
