import Link from "next/link";

import { createTransactionAction } from "@/app/transactions/actions";
import { getCurrentUser } from "@/lib/auth/server";
import { TransactionForm } from "@/components/transactions/transaction-form";

export default async function NewTransactionPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <main className="min-h-screen px-6 py-10 text-[var(--color-text)]">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
          <section className="rounded-[32px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.85),rgba(242,244,232,0.92))] p-8 shadow-[var(--shadow-lg)]">
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
              New Transaction
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">
              Sign in before adding transactions.
            </h1>
            <p className="mt-4 max-w-2xl text-[var(--color-text-muted)]">
              Transaction records are now linked to authenticated users.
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
                className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.78)] px-5 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-[rgba(255,255,255,0.96)]"
              >
                Back Home
              </Link>
            </div>
          </section>
        </div>
      </main>
    );
  }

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
