import Link from "next/link";

import { getCurrentUser } from "@/lib/auth/server";
import { TransactionList } from "@/components/transactions/transaction-list";
import { listTransactions } from "@/lib/transactions/repository";

export const dynamic = "force-dynamic";

export default async function TransactionsPage() {
  const user = await getCurrentUser();
  const transactions = await listTransactions();

  if (!user) {
    return (
      <main className="min-h-screen px-6 py-10 text-[var(--color-text)]">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
          <section className="rounded-[32px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.85),rgba(242,244,232,0.92))] p-8 shadow-[var(--shadow-lg)]">
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
              Transactions
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">
              Sign in to access your transaction history.
            </h1>
            <p className="mt-4 max-w-2xl text-[var(--color-text-muted)]">
              Transactions are now stored per user, so this page requires an
              authenticated account.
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
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-4 rounded-[32px] border border-[var(--card-border)] bg-[var(--color-card)] p-8 shadow-[var(--shadow-lg)] md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
              Transactions
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">
              Review every income and expense entry.
            </h1>
            <p className="mt-3 max-w-2xl text-[var(--color-text-muted)]">
              This is the first live view backed by Supabase. Add transactions here,
              then the dashboard and recurring rules can build on the same data.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/"
              className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.35)] px-5 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-[rgba(200,255,0,0.08)]"
            >
              Dashboard
            </Link>
            <Link
              href="/transactions/new"
              className="rounded-2xl border border-[rgba(200,255,0,0.38)] bg-[linear-gradient(180deg,var(--color-primary),var(--color-primary-hover))] px-5 py-3 text-sm font-semibold text-[var(--color-text)] shadow-[var(--shadow-accent-strong)] transition hover:brightness-[1.02]"
            >
              Add Transaction
            </Link>
          </div>
        </div>

        <TransactionList transactions={transactions} />
      </div>
    </main>
  );
}
