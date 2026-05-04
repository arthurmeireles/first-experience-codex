import type { MonthlyBill } from "@/features/monthly-bills/types/monthly-bill";
import { formatMoney } from "@/lib/money";

type MonthlyBillsListProps = {
  bills: MonthlyBill[];
  onRemove: (billId: string) => void;
  onToggleStatus: (billId: string) => void;
};

export function MonthlyBillsList({
  bills,
  onRemove,
  onToggleStatus,
}: MonthlyBillsListProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
      <div className="grid grid-cols-[72px_1fr_140px_180px] border-b border-zinc-200 bg-zinc-50 px-4 py-3 text-xs font-semibold uppercase text-zinc-500">
        <span>Vence</span>
        <span>Conta</span>
        <span className="text-right">Valor</span>
        <span className="text-right">Acoes</span>
      </div>
      {bills.map((bill) => (
        <div
          key={bill.id}
          className="grid grid-cols-1 gap-3 border-b border-zinc-100 px-4 py-4 last:border-b-0 md:grid-cols-[72px_1fr_140px_180px] md:items-center"
        >
          <p className="text-sm font-medium text-zinc-600">Dia {bill.dueDay}</p>
          <div>
            <p className="font-medium text-zinc-950">{bill.title}</p>
            <p className="mt-1 text-xs text-zinc-500">
              {bill.status === "paid" ? "Pago" : "Pendente"}
            </p>
          </div>
          <p className="font-semibold text-zinc-950 md:text-right">
            {formatMoney(bill.amount)}
          </p>
          <div className="flex gap-2 md:justify-end">
            <button
              className="rounded-md px-2 py-1 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-50"
              onClick={() => onToggleStatus(bill.id)}
              type="button"
            >
              {bill.status === "paid" ? "Reabrir" : "Pagar"}
            </button>
            <button
              className="rounded-md px-2 py-1 text-sm font-medium text-red-700 transition-colors hover:bg-red-50"
              onClick={() => onRemove(bill.id)}
              type="button"
            >
              Remover
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
