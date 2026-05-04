import { MOCK_INCOME_ENTRIES } from "@/features/income/constants/income-mocks";
import type { IncomeEntry } from "@/features/income/types/income-entry";

const INCOME_STORAGE_KEY = "financeiro:income-entries";
const EMPTY_INCOME_SNAPSHOT: IncomeEntry[] = [];

let cachedIncomeSnapshot: IncomeEntry[] = EMPTY_INCOME_SNAPSHOT;
let cachedIncomeStorageValue: string | null = null;

const incomeStorageListeners = new Set<() => void>();

type StoredIncomeEntry = Omit<IncomeEntry, "createdAt" | "updatedAt"> & {
  createdAt: string;
  updatedAt: string;
};

export function loadStoredIncomeEntries(): IncomeEntry[] {
  if (typeof window === "undefined") {
    return EMPTY_INCOME_SNAPSHOT;
  }

  const storedValue = window.localStorage.getItem(INCOME_STORAGE_KEY);

  if (!storedValue) {
    saveStoredIncomeEntries(MOCK_INCOME_ENTRIES);

    return cachedIncomeSnapshot;
  }

  if (storedValue === cachedIncomeStorageValue) {
    return cachedIncomeSnapshot;
  }

  try {
    const parsedEntries = JSON.parse(storedValue) as StoredIncomeEntry[];
    cachedIncomeStorageValue = storedValue;
    cachedIncomeSnapshot = parsedEntries.map(parseStoredIncomeEntry);

    return cachedIncomeSnapshot;
  } catch {
    cachedIncomeStorageValue = storedValue;
    cachedIncomeSnapshot = EMPTY_INCOME_SNAPSHOT;

    return cachedIncomeSnapshot;
  }
}

export function saveStoredIncomeEntries(entries: IncomeEntry[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    INCOME_STORAGE_KEY,
    JSON.stringify(entries.map(serializeIncomeEntry)),
  );
  cachedIncomeStorageValue = window.localStorage.getItem(INCOME_STORAGE_KEY);
  cachedIncomeSnapshot = entries;
  notifyIncomeStorageListeners();
}

export function subscribeToStoredIncomeEntries(listener: () => void) {
  incomeStorageListeners.add(listener);

  return () => {
    incomeStorageListeners.delete(listener);
  };
}

export function getStoredIncomeEntriesServerSnapshot(): IncomeEntry[] {
  return EMPTY_INCOME_SNAPSHOT;
}

function parseStoredIncomeEntry(entry: StoredIncomeEntry): IncomeEntry {
  return {
    ...entry,
    createdAt: new Date(entry.createdAt),
    updatedAt: new Date(entry.updatedAt),
  };
}

function serializeIncomeEntry(entry: IncomeEntry): StoredIncomeEntry {
  return {
    ...entry,
    createdAt: entry.createdAt.toISOString(),
    updatedAt: entry.updatedAt.toISOString(),
  };
}

function notifyIncomeStorageListeners() {
  incomeStorageListeners.forEach((listener) => listener());
}
