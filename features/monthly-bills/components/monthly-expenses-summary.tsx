import { Card, InfoPopover } from "@/components/ui";
import { MONTHLY_BILLS_PAGE_COPY } from "@/features/monthly-bills/constants/monthly-bills-copy";
import type { MonthlySummary } from "@/features/monthly-bills/types/monthly-expense";
import { formatMoney } from "@/lib/money";

type MonthlyExpensesSummaryProps = {
  summary: MonthlySummary;
};

export function MonthlyExpensesSummary({
  summary,
}: MonthlyExpensesSummaryProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <SummaryCard
        description="Soma das entradas cadastradas no modulo Entradas, incluindo salario, bolsa, premiacoes, VR e VT previstos para o mes."
        label={MONTHLY_BILLS_PAGE_COPY.summary.income}
        value={summary.incomeTotal}
      />
      <SummaryCard
        description="Soma das despesas recorrentes do mes, como aluguel, internet, academia e contas fixas."
        label={MONTHLY_BILLS_PAGE_COPY.summary.recurring}
        value={summary.recurringTotal}
      />
      <SummaryCard
        description="Soma das compras no cartao, compras unicas pagas no cartao e assinaturas cujo meio de pagamento e cartao."
        label={MONTHLY_BILLS_PAGE_COPY.summary.creditCard}
        value={summary.creditCardTotal}
      />
      <SummaryCard
        description="Soma das compras unicas pagas por Pix ou dinheiro. Compras unicas no cartao aparecem no total do cartao."
        label={MONTHLY_BILLS_PAGE_COPY.summary.oneTime}
        value={summary.oneTimeTotal}
      />
      <SummaryCard
        description="Total de saidas previstas do mes: recorrentes, cartao, compras unicas diretas e assinaturas fora do cartao. O investimento do mes e subtraido no saldo."
        label={MONTHLY_BILLS_PAGE_COPY.summary.planned}
        value={summary.plannedTotal}
      />
      <SummaryCard
        description="Entradas menos todas as saidas do mes e menos o valor definido para investimento mensal."
        label={MONTHLY_BILLS_PAGE_COPY.summary.balance}
        value={summary.plannedBalance}
      />
    </div>
  );
}

function SummaryCard({
  description,
  label,
  value,
}: {
  description: string;
  label: string;
  value: number;
}) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-zinc-500">{label}</p>
        <InfoPopover label={`Explicar ${label}`} content={description} />
      </div>
      <p className="mt-2 text-2xl font-semibold text-zinc-950">
        {formatMoney(value)}
      </p>
    </Card>
  );
}
