import { AuthForm } from "@/components/auth/auth-form";

export default function AuthPage() {
  return (
    <main className="min-h-screen px-6 py-10 text-[var(--color-text)]">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <section className="rounded-[36px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(242,244,232,0.96))] p-8 shadow-[var(--shadow-lg)]">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-muted)]">
            Authentication
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            Create your Moniverse account.
          </h1>
          <p className="mt-4 max-w-2xl text-[var(--color-text-muted)]">
            Each user should own their own finance data. Sign up or sign in here
            before saving setup, transactions, and planning records.
          </p>
        </section>

        <section className="rounded-[32px] border border-[var(--card-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(242,244,232,0.92))] p-6 shadow-[var(--shadow-md)]">
          <AuthForm />
        </section>
      </div>
    </main>
  );
}
