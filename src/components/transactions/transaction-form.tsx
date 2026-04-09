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
      className="inline-flex items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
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
        <label className="flex flex-col gap-2 text-sm text-slate-700">
          Date
          <input
            required
            type="date"
            name="date"
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-slate-400"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-slate-700">
          Type
          <select
            name="type"
            defaultValue="expense"
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-slate-400"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-slate-700">
          Amount
          <input
            required
            min="0.01"
            step="0.01"
            type="number"
            name="amount"
            placeholder="0.00"
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-slate-400"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-slate-700">
          Category
          <input
            required
            type="text"
            name="category"
            placeholder="Salary, Food, Housing..."
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-slate-400"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm text-slate-700">
        Name
        <input
          required
          type="text"
          name="name"
          placeholder="April Salary, Rent, Spotify..."
          className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-slate-400"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-slate-700">
        Note
        <textarea
          name="note"
          rows={4}
          placeholder="Optional context for this transaction"
          className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-slate-400"
        />
      </label>

      <label className="flex max-w-xs flex-col gap-2 text-sm text-slate-700">
        Withholding Rate
        <input
          min="0"
          max="1"
          step="0.01"
          type="number"
          name="withholdingRate"
          defaultValue="0.03"
          className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-slate-400"
        />
        <span className="text-xs text-slate-500">
          Keep `0.03` for 3% income withholding. Expense entries will store `0`.
        </span>
      </label>

      {state.status === "error" ? (
        <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {state.message}
        </p>
      ) : null}

      <SubmitButton />
    </form>
  );
}
