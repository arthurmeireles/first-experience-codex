"use client";

import { useSyncExternalStore } from "react";
import {
  getStoredIncomeEntriesServerSnapshot,
  loadStoredIncomeEntries,
  subscribeToStoredIncomeEntries,
} from "@/features/income/storage/income-storage";

export function useStoredIncomeEntries() {
  return useSyncExternalStore(
    subscribeToStoredIncomeEntries,
    loadStoredIncomeEntries,
    getStoredIncomeEntriesServerSnapshot,
  );
}
