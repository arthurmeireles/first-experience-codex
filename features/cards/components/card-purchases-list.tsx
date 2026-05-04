import type { CardPurchase } from "@/features/cards/types/card";
import { formatMoney } from "@/lib/money";

type CardPurchasesListProps = {
  purchases: CardPurchase[];
  onRemovePurchase: (purchaseId: string) => void;
};

export function CardPurchasesList({
  purchases,
  onRemovePurchase,
}: CardPurchasesListProps) {
  if (purchases.length === 0) {
    return (
      <p className="rounded-md bg-zinc-50 px-3 py-3 text-sm text-zinc-500">
        Nenhuma compra neste cartao.
      </p>
    );
  }

  return (
    <div className="divide-y divide-zinc-100 rounded-md border border-zinc-200">
      {purchases.map((purchase) => (
        <div
          key={purchase.id}
          className="grid gap-3 px-3 py-3 sm:grid-cols-[1fr_140px_88px]"
        >
          <div>
            <p className="font-medium text-zinc-950">{purchase.title}</p>
            <p className="mt-1 text-xs text-zinc-500">
              {purchase.installments === 1
                ? "A vista"
                : `${purchase.installments} parcelas`}
            </p>
          </div>
          <p className="font-semibold text-zinc-950 sm:text-right">
            {formatMoney(purchase.amount)}
          </p>
          <button
            className="justify-self-start rounded-md px-2 py-1 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 sm:justify-self-end"
            onClick={() => onRemovePurchase(purchase.id)}
            type="button"
          >
            Remover
          </button>
        </div>
      ))}
    </div>
  );
}
