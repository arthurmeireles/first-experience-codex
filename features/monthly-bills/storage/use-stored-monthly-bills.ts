"use client";

import { useSyncExternalStore } from "react";
import {
  getStoredMonthlyBillsServerSnapshot,
  loadStoredMonthlyBills,
  subscribeToStoredMonthlyBills,
} from "@/features/monthly-bills/storage/monthly-bills-storage";

export function useStoredMonthlyBills() {
  return useSyncExternalStore(
    subscribeToStoredMonthlyBills,
    loadStoredMonthlyBills,
    getStoredMonthlyBillsServerSnapshot,
  );
}
