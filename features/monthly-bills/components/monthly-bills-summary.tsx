import { Card } from "@/components/ui";
import { MONTHLY_BILLS_PAGE_COPY } from "@/features/monthly-bills/constants/monthly-bills-copy";
import { formatMoney } from "@/lib/money";

type MonthlyBillsSummaryProps = {
  paidAmount: number;
  pendingAmount: number;
  totalAmount: number;
};

export function MonthlyBillsSummary({
  paidAmount,
  pendingAmount,
  totalAmount,
}: MonthlyBillsSummaryProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <p className="text-sm font-medium text-zinc-500">
          {MONTHLY_BILLS_PAGE_COPY.summary.total}
        </p>
        <p className="mt-2 text-2xl font-semibold text-zinc-950">
          {formatMoney(totalAmount)}
        </p>
      </Card>
      <Card>
        <p className="text-sm font-medium text-zinc-500">
          {MONTHLY_BILLS_PAGE_COPY.summary.pending}
        </p>
        <p className="mt-2 text-2xl font-semibold text-zinc-950">
          {formatMoney(pendingAmount)}
        </p>
      </Card>
      <Card>
        <p className="text-sm font-medium text-zinc-500">
          {MONTHLY_BILLS_PAGE_COPY.summary.paid}
        </p>
        <p className="mt-2 text-2xl font-semibold text-zinc-950">
          {formatMoney(paidAmount)}
        </p>
      </Card>
    </div>
  );
}
