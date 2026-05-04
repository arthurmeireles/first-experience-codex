"use client";

import { useSyncExternalStore } from "react";
import {
  getStoredInvestmentsServerSnapshot,
  loadStoredInvestments,
  subscribeToStoredInvestments,
} from "@/features/investments/storage/investments-storage";

export function useStoredInvestments() {
  return useSyncExternalStore(
    subscribeToStoredInvestments,
    loadStoredInvestments,
    getStoredInvestmentsServerSnapshot,
  );
}
