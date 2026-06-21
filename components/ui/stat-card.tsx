import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Stat } from "@/types/agency";

export function StatCard({ stat }: { stat: Stat }) {
  return (
    <Card className="min-h-32">
      <p className="text-sm font-medium text-stone-600">{stat.label}</p>
      <div className="mt-4 flex items-end justify-between gap-3">
        <strong className="text-3xl font-bold tracking-normal text-ink">{stat.value}</strong>
        <Badge tone={stat.tone}>{stat.change}</Badge>
      </div>
    </Card>
  );
}
