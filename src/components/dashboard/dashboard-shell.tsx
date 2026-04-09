type Metric = {
  label: string;
  value: string;
};

type DashboardShellProps = {
  metrics: Metric[];
  insights: string[];
};

export function DashboardShell({
  metrics,
  insights,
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
              The repo is now set up for implementation with a Next.js app,
              Supabase schema, validation, and finance-rule modules.
            </p>
          </div>
          <div className="rounded-3xl border border-sky-200/10 bg-white/5 px-5 py-4">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
              MVP Focus
            </p>
            <p className="mt-2 text-lg font-medium">Transactions, summaries, subscriptions</p>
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
            Ready Structure
          </p>
          <ul className="mt-5 space-y-3 text-slate-700">
            <li>`src/app` for routes and page layout</li>
            <li>`src/lib/finance` for summary and tax logic</li>
            <li>`src/lib/subscriptions` for recurring rules</li>
            <li>`src/lib/validations` for Zod schemas</li>
            <li>`supabase/migrations` for the database source of truth</li>
          </ul>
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

