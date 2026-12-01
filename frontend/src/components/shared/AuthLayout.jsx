import Link from "next/link";
import { Headphones, ShieldCheck, Workflow, Zap } from "lucide-react";

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-[100dvh] bg-slate-50 lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-zinc-950 p-12 text-white lg:flex">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_10%,rgba(13,148,136,0.22),transparent_65%)]"
        />
        <Link href="/login" className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white shadow-lg shadow-teal-600/25">
            <Headphones className="h-5 w-5" aria-hidden />
          </div>
          <span className="text-lg font-semibold tracking-tight">ResolveAI</span>
        </Link>

        <div className="relative z-10 max-w-md space-y-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-300">
            <Workflow className="h-3.5 w-3.5" />
            LangGraph Agentic Support Platform
          </span>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight">
            Autonomous order resolution with human-in-the-loop guardrails.
          </h2>
          <p className="text-sm leading-relaxed text-zinc-400">
            Track shipments, check deterministic refund eligibility, cite store
            policies, and route sensitive actions through auditable staff approvals.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-teal-400" />
              Groq primary + Gemini fallback
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-teal-400" />
              Allowlisted tools + RLS
            </span>
          </div>
        </div>

        <p className="relative z-10 text-xs text-zinc-500">
          ResolveAI · Simulated Demo Environment
        </p>
      </div>

      <div className="flex flex-col justify-center px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-md animate-fade-up">
          <Link href="/login" className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm">
              <Headphones className="h-4 w-4" aria-hidden />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              ResolveAI
            </span>
          </Link>
          <div className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm sm:p-8">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>
            ) : null}
            <div className="mt-7">{children}</div>
            {footer ? (
              <p className="mt-6 text-center text-sm text-slate-600">{footer}</p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
