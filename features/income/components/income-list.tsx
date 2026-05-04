import { INCOME_ENTRY_TYPE_OPTIONS } from "@/features/income/constants/income-options";
import type {
  IncomeEntry,
  IncomeEntryStatus,
  IncomeEntryType,
} from "@/features/income/types/income-entry";
import { formatIsoDateLabel } from "@/features/monthly-bills/utils/monthly-expense-calculations";
import { formatMoney } from "@/lib/money";

type IncomeListProps = {
  entries: IncomeEntry[];
  onEdit: (entry: IncomeEntry) => void;
  onRemove: (entryId: string) => void;
  onToggleStatus: (entryId: string) => void;
};

export function IncomeList({
  entries,
  onEdit,
  onRemove,
  onToggleStatus,
}: IncomeListProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
      <div className="grid grid-cols-[1fr_140px_140px_180px] border-b border-zinc-200 bg-zinc-50 px-4 py-3 text-xs font-semibold uppercase text-zinc-500">
        <span>Entrada</span>
        <span>Data</span>
        <span className="text-right">Valor</span>
        <span className="text-right">Acoes</span>
      </div>
      {entries.map((entry) => (
        <div
          key={entry.id}
          className="grid grid-cols-1 gap-3 border-b border-zinc-100 px-4 py-4 last:border-b-0 md:grid-cols-[1fr_140px_140px_180px] md:items-center"
        >
          <div>
            <p className="font-medium text-zinc-950">{entry.title}</p>
            <p className="mt-1 text-xs text-zinc-500">
              {getTypeLabel(entry.type)} - {getStatusLabel(entry.status)}
            </p>
          </div>
          <p className="text-sm font-medium text-zinc-600">
            {formatIsoDateLabel(entry.expectedDate)}
          </p>
          <p className="font-semibold text-zinc-950 md:text-right">
            {formatMoney(entry.amount)}
          </p>
          <div className="flex gap-2 md:justify-end">
            <button
              className="rounded-md px-2 py-1 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
              onClick={() => onEdit(entry)}
              type="button"
            >
              Editar
            </button>
            <button
              className="rounded-md px-2 py-1 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-50"
              onClick={() => onToggleStatus(entry.id)}
              type="button"
            >
              {entry.status === "received" ? "Reabrir" : "Receber"}
            </button>
            <button
              className="rounded-md px-2 py-1 text-sm font-medium text-red-700 transition-colors hover:bg-red-50"
              onClick={() => onRemove(entry.id)}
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

function getTypeLabel(type: IncomeEntryType) {
  return (
    INCOME_ENTRY_TYPE_OPTIONS.find((option) => option.value === type)?.label ??
    type
  );
}

function getStatusLabel(status: IncomeEntryStatus) {
  const labels: Record<IncomeEntryStatus, string> = {
    expected: "Previsto",
    received: "Recebido",
  };

  return labels[status];
}
