"use client";

import { useSyncExternalStore } from "react";
import {
  getStoredCardPurchasesServerSnapshot,
  getStoredCardsServerSnapshot,
  loadStoredCardPurchases,
  loadStoredCards,
  subscribeToStoredCards,
} from "@/features/cards/storage/cards-storage";

export function useStoredCards() {
  return useSyncExternalStore(
    subscribeToStoredCards,
    loadStoredCards,
    getStoredCardsServerSnapshot,
  );
}

export function useStoredCardPurchases() {
  return useSyncExternalStore(
    subscribeToStoredCards,
    loadStoredCardPurchases,
    getStoredCardPurchasesServerSnapshot,
  );
}
