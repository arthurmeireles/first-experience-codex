import type { MonthlyBill } from "@/features/monthly-bills/types/monthly-bill";

const MONTHLY_BILLS_STORAGE_KEY = "financeiro:monthly-bills";
const EMPTY_MONTHLY_BILLS_SNAPSHOT: MonthlyBill[] = [];

let cachedMonthlyBillsSnapshot: MonthlyBill[] = EMPTY_MONTHLY_BILLS_SNAPSHOT;
let cachedMonthlyBillsStorageValue: string | null = null;

const monthlyBillsStorageListeners = new Set<() => void>();

type StoredMonthlyBill = Omit<MonthlyBill, "createdAt" | "updatedAt"> & {
  createdAt: string;
  updatedAt: string;
};

export function loadStoredMonthlyBills(): MonthlyBill[] {
  if (typeof window === "undefined") {
    return EMPTY_MONTHLY_BILLS_SNAPSHOT;
  }

  const storedValue = window.localStorage.getItem(MONTHLY_BILLS_STORAGE_KEY);

  if (!storedValue) {
    cachedMonthlyBillsStorageValue = null;
    cachedMonthlyBillsSnapshot = EMPTY_MONTHLY_BILLS_SNAPSHOT;

    return cachedMonthlyBillsSnapshot;
  }

  if (storedValue === cachedMonthlyBillsStorageValue) {
    return cachedMonthlyBillsSnapshot;
  }

  try {
    const parsedBills = JSON.parse(storedValue) as StoredMonthlyBill[];
    cachedMonthlyBillsStorageValue = storedValue;
    cachedMonthlyBillsSnapshot = parsedBills.map(parseStoredMonthlyBill);

    return cachedMonthlyBillsSnapshot;
  } catch {
    cachedMonthlyBillsStorageValue = storedValue;
    cachedMonthlyBillsSnapshot = EMPTY_MONTHLY_BILLS_SNAPSHOT;

    return cachedMonthlyBillsSnapshot;
  }
}

export function saveStoredMonthlyBills(bills: MonthlyBill[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    MONTHLY_BILLS_STORAGE_KEY,
    JSON.stringify(bills.map(serializeMonthlyBill)),
  );
  cachedMonthlyBillsStorageValue = window.localStorage.getItem(
    MONTHLY_BILLS_STORAGE_KEY,
  );
  cachedMonthlyBillsSnapshot = bills;
  notifyMonthlyBillsStorageListeners();
}

export function subscribeToStoredMonthlyBills(listener: () => void) {
  monthlyBillsStorageListeners.add(listener);

  return () => {
    monthlyBillsStorageListeners.delete(listener);
  };
}

export function getStoredMonthlyBillsServerSnapshot(): MonthlyBill[] {
  return EMPTY_MONTHLY_BILLS_SNAPSHOT;
}

function parseStoredMonthlyBill(bill: StoredMonthlyBill): MonthlyBill {
  return {
    ...bill,
    createdAt: new Date(bill.createdAt),
    updatedAt: new Date(bill.updatedAt),
  };
}

function serializeMonthlyBill(bill: MonthlyBill): StoredMonthlyBill {
  return {
    ...bill,
    createdAt: bill.createdAt.toISOString(),
    updatedAt: bill.updatedAt.toISOString(),
  };
}

function notifyMonthlyBillsStorageListeners() {
  monthlyBillsStorageListeners.forEach((listener) => listener());
}
