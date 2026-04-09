import Link from "next/link";

import { createTransactionAction } from "@/app/transactions/actions";
import { TransactionForm } from "@/components/transactions/transaction-form";

export default function NewTransactionPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,_#f8fbff_0%,_#eef4fb_100%)] px-6 py-10 text-slate-950">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <div className="rounded-[32px] border border-slate-200 bg-white/85 p-8 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.45)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                New Transaction
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight">
                Add a new income or expense entry.
              </h1>
              <p className="mt-3 max-w-2xl text-slate-600">
                Keep the first version simple and accurate. Every later summary
                depends on clean transaction input.
              </p>
            </div>
            <Link
              href="/transactions"
              className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              Back to List
            </Link>
          </div>
        </div>

        <section className="rounded-[32px] border border-slate-200 bg-white/85 p-8 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.45)]">
          <TransactionForm action={createTransactionAction} />
        </section>
      </div>
    </main>
  );
}
