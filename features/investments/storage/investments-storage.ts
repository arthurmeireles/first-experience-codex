import type { Investment } from "@/features/investments/types/investment";

const INVESTMENTS_STORAGE_KEY = "financeiro:investments";
const EMPTY_INVESTMENTS_SNAPSHOT: Investment[] = [];
let cachedInvestmentsSnapshot: Investment[] = EMPTY_INVESTMENTS_SNAPSHOT;
let cachedStorageValue: string | null = null;
const storageListeners = new Set<() => void>();

type StoredInvestment = Omit<Investment, "createdAt" | "updatedAt"> & {
  createdAt: string;
  updatedAt: string;
};

export function loadStoredInvestments(): Investment[] {
  if (typeof window === "undefined") {
    return [];
  }

  const storedValue = window.localStorage.getItem(INVESTMENTS_STORAGE_KEY);

  if (!storedValue) {
    cachedStorageValue = null;
    cachedInvestmentsSnapshot = EMPTY_INVESTMENTS_SNAPSHOT;

    return cachedInvestmentsSnapshot;
  }

  if (storedValue === cachedStorageValue) {
    return cachedInvestmentsSnapshot;
  }

  try {
    const parsedInvestments = JSON.parse(storedValue) as StoredInvestment[];
    cachedStorageValue = storedValue;
    cachedInvestmentsSnapshot = parsedInvestments.map(parseStoredInvestment);

    return cachedInvestmentsSnapshot;
  } catch {
    cachedStorageValue = storedValue;
    cachedInvestmentsSnapshot = EMPTY_INVESTMENTS_SNAPSHOT;

    return cachedInvestmentsSnapshot;
  }
}

export function saveStoredInvestments(investments: Investment[]) {
  if (typeof window === "undefined") {
    return;
  }

  const serializedInvestments = investments.map(serializeInvestment);
  window.localStorage.setItem(
    INVESTMENTS_STORAGE_KEY,
    JSON.stringify(serializedInvestments),
  );
  cachedStorageValue = window.localStorage.getItem(INVESTMENTS_STORAGE_KEY);
  cachedInvestmentsSnapshot = investments;
  notifyInvestmentStorageListeners();
}

export function subscribeToStoredInvestments(listener: () => void) {
  storageListeners.add(listener);

  return () => {
    storageListeners.delete(listener);
  };
}

export function getStoredInvestmentsServerSnapshot(): Investment[] {
  return EMPTY_INVESTMENTS_SNAPSHOT;
}

function parseStoredInvestment(investment: StoredInvestment): Investment {
  return {
    ...investment,
    createdAt: new Date(investment.createdAt),
    updatedAt: new Date(investment.updatedAt),
  };
}

function serializeInvestment(investment: Investment): StoredInvestment {
  return {
    ...investment,
    createdAt: investment.createdAt.toISOString(),
    updatedAt: investment.updatedAt.toISOString(),
  };
}

function notifyInvestmentStorageListeners() {
  storageListeners.forEach((listener) => listener());
}
