import Link from "next/link";

import { TransactionList } from "@/components/transactions/transaction-list";
import type { Transaction } from "@/types/database";

type Metric = {
  label: string;
  value: string;
};

type DashboardShellProps = {
  metrics: Metric[];
  insights: string[];
  recentTransactions: Transaction[];
};

export function DashboardShell({
  metrics,
  insights,
  recentTransactions,
}: DashboardShellProps) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      <section className="rounded-[32px] border border-white/10 bg-slate-950/75 p-8 text-white shadow-[0_30px_80px_-40px_rgba(15,23,42,0.9)] backdrop-blur">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-200/70">
              Personal Finance Web App
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">
              Moniverse keeps the money story readable.
            </h1>
            <p className="mt-4 text-base text-slate-300">
              Live transaction data now powers the monthly summary. The next layers
              are recurring subscriptions, yearly tax estimates, and smarter insights.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/transactions"
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              View Transactions
            </Link>
            <Link
              href="/transactions/new"
              className="rounded-2xl bg-sky-400 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-sky-300"
            >
              Add Transaction
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className="rounded-[28px] border border-[var(--card-border)] bg-[var(--card)] p-6 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.65)] backdrop-blur"
          >
            <p className="text-sm font-medium text-slate-500">{metric.label}</p>
            <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
              {metric.value}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-[28px] border border-[var(--card-border)] bg-[var(--card)] p-6 backdrop-blur">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-400">
            Recent Transactions
          </p>
          <div className="mt-5">
            <TransactionList transactions={recentTransactions} />
          </div>
        </article>

        <article className="rounded-[28px] border border-[var(--card-border)] bg-[var(--card)] p-6 backdrop-blur">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-400">
            Starter Insights
          </p>
          <ul className="mt-5 space-y-3 text-slate-700">
            {insights.map((insight) => (
              <li key={insight}>{insight}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
