import { MOCK_MONTHLY_EXPENSES_STATE } from "@/features/monthly-bills/constants/monthly-expenses-mocks";
import type {
  CreditCardExpense,
  CardSubscriptionExpense,
  MonthlyCycle,
  MonthlyInvestmentPlan,
  MonthlyExpensesState,
  OneTimeExpense,
  RecurringExpense,
} from "@/features/monthly-bills/types/monthly-expense";

const MONTHLY_EXPENSES_STORAGE_KEY = "financeiro:monthly-expenses";
const EMPTY_MONTHLY_EXPENSES_SNAPSHOT: MonthlyExpensesState = {
  cardSubscriptionExpenses: [],
  creditCardExpenses: [],
  cycle: {
    expensesReferenceMonth: "2026-04",
    incomeEndDate: "2026-05-05",
    incomeStartDate: "2026-04-25",
    updatedAt: new Date("2026-05-01T12:00:00.000Z"),
  },
  monthlyInvestmentPlan: {
    amount: 0,
    dueDay: 1,
    status: "pending",
    updatedAt: new Date("2026-05-01T12:00:00.000Z"),
  },
  oneTimeExpenses: [],
  recurringExpenses: [],
};

let cachedMonthlyExpensesSnapshot: MonthlyExpensesState =
  EMPTY_MONTHLY_EXPENSES_SNAPSHOT;
let cachedMonthlyExpensesStorageValue: string | null = null;

const monthlyExpensesStorageListeners = new Set<() => void>();

type StoredRecurringExpense = Omit<
  RecurringExpense,
  "createdAt" | "updatedAt"
> & {
  createdAt: string;
  updatedAt: string;
};

type StoredOneTimeExpense = Omit<OneTimeExpense, "createdAt" | "updatedAt"> & {
  estimatedAmount?: number;
  expectedDate?: string;
  createdAt: string;
  updatedAt: string;
};

type StoredCreditCardExpense = Omit<
  CreditCardExpense,
  "createdAt" | "updatedAt"
> & {
  createdAt: string;
  updatedAt: string;
};

type StoredCardSubscriptionExpense = Omit<
  CardSubscriptionExpense,
  "createdAt" | "paymentMethod" | "updatedAt"
> & {
  cardName?: string;
  createdAt: string;
  paymentMethod?: CardSubscriptionExpense["paymentMethod"];
  updatedAt: string;
};

type StoredMonthlyExpensesState = {
  cardSubscriptionExpenses?: StoredCardSubscriptionExpense[];
  cycle?: StoredMonthlyCycle;
  monthlyInvestmentPlan?: StoredMonthlyInvestmentPlan;
  recurringExpenses: StoredRecurringExpense[];
  oneTimeExpenses: StoredOneTimeExpense[];
  creditCardExpenses: StoredCreditCardExpense[];
};

type StoredMonthlyCycle = Omit<MonthlyCycle, "updatedAt"> & {
  updatedAt: string;
};

type StoredMonthlyInvestmentPlan = Omit<MonthlyInvestmentPlan, "updatedAt"> & {
  updatedAt: string;
};

export function loadStoredMonthlyExpenses(): MonthlyExpensesState {
  if (typeof window === "undefined") {
    return EMPTY_MONTHLY_EXPENSES_SNAPSHOT;
  }

  const storedValue = window.localStorage.getItem(MONTHLY_EXPENSES_STORAGE_KEY);

  if (!storedValue) {
    saveStoredMonthlyExpenses(MOCK_MONTHLY_EXPENSES_STATE);

    return cachedMonthlyExpensesSnapshot;
  }

  if (storedValue === cachedMonthlyExpensesStorageValue) {
    return cachedMonthlyExpensesSnapshot;
  }

  try {
    const parsedState = JSON.parse(storedValue) as StoredMonthlyExpensesState;
    cachedMonthlyExpensesStorageValue = storedValue;
    cachedMonthlyExpensesSnapshot = parseStoredMonthlyExpensesState(parsedState);

    return cachedMonthlyExpensesSnapshot;
  } catch {
    cachedMonthlyExpensesStorageValue = storedValue;
    cachedMonthlyExpensesSnapshot = EMPTY_MONTHLY_EXPENSES_SNAPSHOT;

    return cachedMonthlyExpensesSnapshot;
  }
}

export function saveStoredMonthlyExpenses(state: MonthlyExpensesState) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    MONTHLY_EXPENSES_STORAGE_KEY,
    JSON.stringify(serializeMonthlyExpensesState(state)),
  );
  cachedMonthlyExpensesStorageValue = window.localStorage.getItem(
    MONTHLY_EXPENSES_STORAGE_KEY,
  );
  cachedMonthlyExpensesSnapshot = state;
  notifyMonthlyExpensesStorageListeners();
}

export function subscribeToStoredMonthlyExpenses(listener: () => void) {
  monthlyExpensesStorageListeners.add(listener);

  return () => {
    monthlyExpensesStorageListeners.delete(listener);
  };
}

export function getStoredMonthlyExpensesServerSnapshot(): MonthlyExpensesState {
  return EMPTY_MONTHLY_EXPENSES_SNAPSHOT;
}

function parseStoredMonthlyExpensesState(
  state: StoredMonthlyExpensesState,
): MonthlyExpensesState {
  return {
    cardSubscriptionExpenses: (
      state.cardSubscriptionExpenses ?? []
    ).map(parseCardSubscriptionExpense),
    creditCardExpenses: state.creditCardExpenses.map(parseCreditCardExpense),
    cycle: state.cycle
      ? parseMonthlyCycle(state.cycle)
      : EMPTY_MONTHLY_EXPENSES_SNAPSHOT.cycle,
    monthlyInvestmentPlan: state.monthlyInvestmentPlan
      ? parseMonthlyInvestmentPlan(state.monthlyInvestmentPlan)
      : EMPTY_MONTHLY_EXPENSES_SNAPSHOT.monthlyInvestmentPlan,
    oneTimeExpenses: state.oneTimeExpenses.map(parseOneTimeExpense),
    recurringExpenses: state.recurringExpenses.map(parseRecurringExpense),
  };
}

function serializeMonthlyExpensesState(
  state: MonthlyExpensesState,
): StoredMonthlyExpensesState {
  return {
    cardSubscriptionExpenses: state.cardSubscriptionExpenses.map(
      serializeCardSubscriptionExpense,
    ),
    creditCardExpenses: state.creditCardExpenses.map(serializeCreditCardExpense),
    cycle: serializeMonthlyCycle(state.cycle),
    monthlyInvestmentPlan: serializeMonthlyInvestmentPlan(
      state.monthlyInvestmentPlan,
    ),
    oneTimeExpenses: state.oneTimeExpenses.map(serializeOneTimeExpense),
    recurringExpenses: state.recurringExpenses.map(serializeRecurringExpense),
  };
}

function parseRecurringExpense(
  expense: StoredRecurringExpense,
): RecurringExpense {
  return {
    ...expense,
    createdAt: new Date(expense.createdAt),
    updatedAt: new Date(expense.updatedAt),
  };
}

function parseOneTimeExpense(expense: StoredOneTimeExpense): OneTimeExpense {
  return {
    ...expense,
    amount: expense.amount ?? expense.estimatedAmount ?? 0,
    createdAt: new Date(expense.createdAt),
    occurredDate: expense.occurredDate ?? expense.expectedDate ?? "",
    paymentMethod: expense.paymentMethod ?? {
      type: "pix",
    },
    updatedAt: new Date(expense.updatedAt),
  };
}

function parseCreditCardExpense(
  expense: StoredCreditCardExpense,
): CreditCardExpense {
  return {
    ...expense,
    createdAt: new Date(expense.createdAt),
    updatedAt: new Date(expense.updatedAt),
  };
}

function parseCardSubscriptionExpense(
  expense: StoredCardSubscriptionExpense,
): CardSubscriptionExpense {
  return {
    ...expense,
    createdAt: new Date(expense.createdAt),
    paymentMethod:
      expense.paymentMethod ??
      ({
        cardName: expense.cardName ?? "Cartao",
        type: "card",
      } as const),
    updatedAt: new Date(expense.updatedAt),
  };
}

function parseMonthlyCycle(cycle: StoredMonthlyCycle): MonthlyCycle {
  return {
    ...cycle,
    updatedAt: new Date(cycle.updatedAt),
  };
}

function serializeRecurringExpense(
  expense: RecurringExpense,
): StoredRecurringExpense {
  return {
    ...expense,
    createdAt: expense.createdAt.toISOString(),
    updatedAt: expense.updatedAt.toISOString(),
  };
}

function serializeOneTimeExpense(
  expense: OneTimeExpense,
): StoredOneTimeExpense {
  return {
    ...expense,
    createdAt: expense.createdAt.toISOString(),
    updatedAt: expense.updatedAt.toISOString(),
  };
}

function serializeCreditCardExpense(
  expense: CreditCardExpense,
): StoredCreditCardExpense {
  return {
    ...expense,
    createdAt: expense.createdAt.toISOString(),
    updatedAt: expense.updatedAt.toISOString(),
  };
}

function serializeCardSubscriptionExpense(
  expense: CardSubscriptionExpense,
): StoredCardSubscriptionExpense {
  return {
    ...expense,
    createdAt: expense.createdAt.toISOString(),
    updatedAt: expense.updatedAt.toISOString(),
  };
}

function serializeMonthlyCycle(cycle: MonthlyCycle): StoredMonthlyCycle {
  return {
    ...cycle,
    updatedAt: cycle.updatedAt.toISOString(),
  };
}

function parseMonthlyInvestmentPlan(
  plan: StoredMonthlyInvestmentPlan,
): MonthlyInvestmentPlan {
  return {
    ...plan,
    updatedAt: new Date(plan.updatedAt),
  };
}

function serializeMonthlyInvestmentPlan(
  plan: MonthlyInvestmentPlan,
): StoredMonthlyInvestmentPlan {
  return {
    ...plan,
    updatedAt: plan.updatedAt.toISOString(),
  };
}

function notifyMonthlyExpensesStorageListeners() {
  monthlyExpensesStorageListeners.forEach((listener) => listener());
}
