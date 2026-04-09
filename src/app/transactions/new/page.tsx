import Link from "next/link";

import { createTransactionAction } from "@/app/transactions/actions";
import { TransactionForm } from "@/components/transactions/transaction-form";

export default function NewTransactionPage() {
  return (
    <main className="min-h-screen px-6 py-10 text-[var(--color-text)]">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <div className="rounded-[32px] border border-[var(--card-border)] bg-[var(--color-card)] p-8 shadow-[var(--shadow-lg)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                New Transaction
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight">
                Add a new income or expense entry.
              </h1>
              <p className="mt-3 max-w-2xl text-[var(--color-text-muted)]">
                Keep the first version simple and accurate. Every later summary
                depends on clean transaction input.
              </p>
            </div>
            <Link
              href="/transactions"
              className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.35)] px-5 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-[rgba(200,255,0,0.08)]"
            >
              Back to List
            </Link>
          </div>
        </div>

        <section className="rounded-[32px] border border-[var(--card-border)] bg-[var(--color-card)] p-8 shadow-[var(--shadow-lg)]">
          <TransactionForm action={createTransactionAction} />
        </section>
      </div>
    </main>
  );
}
