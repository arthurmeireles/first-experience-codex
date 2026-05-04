import type { UpcomingDueItem } from "@/features/monthly-bills/types/monthly-expense";
import { formatMoney } from "@/lib/money";

type UpcomingDueListProps = {
  items: UpcomingDueItem[];
};

export function UpcomingDueList({ items }: UpcomingDueListProps) {
  return (
    <section className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
      <div className="border-b border-zinc-200 bg-zinc-50 px-4 py-3">
        <h2 className="text-sm font-semibold uppercase text-zinc-500">
          Proximos vencimentos
        </h2>
      </div>
      <div className="divide-y divide-zinc-100">
        {items.map((item) => (
          <div
            key={`${item.source}-${item.id}`}
            className="grid gap-3 px-4 py-4 md:grid-cols-[1fr_120px_140px]"
          >
            <div>
              <p className="font-medium text-zinc-950">{item.title}</p>
              <p className="mt-1 text-xs text-zinc-500">
                {getSourceLabel(item.source)} - {getStatusLabel(item.status)}
              </p>
            </div>
            <p className="text-sm font-medium text-zinc-600 md:text-right">
              {item.dueLabel}
            </p>
            <p className="font-semibold text-zinc-950 md:text-right">
              {formatMoney(item.amount)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function getSourceLabel(source: UpcomingDueItem["source"]) {
  const labels: Record<UpcomingDueItem["source"], string> = {
    "card-subscription": "Assinatura",
    "credit-card": "Cartao",
    "monthly-investment": "Investimento",
    "one-time": "Despesa unica",
    recurring: "Recorrente",
  };

  return labels[source];
}

function getStatusLabel(status: UpcomingDueItem["status"]) {
  const labels: Record<UpcomingDueItem["status"], string> = {
    overdue: "Atrasado",
    paid: "Pago",
    pending: "Pendente",
  };

  return labels[status];
}
