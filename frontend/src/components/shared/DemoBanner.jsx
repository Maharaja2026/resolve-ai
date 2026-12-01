import { ShieldAlert } from "lucide-react";

export default function DemoBanner() {
  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 border-b border-amber-200/80 bg-amber-50/90 px-4 py-1.5 text-center text-xs font-medium text-amber-900"
    >
      <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden />
      <span>
        DEMO ENVIRONMENT — All order, refund, cancellation, and shipping operations are simulated.
      </span>
    </div>
  );
}
