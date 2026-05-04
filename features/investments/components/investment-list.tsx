import type { Investment } from "@/features/investments/types/investment";
import { formatMoney } from "@/lib/money";

type InvestmentListProps = {
  investments: Investment[];
};

export function InvestmentList({ investments }: InvestmentListProps) {
  if (investments.length === 0) {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
      <div className="grid grid-cols-[1fr_160px] border-b border-zinc-200 bg-zinc-50 px-4 py-3 text-xs font-semibold uppercase text-zinc-500">
        <span>Titulo</span>
        <span className="text-right">Valor</span>
      </div>
      {investments.map((investment) => (
        <div
          key={investment.id}
          className="grid grid-cols-[1fr_160px] border-b border-zinc-100 px-4 py-4 last:border-b-0"
        >
          <div>
            <p className="font-medium text-zinc-950">{investment.title}</p>
            <p className="mt-1 text-xs text-zinc-500">Investimento manual</p>
          </div>
          <p className="text-right font-semibold text-zinc-950">
            {formatMoney(investment.amount)}
          </p>
        </div>
      ))}
    </div>
  );
}
