export type ExpenseCategory =
  | "housing"
  | "utilities"
  | "health"
  | "education"
  | "subscriptions"
  | "transport"
  | "shopping"
  | "travel"
  | "maintenance"
  | "other";

export type ExpensePriority = "low" | "medium" | "high";

export type PaymentStatus = "pending" | "paid" | "overdue";

export type ExpensePaymentMethod =
  | {
      type: "cash";
    }
  | {
      type: "pix";
    }
  | {
      cardId?: string;
      cardName: string;
      type: "card";
    };

export type SubscriptionPaymentMethod = ExpensePaymentMethod;

export type RecurringExpense = {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  dueDay: number;
  status: PaymentStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type OneTimeExpense = {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  occurredDate: string;
  paymentMethod: ExpensePaymentMethod;
  status: PaymentStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type CreditCardExpense = {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  cardName: string;
  statementDueDate: string;
  installments: number;
  currentInstallment: number;
  status: PaymentStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type CardSubscriptionExpense = {
  id: string;
  title: string;
  monthlyAmount: number;
  category: "subscriptions";
  paymentMethod: SubscriptionPaymentMethod;
  statementDueDay: number;
  status: PaymentStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type MonthlyInvestmentPlan = {
  amount: number;
  dueDay: number;
  status: PaymentStatus;
  updatedAt: Date;
};

export type MonthlyCycle = {
  expensesReferenceMonth: string;
  incomeStartDate: string;
  incomeEndDate: string;
  updatedAt: Date;
};

export type UpcomingDueItem = {
  id: string;
  title: string;
  amount: number;
  dueLabel: string;
  source:
    | "recurring"
    | "one-time"
    | "credit-card"
    | "card-subscription"
    | "monthly-investment";
  status: PaymentStatus;
};

export type MonthlySummary = {
  incomeTotal: number;
  monthlyInvestmentTotal: number;
  recurringTotal: number;
  creditCardTotal: number;
  oneTimeTotal: number;
  plannedTotal: number;
  plannedBalance: number;
  upcomingDueItems: UpcomingDueItem[];
};

export type MonthlyExpensesState = {
  cardSubscriptionExpenses: CardSubscriptionExpense[];
  cycle: MonthlyCycle;
  monthlyInvestmentPlan: MonthlyInvestmentPlan;
  recurringExpenses: RecurringExpense[];
  oneTimeExpenses: OneTimeExpense[];
  creditCardExpenses: CreditCardExpense[];
};
