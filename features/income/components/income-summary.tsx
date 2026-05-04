import { Card } from "@/components/ui";
import { INCOME_PAGE_COPY } from "@/features/income/constants/income-copy";
import type { IncomeSummary as IncomeSummaryType } from "@/features/income/types/income-entry";
import { formatMoney } from "@/lib/money";

type IncomeSummaryProps = {
  summary: IncomeSummaryType;
};

export function IncomeSummary({ summary }: IncomeSummaryProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <SummaryCard
        label={INCOME_PAGE_COPY.summary.expected}
        value={formatMoney(summary.expectedTotal)}
      />
      <SummaryCard
        label={INCOME_PAGE_COPY.summary.received}
        value={formatMoney(summary.receivedTotal)}
      />
      <SummaryCard
        label={INCOME_PAGE_COPY.summary.pending}
        value={formatMoney(summary.pendingTotal)}
      />
      <SummaryCard
        label={INCOME_PAGE_COPY.summary.count}
        value={String(summary.entriesCount)}
      />
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <p className="text-sm font-medium text-zinc-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-zinc-950">{value}</p>
    </Card>
  );
}
