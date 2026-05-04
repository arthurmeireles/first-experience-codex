"use client";

import { useSyncExternalStore } from "react";
import {
  getStoredMonthlyExpensesServerSnapshot,
  loadStoredMonthlyExpenses,
  subscribeToStoredMonthlyExpenses,
} from "@/features/monthly-bills/storage/monthly-expenses-storage";

export function useStoredMonthlyExpenses() {
  return useSyncExternalStore(
    subscribeToStoredMonthlyExpenses,
    loadStoredMonthlyExpenses,
    getStoredMonthlyExpensesServerSnapshot,
  );
}
