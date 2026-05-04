"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui";
import { useStoredCards } from "@/features/cards/storage/use-stored-cards";
import { useStoredIncomeEntries } from "@/features/income/storage/use-stored-income";
import { calculateIncomeSummary } from "@/features/income/utils/income-calculations";
import { MONTHLY_BILLS_PAGE_COPY } from "@/features/monthly-bills/constants/monthly-bills-copy";
import { MonthlyCyclePanel } from "@/features/monthly-bills/components/monthly-cycle-panel";
import { MonthlyExpenseSections } from "@/features/monthly-bills/components/monthly-expense-sections";
import { MonthlyExpensesSummary } from "@/features/monthly-bills/components/monthly-expenses-summary";
import { UpcomingDueList } from "@/features/monthly-bills/components/upcoming-due-list";
import { CreateCardSubscriptionForm } from "@/features/monthly-bills/forms/create-card-subscription";
import type {
  CreateCardSubscriptionFormValues,
  SubscriptionPaymentMethodOption,
} from "@/features/monthly-bills/forms/create-card-subscription/types";
import { CreateCreditCardExpenseForm } from "@/features/monthly-bills/forms/create-credit-card-expense";
import type { CreateCreditCardExpenseFormValues } from "@/features/monthly-bills/forms/create-credit-card-expense/types";
import { CreateOneTimeExpenseForm } from "@/features/monthly-bills/forms/create-one-time-expense";
import type {
  CreateOneTimeExpenseFormValues,
} from "@/features/monthly-bills/forms/create-one-time-expense/types";
import { CreateRecurringExpenseForm } from "@/features/monthly-bills/forms/create-recurring-expense";
import type { CreateRecurringExpenseFormValues } from "@/features/monthly-bills/forms/create-recurring-expense/types";
import { UpdateMonthlyInvestmentForm } from "@/features/monthly-bills/forms/update-monthly-investment";
import type { UpdateMonthlyInvestmentFormValues } from "@/features/monthly-bills/forms/update-monthly-investment/types";
import { saveStoredMonthlyExpenses } from "@/features/monthly-bills/storage/monthly-expenses-storage";
import { useStoredMonthlyExpenses } from "@/features/monthly-bills/storage/use-stored-monthly-expenses";
import type {
  CreditCardExpense,
  CardSubscriptionExpense,
  MonthlyCycle,
  MonthlyExpensesState,
  MonthlyInvestmentPlan,
  OneTimeExpense,
  PaymentStatus,
  RecurringExpense,
} from "@/features/monthly-bills/types/monthly-expense";
import { calculateMonthlySummary } from "@/features/monthly-bills/utils/monthly-expense-calculations";

type MonthlyExpenseFormKind =
  | "recurring"
  | "one-time"
  | "credit-card"
  | "card-subscription"
  | "monthly-investment";

type EditingExpense =
  | {
      expense: RecurringExpense;
      kind: "recurring";
    }
  | {
      expense: OneTimeExpense;
      kind: "one-time";
    }
  | {
      expense: CreditCardExpense;
      kind: "credit-card";
    }
  | {
      expense: CardSubscriptionExpense;
      kind: "card-subscription";
    };

export function MonthlyBillsDashboard() {
  const monthlyExpenses = useStoredMonthlyExpenses();
  const cards = useStoredCards();
  const incomeEntries = useStoredIncomeEntries();
  const [openForm, setOpenForm] = useState<MonthlyExpenseFormKind | null>(null);
  const [editingExpense, setEditingExpense] = useState<EditingExpense | null>(
    null,
  );

  const incomeSummary = useMemo(
    () => calculateIncomeSummary(incomeEntries),
    [incomeEntries],
  );
  const summary = useMemo(
    () =>
      calculateMonthlySummary({
        ...monthlyExpenses,
        incomeTotal: incomeSummary.expectedTotal,
      }),
    [incomeSummary.expectedTotal, monthlyExpenses],
  );
  const subscriptionPaymentMethodOptions = useMemo(
    () =>
      buildSubscriptionPaymentMethodOptions(
        cards.map((card) => ({
          label: card.name,
          value: encodeCardPaymentMethod(card.id, card.name),
        })),
        editingExpense?.kind === "card-subscription"
          ? cardSubscriptionToFormValues(editingExpense.expense).paymentMethod
          : undefined,
      ),
    [cards, editingExpense],
  );
  const oneTimePaymentMethodOptions = subscriptionPaymentMethodOptions;

  function updateMonthlyExpenses(nextState: MonthlyExpensesState) {
    saveStoredMonthlyExpenses(nextState);
  }

  function handleCreateRecurring(expense: RecurringExpense) {
    if (editingExpense?.kind === "recurring") {
      updateMonthlyExpenses({
        ...monthlyExpenses,
        recurringExpenses: replaceExpense(monthlyExpenses.recurringExpenses, {
          ...expense,
          createdAt: editingExpense.expense.createdAt,
          id: editingExpense.expense.id,
        }),
      });
      return;
    }

    updateMonthlyExpenses({
      ...monthlyExpenses,
      recurringExpenses: [expense, ...monthlyExpenses.recurringExpenses],
    });
  }

  function handleCreateOneTime(expense: OneTimeExpense) {
    if (editingExpense?.kind === "one-time") {
      updateMonthlyExpenses({
        ...monthlyExpenses,
        oneTimeExpenses: replaceExpense(monthlyExpenses.oneTimeExpenses, {
          ...expense,
          createdAt: editingExpense.expense.createdAt,
          id: editingExpense.expense.id,
        }),
      });
      return;
    }

    updateMonthlyExpenses({
      ...monthlyExpenses,
      oneTimeExpenses: [expense, ...monthlyExpenses.oneTimeExpenses],
    });
  }

  function handleCreateCreditCard(expense: CreditCardExpense) {
    if (editingExpense?.kind === "credit-card") {
      updateMonthlyExpenses({
        ...monthlyExpenses,
        creditCardExpenses: replaceExpense(monthlyExpenses.creditCardExpenses, {
          ...expense,
          createdAt: editingExpense.expense.createdAt,
          id: editingExpense.expense.id,
        }),
      });
      return;
    }

    updateMonthlyExpenses({
      ...monthlyExpenses,
      creditCardExpenses: [expense, ...monthlyExpenses.creditCardExpenses],
    });
  }

  function handleCreateSubscription(expense: CardSubscriptionExpense) {
    if (editingExpense?.kind === "card-subscription") {
      updateMonthlyExpenses({
        ...monthlyExpenses,
        cardSubscriptionExpenses: replaceExpense(
          monthlyExpenses.cardSubscriptionExpenses,
          {
            ...expense,
            createdAt: editingExpense.expense.createdAt,
            id: editingExpense.expense.id,
          },
        ),
      });
      return;
    }

    updateMonthlyExpenses({
      ...monthlyExpenses,
      cardSubscriptionExpenses: [
        expense,
        ...monthlyExpenses.cardSubscriptionExpenses,
      ],
    });
  }

  function handleSaveMonthlyInvestment(plan: MonthlyInvestmentPlan) {
    updateMonthlyExpenses({
      ...monthlyExpenses,
      monthlyInvestmentPlan: plan,
    });
  }

  function handleAdvanceMonthlyCycle() {
    updateMonthlyExpenses({
      ...monthlyExpenses,
      cycle: advanceMonthlyCycle(monthlyExpenses.cycle),
    });
  }

  function handleOpenCreateForm(kind: MonthlyExpenseFormKind) {
    setEditingExpense(null);
    setOpenForm(kind);
  }

  function handleOpenEditForm(expense: EditingExpense) {
    setEditingExpense(expense);
    setOpenForm(expense.kind);
  }

  function handleCloseForm() {
    setEditingExpense(null);
    setOpenForm(null);
  }

  return (
    <section className="space-y-6">
      <MonthlyCyclePanel
        cycle={monthlyExpenses.cycle}
        onAdvance={handleAdvanceMonthlyCycle}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button onClick={() => handleOpenCreateForm("recurring")}>
          {MONTHLY_BILLS_PAGE_COPY.actions.addRecurring}
        </Button>
        <Button onClick={() => handleOpenCreateForm("one-time")}>
          {MONTHLY_BILLS_PAGE_COPY.actions.addOneTime}
        </Button>
        <Button onClick={() => handleOpenCreateForm("credit-card")}>
          {MONTHLY_BILLS_PAGE_COPY.actions.addCard}
        </Button>
        <Button onClick={() => handleOpenCreateForm("card-subscription")}>
          {MONTHLY_BILLS_PAGE_COPY.actions.addSubscription}
        </Button>
      </div>

      <MonthlyExpensesSummary summary={summary} />
      <UpcomingDueList items={summary.upcomingDueItems} />
      <MonthlyExpenseSections
        cardSubscriptionExpenses={monthlyExpenses.cardSubscriptionExpenses}
        creditCardExpenses={monthlyExpenses.creditCardExpenses}
        monthlyInvestmentPlan={monthlyExpenses.monthlyInvestmentPlan}
        oneTimeExpenses={monthlyExpenses.oneTimeExpenses}
        recurringExpenses={monthlyExpenses.recurringExpenses}
        onEditCreditCard={(expense) =>
          handleOpenEditForm({ expense, kind: "credit-card" })
        }
        onEditMonthlyInvestment={() => handleOpenCreateForm("monthly-investment")}
        onEditSubscription={(expense) =>
          handleOpenEditForm({ expense, kind: "card-subscription" })
        }
        onEditOneTime={(expense) =>
          handleOpenEditForm({ expense, kind: "one-time" })
        }
        onEditRecurring={(expense) =>
          handleOpenEditForm({ expense, kind: "recurring" })
        }
        onRemoveCreditCard={(expenseId) =>
          updateMonthlyExpenses({
            ...monthlyExpenses,
            creditCardExpenses: monthlyExpenses.creditCardExpenses.filter(
              (expense) => expense.id !== expenseId,
            ),
          })
        }
        onRemoveSubscription={(expenseId) =>
          updateMonthlyExpenses({
            ...monthlyExpenses,
            cardSubscriptionExpenses:
              monthlyExpenses.cardSubscriptionExpenses.filter(
                (expense) => expense.id !== expenseId,
              ),
          })
        }
        onRemoveOneTime={(expenseId) =>
          updateMonthlyExpenses({
            ...monthlyExpenses,
            oneTimeExpenses: monthlyExpenses.oneTimeExpenses.filter(
              (expense) => expense.id !== expenseId,
            ),
          })
        }
        onRemoveRecurring={(expenseId) =>
          updateMonthlyExpenses({
            ...monthlyExpenses,
            recurringExpenses: monthlyExpenses.recurringExpenses.filter(
              (expense) => expense.id !== expenseId,
            ),
          })
        }
        onToggleCreditCardStatus={(expenseId) =>
          updateMonthlyExpenses({
            ...monthlyExpenses,
            creditCardExpenses: toggleExpenseStatus(
              monthlyExpenses.creditCardExpenses,
              expenseId,
            ),
          })
        }
        onToggleMonthlyInvestmentStatus={() =>
          updateMonthlyExpenses({
            ...monthlyExpenses,
            monthlyInvestmentPlan: {
              ...monthlyExpenses.monthlyInvestmentPlan,
              status:
                monthlyExpenses.monthlyInvestmentPlan.status === "paid"
                  ? "pending"
                  : "paid",
              updatedAt: new Date(),
            },
          })
        }
        onToggleSubscriptionStatus={(expenseId) =>
          updateMonthlyExpenses({
            ...monthlyExpenses,
            cardSubscriptionExpenses: toggleExpenseStatus(
              monthlyExpenses.cardSubscriptionExpenses,
              expenseId,
            ),
          })
        }
        onToggleOneTimeStatus={(expenseId) =>
          updateMonthlyExpenses({
            ...monthlyExpenses,
            oneTimeExpenses: toggleExpenseStatus(
              monthlyExpenses.oneTimeExpenses,
              expenseId,
            ),
          })
        }
        onToggleRecurringStatus={(expenseId) =>
          updateMonthlyExpenses({
            ...monthlyExpenses,
            recurringExpenses: toggleExpenseStatus(
              monthlyExpenses.recurringExpenses,
              expenseId,
            ),
          })
        }
      />

      <CreateRecurringExpenseForm
        initialValues={
          editingExpense?.kind === "recurring"
            ? recurringExpenseToFormValues(editingExpense.expense)
            : undefined
        }
        isOpen={openForm === "recurring"}
        mode={editingExpense?.kind === "recurring" ? "edit" : "create"}
        onClose={handleCloseForm}
        onCreate={handleCreateRecurring}
      />
      <CreateOneTimeExpenseForm
        initialValues={
          editingExpense?.kind === "one-time"
            ? oneTimeExpenseToFormValues(editingExpense.expense)
            : undefined
        }
        isOpen={openForm === "one-time"}
        mode={editingExpense?.kind === "one-time" ? "edit" : "create"}
        paymentMethodOptions={oneTimePaymentMethodOptions}
        onClose={handleCloseForm}
        onCreate={handleCreateOneTime}
      />
      <CreateCreditCardExpenseForm
        initialValues={
          editingExpense?.kind === "credit-card"
            ? creditCardExpenseToFormValues(editingExpense.expense)
            : undefined
        }
        isOpen={openForm === "credit-card"}
        mode={editingExpense?.kind === "credit-card" ? "edit" : "create"}
        onClose={handleCloseForm}
        onCreate={handleCreateCreditCard}
      />
      <CreateCardSubscriptionForm
        initialValues={
          editingExpense?.kind === "card-subscription"
            ? cardSubscriptionToFormValues(editingExpense.expense)
            : undefined
        }
        isOpen={openForm === "card-subscription"}
        mode={editingExpense?.kind === "card-subscription" ? "edit" : "create"}
        paymentMethodOptions={subscriptionPaymentMethodOptions}
        onClose={handleCloseForm}
        onCreate={handleCreateSubscription}
      />
      <UpdateMonthlyInvestmentForm
        initialValues={monthlyInvestmentToFormValues(
          monthlyExpenses.monthlyInvestmentPlan,
        )}
        isOpen={openForm === "monthly-investment"}
        onClose={handleCloseForm}
        onSave={handleSaveMonthlyInvestment}
      />
    </section>
  );
}

function replaceExpense<TExpense extends { id: string }>(
  expenses: TExpense[],
  nextExpense: TExpense,
) {
  return expenses.map((expense) =>
    expense.id === nextExpense.id ? nextExpense : expense,
  );
}

function recurringExpenseToFormValues(
  expense: RecurringExpense,
): CreateRecurringExpenseFormValues {
  return {
    amount: String(expense.amount),
    category: expense.category,
    dueDay: String(expense.dueDay),
    status: expense.status,
    title: expense.title,
  };
}

function oneTimeExpenseToFormValues(
  expense: OneTimeExpense,
): CreateOneTimeExpenseFormValues {
  return {
    amount: String(expense.amount),
    category: expense.category,
    occurredDate: expense.occurredDate,
    paymentMethod: paymentMethodToFormValue(expense.paymentMethod),
    status: expense.status,
    title: expense.title,
  };
}

function creditCardExpenseToFormValues(
  expense: CreditCardExpense,
): CreateCreditCardExpenseFormValues {
  return {
    amount: String(expense.amount),
    cardName: expense.cardName,
    category: expense.category,
    currentInstallment: String(expense.currentInstallment),
    installments: String(expense.installments),
    statementDueDate: expense.statementDueDate,
    status: expense.status,
    title: expense.title,
  };
}

function cardSubscriptionToFormValues(
  expense: CardSubscriptionExpense,
): CreateCardSubscriptionFormValues {
  return {
    monthlyAmount: String(expense.monthlyAmount),
    paymentMethod: paymentMethodToFormValue(expense.paymentMethod),
    statementDueDay: String(expense.statementDueDay),
    status: expense.status,
    title: expense.title,
  };
}

function monthlyInvestmentToFormValues(
  plan: MonthlyInvestmentPlan,
): UpdateMonthlyInvestmentFormValues {
  return {
    amount: String(plan.amount),
    dueDay: String(plan.dueDay),
    status: plan.status,
  };
}

function advanceMonthlyCycle(cycle: MonthlyCycle): MonthlyCycle {
  return {
    expensesReferenceMonth: addMonthsToYearMonth(
      cycle.expensesReferenceMonth,
      1,
    ),
    incomeEndDate: addMonthsToIsoDate(cycle.incomeEndDate, 1),
    incomeStartDate: addMonthsToIsoDate(cycle.incomeStartDate, 1),
    updatedAt: new Date(),
  };
}

function addMonthsToYearMonth(value: string, monthsToAdd: number) {
  const [year, month] = value.split("-").map(Number);

  if (!year || !month) {
    return value;
  }

  const date = new Date(Date.UTC(year, month - 1 + monthsToAdd, 1));

  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(
    2,
    "0",
  )}`;
}

function addMonthsToIsoDate(value: string, monthsToAdd: number) {
  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) {
    return value;
  }

  const date = new Date(Date.UTC(year, month - 1 + monthsToAdd, day));

  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
    String(date.getUTCDate()).padStart(2, "0"),
  ].join("-");
}

function buildSubscriptionPaymentMethodOptions(
  cardOptions: SubscriptionPaymentMethodOption[],
  currentValue?: string,
): SubscriptionPaymentMethodOption[] {
  const baseOptions = [
    {
      label: "Pix",
      value: "pix",
    },
    {
      label: "Dinheiro",
      value: "cash",
    },
    ...cardOptions,
  ];

  if (
    currentValue &&
    !baseOptions.some((option) => option.value === currentValue)
  ) {
    return [
      ...baseOptions,
      {
        label: currentValue.replace("card::", ""),
        value: currentValue,
      },
    ];
  }

  return baseOptions;
}

function paymentMethodToFormValue(
  paymentMethod: CardSubscriptionExpense["paymentMethod"],
) {
  if (paymentMethod.type === "cash" || paymentMethod.type === "pix") {
    return paymentMethod.type;
  }

  return encodeCardPaymentMethod(paymentMethod.cardId ?? "", paymentMethod.cardName);
}

function encodeCardPaymentMethod(cardId: string, cardName: string) {
  return `card:${cardId}:${cardName}`;
}

function toggleExpenseStatus<T extends { id: string; status: PaymentStatus }>(
  expenses: T[],
  expenseId: string,
) {
  return expenses.map((expense) => {
    if (expense.id !== expenseId) {
      return expense;
    }

    return {
      ...expense,
      status: expense.status === "paid" ? "pending" : "paid",
      updatedAt: new Date(),
    };
  });
}
