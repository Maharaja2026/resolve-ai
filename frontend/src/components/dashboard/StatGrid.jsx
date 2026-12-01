import { Card, CardBody } from "@/components/shared/Card";
import Skeleton from "@/components/shared/Skeleton";

export default function StatGrid({ stats, loading }) {
  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-[112px] rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 animate-fade-up">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card
            key={stat.label}
            className="rounded-2xl border-slate-200/90 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md"
          >
            <CardBody className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {stat.label}
                </p>
                <p className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900">
                  {stat.value}
                </p>
                {stat.hint ? (
                  <p className="mt-1 truncate text-xs text-slate-500">{stat.hint}</p>
                ) : null}
              </div>
              {Icon ? (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
              ) : null}
            </CardBody>
          </Card>
        );
      })}
    </div>
  );
}
