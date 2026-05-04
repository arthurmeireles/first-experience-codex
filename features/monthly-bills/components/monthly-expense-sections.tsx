import { Card } from "@/components/ui";
import { MONTHLY_BILLS_PAGE_COPY } from "@/features/monthly-bills/constants/monthly-bills-copy";
import type {
  CreditCardExpense,
  CardSubscriptionExpense,
  MonthlyInvestmentPlan,
  OneTimeExpense,
  PaymentStatus,
  RecurringExpense,
} from "@/features/monthly-bills/types/monthly-expense";
import {
  formatIsoDateLabel,
  getPaymentMethodLabel,
} from "@/features/monthly-bills/utils/monthly-expense-calculations";
import { formatMoney } from "@/lib/money";

type MonthlyExpenseSectionsProps = {
  creditCardExpenses: CreditCardExpense[];
  cardSubscriptionExpenses: CardSubscriptionExpense[];
  monthlyInvestmentPlan: MonthlyInvestmentPlan;
  oneTimeExpenses: OneTimeExpense[];
  recurringExpenses: RecurringExpense[];
  onEditCreditCard: (expense: CreditCardExpense) => void;
  onEditMonthlyInvestment: () => void;
  onEditSubscription: (expense: CardSubscriptionExpense) => void;
  onEditOneTime: (expense: OneTimeExpense) => void;
  onEditRecurring: (expense: RecurringExpense) => void;
  onRemoveCreditCard: (expenseId: string) => void;
  onRemoveSubscription: (expenseId: string) => void;
  onRemoveOneTime: (expenseId: string) => void;
  onRemoveRecurring: (expenseId: string) => void;
  onToggleCreditCardStatus: (expenseId: string) => void;
  onToggleMonthlyInvestmentStatus: () => void;
  onToggleSubscriptionStatus: (expenseId: string) => void;
  onToggleOneTimeStatus: (expenseId: string) => void;
  onToggleRecurringStatus: (expenseId: string) => void;
};

export function MonthlyExpenseSections({
  creditCardExpenses,
  cardSubscriptionExpenses,
  monthlyInvestmentPlan,
  oneTimeExpenses,
  recurringExpenses,
  onEditCreditCard,
  onEditMonthlyInvestment,
  onEditSubscription,
  onEditOneTime,
  onEditRecurring,
  onRemoveCreditCard,
  onRemoveSubscription,
  onRemoveOneTime,
  onRemoveRecurring,
  onToggleCreditCardStatus,
  onToggleMonthlyInvestmentStatus,
  onToggleSubscriptionStatus,
  onToggleOneTimeStatus,
  onToggleRecurringStatus,
}: MonthlyExpenseSectionsProps) {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <ExpenseSection
        items={[
          {
            amount: monthlyInvestmentPlan.amount,
            detail: `Dia ${monthlyInvestmentPlan.dueDay}`,
            id: "monthly-investment",
            source: monthlyInvestmentPlan,
            status: monthlyInvestmentPlan.status,
            title: MONTHLY_BILLS_PAGE_COPY.sections.monthlyInvestment,
          },
        ]}
        title={MONTHLY_BILLS_PAGE_COPY.sections.monthlyInvestment}
        onEdit={onEditMonthlyInvestment}
        onToggleStatus={onToggleMonthlyInvestmentStatus}
      />
      <ExpenseSection
        items={recurringExpenses.map((expense) => ({
          amount: expense.amount,
          detail: `Vence dia ${expense.dueDay}`,
          id: expense.id,
          source: expense,
          status: expense.status,
          title: expense.title,
        }))}
        title={MONTHLY_BILLS_PAGE_COPY.sections.recurring}
        onEdit={onEditRecurring}
        onRemove={onRemoveRecurring}
        onToggleStatus={onToggleRecurringStatus}
          />
      <ExpenseSection
        items={oneTimeExpenses.map((expense) => ({
          amount: expense.amount,
          detail: `${formatIsoDateLabel(expense.occurredDate)} - ${getPaymentMethodLabel(expense.paymentMethod)}`,
          id: expense.id,
          source: expense,
          status: expense.status,
          title: expense.title,
        }))}
        title={MONTHLY_BILLS_PAGE_COPY.sections.oneTime}
        onEdit={onEditOneTime}
        onRemove={onRemoveOneTime}
        onToggleStatus={onToggleOneTimeStatus}
      />
      <ExpenseSection
        items={creditCardExpenses.map((expense) => ({
          amount: expense.amount,
          detail: `${expense.cardName} - ${expense.currentInstallment}/${expense.installments}`,
          id: expense.id,
          source: expense,
          status: expense.status,
          title: expense.title,
        }))}
        title={MONTHLY_BILLS_PAGE_COPY.sections.creditCard}
        onEdit={onEditCreditCard}
        onRemove={onRemoveCreditCard}
        onToggleStatus={onToggleCreditCardStatus}
      />
      <ExpenseSection
        items={cardSubscriptionExpenses.map((expense) => ({
          amount: expense.monthlyAmount,
          detail: `${getPaymentMethodLabel(expense.paymentMethod)} - fatura dia ${expense.statementDueDay}`,
          id: expense.id,
          source: expense,
          status: expense.status,
          title: expense.title,
        }))}
        title={MONTHLY_BILLS_PAGE_COPY.sections.subscriptions}
        onEdit={onEditSubscription}
        onRemove={onRemoveSubscription}
        onToggleStatus={onToggleSubscriptionStatus}
      />
    </div>
  );
}

type ExpenseSectionItem<TExpense> = {
  amount: number;
  detail: string;
  id: string;
  source: TExpense;
  status: PaymentStatus;
  title: string;
};

function ExpenseSection<TExpense>({
  items,
  title,
  onEdit,
  onRemove,
  onToggleStatus,
}: {
  items: Array<ExpenseSectionItem<TExpense>>;
  title: string;
  onEdit: (expense: TExpense) => void;
  onRemove?: (expenseId: string) => void;
  onToggleStatus: (expenseId: string) => void;
}) {
  return (
    <Card>
      <h2 className="text-base font-semibold text-zinc-950">{title}</h2>
      <div className="mt-4 divide-y divide-zinc-100">
        {items.map((item) => (
          <div key={item.id} className="py-3 first:pt-0 last:pb-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-zinc-950">{item.title}</p>
                <p className="mt-1 text-xs text-zinc-500">
                  {item.detail} - {getStatusLabel(item.status)}
                </p>
              </div>
              <p className="font-semibold text-zinc-950">
                {formatMoney(item.amount)}
              </p>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                className="rounded-md px-2 py-1 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
                onClick={() => onEdit(item.source)}
                type="button"
              >
                Editar
              </button>
              <button
                className="rounded-md px-2 py-1 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-50"
                onClick={() => onToggleStatus(item.id)}
                type="button"
              >
                {item.status === "paid" ? "Reabrir" : "Pagar"}
              </button>
              {onRemove ? (
                <button
                  className="rounded-md px-2 py-1 text-sm font-medium text-red-700 transition-colors hover:bg-red-50"
                  onClick={() => onRemove(item.id)}
                  type="button"
                >
                  Remover
                </button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function getStatusLabel(status: PaymentStatus) {
  const labels: Record<PaymentStatus, string> = {
    overdue: "Atrasado",
    paid: "Pago",
    pending: "Pendente",
  };

  return labels[status];
}
