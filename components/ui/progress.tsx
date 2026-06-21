import { cn, formatPercent } from "@/lib/utils";
import type { StatusTone } from "@/types/agency";

const fillClasses: Record<StatusTone, string> = {
  neutral: "bg-stone-500",
  success: "bg-emerald-600",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  info: "bg-sky-500"
};

export function Progress({
  value,
  tone = "neutral"
}: {
  value: number;
  tone?: StatusTone;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
        <div className={cn("h-full rounded-full", fillClasses[tone])} style={{ width: `${value}%` }} />
      </div>
      <span className="w-11 text-right text-xs font-semibold text-stone-600">{formatPercent(value)}</span>
    </div>
  );
}
