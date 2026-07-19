"use client";

import { FormEvent, useState } from "react";
import { ArrowLeft, KeyRound, ShieldCheck } from "lucide-react";
import Link from "next/link";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

type LoginResult = { access_token: string; user: { email: string } };

export function AdminClient() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");
    try {
      const response = await fetch(`${apiUrl}/api/v1/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const result = (await response.json()) as LoginResult | { detail?: string };
      if (!response.ok || !("access_token" in result)) throw new Error("detail" in result ? result.detail : "Login failed");
      sessionStorage.setItem("portfolio_access_token", result.access_token);
      setMessage(`Authenticated as ${result.user.email}. Project controls are available through the protected API.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to sign in");
    } finally {
      setIsSubmitting(false);
    }
  }

  return <main className="grid min-h-screen place-items-center px-6"><section className="w-full max-w-md rounded-2xl border border-line bg-panel p-7 shadow-glow"><Link href="/" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-ink"><ArrowLeft size={15} /> Public site</Link><div className="mt-10 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/[.08] text-accent"><ShieldCheck size={21} /></div><p className="mt-6 text-xs uppercase tracking-[.15em] text-accent">Restricted access</p><h1 className="mt-2 text-3xl font-medium tracking-tight">Platform admin</h1><p className="mt-3 text-sm leading-6 text-muted">Use the administrator credentials configured for the FastAPI service. No credentials are stored in the frontend.</p><form className="mt-8 space-y-4" onSubmit={handleSubmit}><label className="block text-sm">Email<input className="mt-2 w-full rounded-lg border border-line bg-canvas px-3 py-2.5 outline-none transition focus:border-blue-400" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label><label className="block text-sm">Password<input className="mt-2 w-full rounded-lg border border-line bg-canvas px-3 py-2.5 outline-none transition focus:border-blue-400" type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={12} required /></label><button className="flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm font-medium text-canvas transition hover:bg-zinc-200 disabled:cursor-wait disabled:opacity-60" disabled={isSubmitting} type="submit"><KeyRound size={16} />{isSubmitting ? "Authenticating…" : "Authenticate"}</button></form>{message && <p aria-live="polite" className="mt-5 rounded-lg border border-line bg-canvas p-3 text-sm text-muted">{message}</p>}</section></main>;
}
