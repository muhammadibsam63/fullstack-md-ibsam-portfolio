"use client";

import { useActionState } from "react";
import { ArrowRight, Lock, Mail, AlertTriangle } from "lucide-react";
import { loginAction, type LoginState } from "@/app/admin/actions";

const initial: LoginState = {};

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initial);

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="email" className="mono-label mb-2 block">
          Email
        </label>
        <div className="relative">
          <Mail
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="username"
            className="field pl-10"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="password" className="mono-label mb-2 block">
          Password
        </label>
        <div className="relative">
          <Lock
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="field pl-10"
            placeholder="••••••••"
          />
        </div>
      </div>

      {state.error ? (
        <p
          role="alert"
          className="flex items-start gap-2 border border-[#5a3a00] bg-[#1a1305] p-3 text-[13px] leading-relaxed text-[#d0b98a]"
        >
          <AlertTriangle size={14} className="mt-0.5 shrink-0 text-accent" aria-hidden />
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-accent h-[50px] w-full px-6 disabled:opacity-60"
      >
        {pending ? "Verifying…" : "Enter command center"}
        <ArrowRight size={16} aria-hidden />
      </button>
    </form>
  );
}
