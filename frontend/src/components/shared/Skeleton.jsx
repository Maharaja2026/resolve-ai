import { Headphones } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Skeleton({ className }) {
  return (
    <div
      className={cn("skeleton-shimmer rounded-lg", className)}
      aria-hidden
    />
  );
}

export function AppLoader({
  label = "Loading ResolveAI",
  sublabel = "Connecting to your support workspace...",
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[100dvh] flex-col items-center justify-center bg-slate-50 px-6 text-slate-900"
    >
      <div className="flex w-full max-w-xs flex-col items-center text-center animate-fade-up">
        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-600/20">
          <Headphones className="h-5 w-5" aria-hidden />
          <span className="absolute -inset-1 rounded-2xl border border-teal-500/30 animate-ping [animation-duration:2.2s]" />
        </div>
        <p className="mt-5 text-sm font-semibold tracking-tight">{label}</p>
        <p className="mt-1 text-xs text-slate-500">{sublabel}</p>
        <div className="mt-5 h-1 w-44 overflow-hidden rounded-full bg-slate-200">
          <div className="animate-ra-progress h-full w-1/2 rounded-full bg-teal-600" />
        </div>
      </div>
    </div>
  );
}
