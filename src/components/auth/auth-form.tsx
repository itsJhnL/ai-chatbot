"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

type AuthMode = "login" | "signup";

export function AuthForm() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = email.trim();
    setError(null);
    setNotice(null);
    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setIsSubmitting(true);
    const supabase = getSupabaseBrowserClient();
    const result = mode === "login"
      ? await supabase.auth.signInWithPassword({ email: normalizedEmail, password })
      : await supabase.auth.signUp({ email: normalizedEmail, password });
    setIsSubmitting(false);
    if (result.error) {
      setError(result.error.message);
      return;
    }
    if (mode === "signup" && !result.data.session) {
      setNotice("Check your email to confirm your account, then return here to sign in.");
      return;
    }
    router.replace("/");
    router.refresh();
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError(null);
    setNotice(null);
  };

  return (
    <section className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="auth-heading">
      <p className="text-sm font-semibold text-emerald-700">Northstar Chat</p>
      <h1 id="auth-heading" className="mt-2 text-3xl font-semibold tracking-tight text-stone-900">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
      <p className="mt-3 text-sm leading-6 text-stone-600">{mode === "login" ? "Sign in to continue your conversations." : "Set up your workspace in a few seconds."}</p>
      <div className="mt-6 grid grid-cols-2 rounded-lg bg-stone-100 p-1" role="tablist" aria-label="Authentication options">
        <button type="button" role="tab" aria-selected={mode === "login"} onClick={() => switchMode("login")} className={`rounded-md px-3 py-2 text-sm font-medium ${mode === "login" ? "bg-white text-stone-900 shadow-sm" : "text-stone-600"}`}>Log in</button>
        <button type="button" role="tab" aria-selected={mode === "signup"} onClick={() => switchMode("signup")} className={`rounded-md px-3 py-2 text-sm font-medium ${mode === "signup" ? "bg-white text-stone-900 shadow-sm" : "text-stone-600"}`}>Sign up</button>
      </div>
      <form className="mt-6 space-y-4" onSubmit={submit} noValidate>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-stone-700" htmlFor="email">Email address</label>
          <input id="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="min-h-11 w-full rounded-lg border border-stone-300 px-3 outline-none transition placeholder:text-stone-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100" placeholder="you@example.com" required />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-stone-700" htmlFor="password">Password</label>
          <input id="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={(event) => setPassword(event.target.value)} className="min-h-11 w-full rounded-lg border border-stone-300 px-3 outline-none transition placeholder:text-stone-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100" placeholder="At least 8 characters" required />
        </div>
        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{error}</p>}
        {notice && <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800" role="status">{notice}</p>}
        <Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}</Button>
      </form>
    </section>
  );
}
