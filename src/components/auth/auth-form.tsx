"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { createBrowserSupabaseClient } from "@/lib/supabase/client";

type Mode = "sign-in" | "sign-up";

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("sign-up");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [state, setState] = useState<{
    status: "idle" | "loading" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  async function submit() {
    const supabase = createBrowserSupabaseClient();
    setState({ status: "loading" });

    if (mode === "sign-up") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        setState({ status: "error", message: error.message });
        return;
      }

      setState({
        status: "success",
        message:
          "Account created. If email confirmation is enabled, confirm your email before signing in.",
      });
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setState({ status: "error", message: error.message });
      return;
    }

    setState({ status: "success", message: "Signed in successfully." });
    router.refresh();
    router.push("/");
  }

  async function signOut() {
    const supabase = createBrowserSupabaseClient();
    await supabase.auth.signOut();
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setMode("sign-up")}
          className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
            mode === "sign-up"
              ? "bg-[linear-gradient(180deg,var(--color-primary),var(--color-primary-hover))] text-[var(--color-text)]"
              : "border border-[var(--color-border)] bg-white/70 text-[var(--color-text)]"
          }`}
        >
          Sign Up
        </button>
        <button
          type="button"
          onClick={() => setMode("sign-in")}
          className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
            mode === "sign-in"
              ? "bg-[linear-gradient(180deg,var(--color-primary),var(--color-primary-hover))] text-[var(--color-text)]"
              : "border border-[var(--color-border)] bg-white/70 text-[var(--color-text)]"
          }`}
        >
          Sign In
        </button>
      </div>

      <div className="space-y-4">
        <label className="flex flex-col gap-2 text-sm text-[var(--color-text)]">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="rounded-2xl border border-[var(--color-border)] bg-white/90 px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-[var(--color-text)]">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="rounded-2xl border border-[var(--color-border)] bg-white/90 px-4 py-3 outline-none transition focus:border-[var(--color-primary)]"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={submit}
          disabled={state.status === "loading" || !email || !password}
          className="rounded-2xl border border-[rgba(200,255,0,0.38)] bg-[linear-gradient(180deg,var(--color-primary),var(--color-primary-hover))] px-5 py-3 text-sm font-semibold text-[var(--color-text)] shadow-[var(--shadow-accent)] transition hover:brightness-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state.status === "loading"
            ? "Please wait..."
            : mode === "sign-up"
              ? "Create Account"
              : "Sign In"}
        </button>
        <button
          type="button"
          onClick={signOut}
          className="rounded-2xl border border-[var(--color-border)] bg-white/75 px-5 py-3 text-sm font-medium text-[var(--color-text)] transition hover:bg-white"
        >
          Sign Out
        </button>
      </div>

      {state.status === "success" ? (
        <p className="rounded-2xl border border-[rgba(127,131,119,0.18)] bg-white/80 px-4 py-3 text-sm text-[var(--color-text)]">
          {state.message}
        </p>
      ) : null}

      {state.status === "error" ? (
        <p className="rounded-2xl border border-[rgba(122,46,46,0.25)] bg-[rgba(122,46,46,0.08)] px-4 py-3 text-sm text-[var(--color-danger)]">
          {state.message}
        </p>
      ) : null}
    </div>
  );
}
