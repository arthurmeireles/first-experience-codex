import { Button, Card } from "@/components/ui";
import { MONTHLY_BILLS_PAGE_COPY } from "@/features/monthly-bills/constants/monthly-bills-copy";
import type { MonthlyCycle } from "@/features/monthly-bills/types/monthly-expense";
import { formatIsoDateLabel } from "@/features/monthly-bills/utils/monthly-expense-calculations";

type MonthlyCyclePanelProps = {
  cycle: MonthlyCycle;
  onAdvance: () => void;
};

export function MonthlyCyclePanel({
  cycle,
  onAdvance,
}: MonthlyCyclePanelProps) {
  return (
    <Card>
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500">
            {MONTHLY_BILLS_PAGE_COPY.cycle.title}
          </p>
          <h2 className="mt-1 text-xl font-semibold text-zinc-950">
            {MONTHLY_BILLS_PAGE_COPY.cycle.expensesLabel}{" "}
            {formatReferenceMonth(cycle.expensesReferenceMonth)}
          </h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            {MONTHLY_BILLS_PAGE_COPY.cycle.incomeLabel}{" "}
            {formatIsoDateLabel(cycle.incomeStartDate)} ate{" "}
            {formatIsoDateLabel(cycle.incomeEndDate)}
          </p>
          <p className="mt-1 text-xs leading-5 text-zinc-500">
            {MONTHLY_BILLS_PAGE_COPY.cycle.description}
          </p>
        </div>
        <Button onClick={onAdvance}>
          {MONTHLY_BILLS_PAGE_COPY.actions.advanceCycle}
        </Button>
      </div>
    </Card>
  );
}

function formatReferenceMonth(value: string) {
  const [year, month] = value.split("-");

  if (!year || !month) {
    return value;
  }

  return `${month}/${year}`;
}
