import Link from "next/link";

export default function NextMonthPlanPage() {
  return (
    <main className="min-h-screen px-6 py-10 text-[var(--color-text)]">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <section className="rounded-[36px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(242,244,232,0.92))] p-8 shadow-[var(--shadow-lg)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
                Next Month Plan
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight">
                Plan next month before it starts.
              </h1>
              <p className="mt-4 max-w-2xl text-[var(--color-text-muted)]">
                This page will become the planning workspace for expected income,
                fixed costs, recurring subscriptions, and your target remaining
                balance for the next month.
              </p>
            </div>
            <Link
              href="/"
              className="rounded-2xl border border-[var(--color-border)] bg-[rgba(255,255,255,0.8)] px-5 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-[rgba(255,255,255,0.96)]"
            >
              Back Home
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <article className="rounded-[28px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(242,244,232,0.9))] p-6 shadow-[var(--shadow-sm)]">
            <p className="text-sm font-medium text-[var(--color-text-muted)]">
              Expected Income
            </p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">
              To be defined
            </p>
          </article>

          <article className="rounded-[28px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(242,244,232,0.9))] p-6 shadow-[var(--shadow-sm)]">
            <p className="text-sm font-medium text-[var(--color-text-muted)]">
              Planned Expenses
            </p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">
              To be defined
            </p>
          </article>

          <article className="rounded-[28px] border border-[rgba(200,255,0,0.28)] bg-[linear-gradient(180deg,rgba(200,255,0,0.3),rgba(255,255,255,0.92))] p-6 shadow-[var(--shadow-md)]">
            <p className="text-sm font-medium text-[var(--color-text-muted)]">
              Target Remaining
            </p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">
              To be defined
            </p>
          </article>
        </section>
      </div>
    </main>
  );
}
