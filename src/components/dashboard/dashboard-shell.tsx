import Link from "next/link";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { TransactionList } from "@/components/transactions/transaction-list";
import type { MonthlyTrendPoint } from "@/lib/finance/summary";
import type { Transaction } from "@/types/database";

type Metric = {
  label: string;
  value: string;
};

type DashboardShellProps = {
  isAuthenticated: boolean;
  planActionHref: string;
  planActionLabel: string;
  primaryActionHref: string;
  primaryActionLabel: string;
  metrics: Metric[];
  insights: string[];
  monthlyTrend: MonthlyTrendPoint[];
  recentTransactions: Transaction[];
};

function getLinePath(values: number[], width: number, height: number, maxValue: number) {
  if (values.length === 0) {
    return "";
  }

  const stepX = values.length > 1 ? width / (values.length - 1) : 0;

  return values
    .map((value, index) => {
      const x = index * stepX;
      const y = height - (value / maxValue) * height;
      return `${index === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
}

export function DashboardShell({
  isAuthenticated,
  planActionHref,
  planActionLabel,
  primaryActionHref,
  primaryActionLabel,
  metrics,
  insights,
  monthlyTrend,
  recentTransactions,
}: DashboardShellProps) {
  const chartWidth = 640;
  const chartHeight = 220;
  const highestValue = Math.max(
    1,
    ...monthlyTrend.flatMap((point) => [point.income, point.expense]),
  );
  const incomePath = getLinePath(
    monthlyTrend.map((point) => point.income),
    chartWidth,
    chartHeight,
    highestValue,
  );
  const expensePath = getLinePath(
    monthlyTrend.map((point) => point.expense),
    chartWidth,
    chartHeight,
    highestValue,
  );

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

            <div className="flex flex-wrap gap-3">
              <Link
                href={planActionHref}
                className="inline-flex items-center rounded-full border border-[rgba(200,255,0,0.34)] bg-[linear-gradient(180deg,var(--color-primary),var(--color-primary-hover))] px-5 py-2.5 text-sm font-semibold text-[var(--color-text)] shadow-[var(--shadow-accent)] transition hover:brightness-[1.02]"
              >
                {planActionLabel}
              </Link>

              {isAuthenticated ? (
                <SignOutButton
                  className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-[rgba(255,255,255,0.82)] px-5 py-2.5 text-sm font-medium text-[var(--color-text)] transition hover:bg-[rgba(255,255,255,0.96)]"
                  label="Logout"
                />
              ) : null}
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="relative">
              <p className="text-sm uppercase tracking-[0.35em] text-[var(--color-text-muted)]">
                Money Overview
              </p>
              <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.94] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                Your money,
                <br />
                plan the{" "}
                <span className="inline-block rounded-[22px] bg-[rgba(200,255,0,0.72)] px-3 py-1 text-[var(--color-text)]">
                  next month
                </span>
                .
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--color-text-muted)]">
                See what you spent this month, what remains right now, and how
                much room you have to carry into the next one. Keep the home
                screen practical: add transactions fast and read your status at a glance.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={primaryActionHref}
                  className="rounded-2xl border border-[rgba(200,255,0,0.38)] bg-[linear-gradient(180deg,var(--color-primary),var(--color-primary-hover))] px-6 py-3 text-sm font-semibold text-[var(--color-text)] shadow-[var(--shadow-accent-strong)] transition hover:brightness-[1.02]"
                >
                  {primaryActionLabel}
                </Link>
                <Link
                  href="/transactions"
                  className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.8)] px-6 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-[rgba(255,255,255,0.96)]"
                >
                  View Transactions
                </Link>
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

      <section className="rounded-[32px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.76),rgba(242,244,232,0.88))] p-6 shadow-[var(--shadow-md)] backdrop-blur">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-[var(--color-text-muted)]">
              Monthly Cashflow Trend
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Real graph from your recent transaction history.
            </h2>
            <p className="mt-3 text-[var(--color-text-muted)]">
              Income and expense are plotted by month so you can see whether your
              cashflow is tightening or opening up over time.
            </p>

            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(127,131,119,0.2)] bg-white/70 px-4 py-2 text-[var(--color-text)]">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
                Income
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(127,131,119,0.2)] bg-white/70 px-4 py-2 text-[var(--color-text)]">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-text)]" />
                Expense
              </span>
            </div>
          </div>

          <div className="grid w-full gap-3 sm:grid-cols-3 lg:max-w-sm">
            {metrics.map((metric) => (
              <article
                key={metric.label}
                className="rounded-[24px] border border-[rgba(127,131,119,0.18)] bg-white/72 p-4 shadow-[var(--shadow-sm)]"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                  {metric.label}
                </p>
                <p className="mt-2 text-xl font-semibold tracking-tight text-[var(--color-text)]">
                  {metric.value}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-[28px] border border-[rgba(127,131,119,0.16)] bg-[linear-gradient(180deg,rgba(255,255,255,0.7),rgba(242,244,232,0.82))] p-4 sm:p-6">
          <svg
            aria-label="Monthly income and expense trend"
            role="img"
            viewBox={`0 0 ${chartWidth} ${chartHeight + 36}`}
            className="h-auto w-full"
          >
            {[0, 1, 2, 3].map((row) => {
              const y = (chartHeight / 3) * row;
              return (
                <line
                  key={row}
                  x1="0"
                  y1={y}
                  x2={chartWidth}
                  y2={y}
                  stroke="rgba(127,131,119,0.22)"
                  strokeDasharray="6 8"
                />
              );
            })}

            <path
              d={incomePath}
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={expensePath}
              fill="none"
              stroke="var(--color-text)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {monthlyTrend.map((point, index) => {
              const stepX = monthlyTrend.length > 1 ? chartWidth / (monthlyTrend.length - 1) : 0;
              const x = index * stepX;
              const incomeY = chartHeight - (point.income / highestValue) * chartHeight;
              const expenseY = chartHeight - (point.expense / highestValue) * chartHeight;

              return (
                <g key={point.label}>
                  <circle cx={x} cy={incomeY} r="6" fill="var(--color-primary)" />
                  <circle cx={x} cy={expenseY} r="6" fill="var(--color-text)" />
                  <text
                    x={x}
                    y={chartHeight + 24}
                    textAnchor="middle"
                    fill="var(--color-text-muted)"
                    fontSize="14"
                    fontFamily="IBM Plex Sans, sans-serif"
                  >
                    {point.label}
                  </text>
                </g>
              );
            })}
          </svg>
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
            Money Notes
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
