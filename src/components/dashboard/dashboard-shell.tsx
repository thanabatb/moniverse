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
      <section className="relative overflow-hidden rounded-[40px] border border-[rgba(127,131,119,0.22)] bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(242,244,232,0.96))] p-8 text-[var(--color-text)] shadow-[var(--shadow-lg)] backdrop-blur md:p-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,rgba(200,255,0,0.24),transparent_62%)]" />
        <div className="pointer-events-none absolute left-[-4rem] top-20 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(210,249,31,0.18),transparent_70%)] blur-2xl" />
        <div className="pointer-events-none absolute right-[-5rem] bottom-12 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(200,255,0,0.14),transparent_70%)] blur-2xl" />

        <div className="relative flex flex-col gap-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[rgba(200,255,0,0.22)] text-lg font-semibold text-[var(--color-text)]">
                M
              </div>
              <div>
                <p className="text-2xl font-semibold tracking-tight">Moniverse</p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Your money, yourniverse
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-sm text-[var(--color-text-muted)]">
              <span className="rounded-full border border-[rgba(127,131,119,0.2)] bg-[rgba(255,255,255,0.76)] px-4 py-2">
                Monthly Clarity
              </span>
              <span className="rounded-full border border-[rgba(127,131,119,0.2)] bg-[rgba(255,255,255,0.76)] px-4 py-2">
                Subscription Awareness
              </span>
              <span className="rounded-full border border-[rgba(127,131,119,0.2)] bg-[rgba(255,255,255,0.76)] px-4 py-2">
                Tax Signals
              </span>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="relative">
              <p className="text-sm uppercase tracking-[0.35em] text-[var(--color-text-muted)]">
                Live Personal Finance Dashboard
              </p>
              <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.94] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                Track every move.
                <br />
                See your{" "}
                <span className="inline-block rounded-[22px] bg-[rgba(200,255,0,0.72)] px-3 py-1 text-[var(--color-text)]">
                  monthly balance
                </span>{" "}
                and spot what matters.
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--color-text-muted)]">
                Live transaction data now powers the monthly summary. The next
                layers are recurring subscriptions, yearly tax estimates, and
                smarter insights built around your actual spending flow.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/transactions/new"
                  className="rounded-2xl border border-[rgba(200,255,0,0.38)] bg-[linear-gradient(180deg,var(--color-primary),var(--color-primary-hover))] px-6 py-3 text-sm font-semibold text-[var(--color-text)] shadow-[var(--shadow-accent-strong)] transition hover:brightness-[1.02]"
                >
                  Add Transaction
                </Link>
                <Link
                  href="/transactions"
                  className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.8)] px-6 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-[rgba(255,255,255,0.96)]"
                >
                  View Transactions
                </Link>
              </div>

              <div className="relative mt-14 hidden h-44 overflow-hidden rounded-[28px] border border-[rgba(127,131,119,0.16)] bg-[linear-gradient(180deg,rgba(255,255,255,0.54),rgba(242,244,232,0.58))] lg:block">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 920 180"
                  className="absolute inset-0 h-full w-full"
                >
                  <path
                    d="M0 120 C80 150, 120 50, 210 75 S340 190, 430 120 S560 30, 650 92 S780 175, 920 60"
                    fill="none"
                    stroke="rgba(34,39,21,0.92)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <circle cx="210" cy="75" r="9" fill="var(--color-primary)" />
                  <circle cx="430" cy="120" r="9" fill="var(--color-text)" />
                  <circle cx="650" cy="92" r="9" fill="#58e5ef" />
                  <circle cx="790" cy="145" r="9" fill="#e6d05a" />
                </svg>

                <div className="absolute left-8 top-6 rounded-2xl border border-[rgba(127,131,119,0.18)] bg-white/88 px-4 py-3 shadow-[var(--shadow-sm)]">
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                    Monthly Income
                  </p>
                  <p className="mt-2 text-xl font-semibold text-[var(--color-text)]">
                    {metrics[0]?.value}
                  </p>
                </div>

                <div className="absolute left-[38%] top-16 rounded-2xl border border-[rgba(127,131,119,0.18)] bg-white/88 px-4 py-3 shadow-[var(--shadow-sm)]">
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                    Withholding
                  </p>
                  <p className="mt-2 text-xl font-semibold text-[var(--color-text)]">
                    {metrics[3]?.value}
                  </p>
                </div>

                <div className="absolute right-8 top-9 rounded-2xl border border-[rgba(127,131,119,0.18)] bg-white/88 px-4 py-3 shadow-[var(--shadow-sm)]">
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                    Net Balance
                  </p>
                  <p className="mt-2 text-xl font-semibold text-[var(--color-text)]">
                    {metrics[2]?.value}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {metrics.map((metric, index) => (
                <article
                  key={metric.label}
                  className={`rounded-[28px] border p-6 shadow-[var(--shadow-md)] backdrop-blur ${
                    index === 0
                      ? "border-[rgba(200,255,0,0.28)] bg-[linear-gradient(180deg,rgba(200,255,0,0.34),rgba(255,255,255,0.92))]"
                      : "border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(242,244,232,0.92))]"
                  }`}
                >
                  <p className="text-sm font-medium text-[var(--color-text-muted)]">
                    {metric.label}
                  </p>
                  <p className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-text)]">
                    {metric.value}
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="h-1.5 w-14 rounded-full bg-[var(--color-primary)]" />
                    <span className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                      Live
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-[28px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(242,244,232,0.85))] p-6 shadow-[var(--shadow-sm)] backdrop-blur">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-[var(--color-text-muted)]">
            Recent Transactions
          </p>
          <div className="mt-5">
            <TransactionList transactions={recentTransactions} />
          </div>
        </article>

        <article className="rounded-[28px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(242,244,232,0.85))] p-6 shadow-[var(--shadow-sm)] backdrop-blur">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-[var(--color-text-muted)]">
            Starter Insights
          </p>
          <ul className="mt-5 space-y-3 text-[var(--color-text)]">
            {insights.map((insight) => (
              <li key={insight} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]" />
                <span>{insight}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
