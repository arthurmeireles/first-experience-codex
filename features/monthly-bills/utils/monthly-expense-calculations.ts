import type {
  CardSubscriptionExpense,
  CreditCardExpense,
  MonthlySummary,
  OneTimeExpense,
  PaymentStatus,
  RecurringExpense,
  UpcomingDueItem,
} from "@/features/monthly-bills/types/monthly-expense";

export function calculateMonthlySummary(params: {
  cardSubscriptionExpenses: CardSubscriptionExpense[];
  creditCardExpenses: CreditCardExpense[];
  incomeTotal: number;
  oneTimeExpenses: OneTimeExpense[];
  recurringExpenses: RecurringExpense[];
  monthlyInvestmentPlan: {
    amount: number;
    dueDay: number;
    status: PaymentStatus;
  };
}): MonthlySummary {
  const recurringTotal = sumCurrency(
    params.recurringExpenses.map((expense) => expense.amount),
  );
  const creditCardTotal = sumCurrency(
    [
      ...params.creditCardExpenses.map((expense) => expense.amount),
      ...params.oneTimeExpenses
        .filter(isCardOneTimeExpense)
        .map((expense) => expense.amount),
      ...params.cardSubscriptionExpenses.filter(isCardSubscription).map(
        (expense) => expense.monthlyAmount,
      ),
    ],
  );
  const nonCardSubscriptionsTotal = sumCurrency(
    params.cardSubscriptionExpenses
      .filter((expense) => !isCardSubscription(expense))
      .map((expense) => expense.monthlyAmount),
  );
  const oneTimeTotal = sumCurrency(
    params.oneTimeExpenses
      .filter((expense) => !isCardOneTimeExpense(expense))
      .map((expense) => expense.amount),
  );

  return {
    creditCardTotal,
    incomeTotal: params.incomeTotal,
    monthlyInvestmentTotal: params.monthlyInvestmentPlan.amount,
    oneTimeTotal,
    plannedTotal:
      recurringTotal +
      creditCardTotal +
      oneTimeTotal +
      nonCardSubscriptionsTotal,
    plannedBalance:
      params.incomeTotal -
      recurringTotal -
      creditCardTotal -
      oneTimeTotal -
      nonCardSubscriptionsTotal -
      params.monthlyInvestmentPlan.amount,
    recurringTotal,
    upcomingDueItems: buildUpcomingDueItems(params),
  };
}

function buildUpcomingDueItems(params: {
  cardSubscriptionExpenses: CardSubscriptionExpense[];
  creditCardExpenses: CreditCardExpense[];
  oneTimeExpenses: OneTimeExpense[];
  recurringExpenses: RecurringExpense[];
  monthlyInvestmentPlan: {
    amount: number;
    dueDay: number;
    status: PaymentStatus;
  };
}): UpcomingDueItem[] {
  return [
    ...params.recurringExpenses.map((expense) => ({
      amount: expense.amount,
      dueLabel: `Dia ${expense.dueDay}`,
      id: expense.id,
      source: "recurring" as const,
      status: expense.status,
      title: expense.title,
    })),
    ...params.oneTimeExpenses.map((expense) => ({
      amount: expense.amount,
      dueLabel: formatIsoDateLabel(expense.occurredDate),
      id: expense.id,
      source: "one-time" as const,
      status: expense.status,
      title: `${getPaymentMethodLabel(expense.paymentMethod)}: ${expense.title}`,
    })),
    ...params.creditCardExpenses.map((expense) => ({
      amount: expense.amount,
      dueLabel: formatIsoDateLabel(expense.statementDueDate),
      id: expense.id,
      source: "credit-card" as const,
      status: expense.status,
      title: `${expense.cardName}: ${expense.title}`,
    })),
    ...params.cardSubscriptionExpenses.map((expense) => ({
      amount: expense.monthlyAmount,
      dueLabel: `Fatura dia ${expense.statementDueDay}`,
      id: expense.id,
      source: "card-subscription" as const,
      status: expense.status,
      title: `${getPaymentMethodLabel(expense.paymentMethod)}: ${expense.title}`,
    })),
    {
      amount: params.monthlyInvestmentPlan.amount,
      dueLabel: `Dia ${params.monthlyInvestmentPlan.dueDay}`,
      id: "monthly-investment",
      source: "monthly-investment" as const,
      status: params.monthlyInvestmentPlan.status,
      title: "Investimento do mes",
    },
  ].slice(0, 8);
}

function isCardSubscription(expense: CardSubscriptionExpense) {
  return expense.paymentMethod.type === "card";
}

function isCardOneTimeExpense(expense: OneTimeExpense) {
  return expense.paymentMethod.type === "card";
}

function sumCurrency(values: number[]) {
  return values.reduce((total, value) => total + value, 0);
}

export function formatIsoDateLabel(value: string) {
  const [year, month, day] = value.split("-");

  if (!year || !month || !day) {
    return value;
  }

  return `${day}/${month}/${year}`;
}

export function getPaymentMethodLabel(
  paymentMethod: CardSubscriptionExpense["paymentMethod"],
) {
  if (paymentMethod.type === "cash") {
    return "Dinheiro";
  }

  if (paymentMethod.type === "pix") {
    return "Pix";
  }

  return paymentMethod.cardName;
}
