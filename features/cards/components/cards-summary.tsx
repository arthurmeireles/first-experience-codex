import { Card } from "@/components/ui";
import { CARDS_PAGE_COPY } from "@/features/cards/constants/card-copy";
import { formatMoney } from "@/lib/money";

type CardsSummaryProps = {
  availableLimit: number;
  cardsCount: number;
  totalLimit: number;
  usedLimit: number;
};

export function CardsSummary({
  availableLimit,
  cardsCount,
  totalLimit,
  usedLimit,
}: CardsSummaryProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Card>
        <p className="text-sm font-medium text-zinc-500">
          {CARDS_PAGE_COPY.summary.totalLimit}
        </p>
        <p className="mt-2 text-2xl font-semibold text-zinc-950">
          {formatMoney(totalLimit)}
        </p>
      </Card>
      <Card>
        <p className="text-sm font-medium text-zinc-500">
          {CARDS_PAGE_COPY.summary.usedLimit}
        </p>
        <p className="mt-2 text-2xl font-semibold text-zinc-950">
          {formatMoney(usedLimit)}
        </p>
      </Card>
      <Card>
        <p className="text-sm font-medium text-zinc-500">
          {CARDS_PAGE_COPY.summary.availableLimit}
        </p>
        <p className="mt-2 text-2xl font-semibold text-zinc-950">
          {formatMoney(availableLimit)}
        </p>
      </Card>
      <Card>
        <p className="text-sm font-medium text-zinc-500">
          {CARDS_PAGE_COPY.summary.cards}
        </p>
        <p className="mt-2 text-2xl font-semibold text-zinc-950">{cardsCount}</p>
      </Card>
    </div>
  );
}
