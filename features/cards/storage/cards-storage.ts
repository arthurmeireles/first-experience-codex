import type { CardPurchase, CreditCard } from "@/features/cards/types/card";

const CARDS_STORAGE_KEY = "financeiro:cards";
const CARD_PURCHASES_STORAGE_KEY = "financeiro:card-purchases";
const EMPTY_CARDS_SNAPSHOT: CreditCard[] = [];
const EMPTY_PURCHASES_SNAPSHOT: CardPurchase[] = [];

let cachedCardsSnapshot: CreditCard[] = EMPTY_CARDS_SNAPSHOT;
let cachedCardsStorageValue: string | null = null;
let cachedPurchasesSnapshot: CardPurchase[] = EMPTY_PURCHASES_SNAPSHOT;
let cachedPurchasesStorageValue: string | null = null;

const cardsStorageListeners = new Set<() => void>();

type StoredCreditCard = Omit<CreditCard, "createdAt" | "updatedAt"> & {
  createdAt: string;
  updatedAt: string;
};

type StoredCardPurchase = Omit<CardPurchase, "createdAt" | "updatedAt"> & {
  createdAt: string;
  updatedAt: string;
};

export function loadStoredCards(): CreditCard[] {
  if (typeof window === "undefined") {
    return EMPTY_CARDS_SNAPSHOT;
  }

  const storedValue = window.localStorage.getItem(CARDS_STORAGE_KEY);

  if (!storedValue) {
    cachedCardsStorageValue = null;
    cachedCardsSnapshot = EMPTY_CARDS_SNAPSHOT;

    return cachedCardsSnapshot;
  }

  if (storedValue === cachedCardsStorageValue) {
    return cachedCardsSnapshot;
  }

  try {
    const parsedCards = JSON.parse(storedValue) as StoredCreditCard[];
    cachedCardsStorageValue = storedValue;
    cachedCardsSnapshot = parsedCards.map(parseStoredCard);

    return cachedCardsSnapshot;
  } catch {
    cachedCardsStorageValue = storedValue;
    cachedCardsSnapshot = EMPTY_CARDS_SNAPSHOT;

    return cachedCardsSnapshot;
  }
}

export function loadStoredCardPurchases(): CardPurchase[] {
  if (typeof window === "undefined") {
    return EMPTY_PURCHASES_SNAPSHOT;
  }

  const storedValue = window.localStorage.getItem(CARD_PURCHASES_STORAGE_KEY);

  if (!storedValue) {
    cachedPurchasesStorageValue = null;
    cachedPurchasesSnapshot = EMPTY_PURCHASES_SNAPSHOT;

    return cachedPurchasesSnapshot;
  }

  if (storedValue === cachedPurchasesStorageValue) {
    return cachedPurchasesSnapshot;
  }

  try {
    const parsedPurchases = JSON.parse(storedValue) as StoredCardPurchase[];
    cachedPurchasesStorageValue = storedValue;
    cachedPurchasesSnapshot = parsedPurchases.map(parseStoredPurchase);

    return cachedPurchasesSnapshot;
  } catch {
    cachedPurchasesStorageValue = storedValue;
    cachedPurchasesSnapshot = EMPTY_PURCHASES_SNAPSHOT;

    return cachedPurchasesSnapshot;
  }
}

export function saveStoredCards(cards: CreditCard[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(CARDS_STORAGE_KEY, JSON.stringify(cards.map(serializeCard)));
  cachedCardsStorageValue = window.localStorage.getItem(CARDS_STORAGE_KEY);
  cachedCardsSnapshot = cards;
  notifyCardsStorageListeners();
}

export function saveStoredCardPurchases(purchases: CardPurchase[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    CARD_PURCHASES_STORAGE_KEY,
    JSON.stringify(purchases.map(serializePurchase)),
  );
  cachedPurchasesStorageValue = window.localStorage.getItem(
    CARD_PURCHASES_STORAGE_KEY,
  );
  cachedPurchasesSnapshot = purchases;
  notifyCardsStorageListeners();
}

export function subscribeToStoredCards(listener: () => void) {
  cardsStorageListeners.add(listener);

  return () => {
    cardsStorageListeners.delete(listener);
  };
}

export function getStoredCardsServerSnapshot(): CreditCard[] {
  return EMPTY_CARDS_SNAPSHOT;
}

export function getStoredCardPurchasesServerSnapshot(): CardPurchase[] {
  return EMPTY_PURCHASES_SNAPSHOT;
}

function parseStoredCard(card: StoredCreditCard): CreditCard {
  return {
    ...card,
    createdAt: new Date(card.createdAt),
    updatedAt: new Date(card.updatedAt),
  };
}

function parseStoredPurchase(purchase: StoredCardPurchase): CardPurchase {
  return {
    ...purchase,
    createdAt: new Date(purchase.createdAt),
    updatedAt: new Date(purchase.updatedAt),
  };
}

function serializeCard(card: CreditCard): StoredCreditCard {
  return {
    ...card,
    createdAt: card.createdAt.toISOString(),
    updatedAt: card.updatedAt.toISOString(),
  };
}

function serializePurchase(purchase: CardPurchase): StoredCardPurchase {
  return {
    ...purchase,
    createdAt: purchase.createdAt.toISOString(),
    updatedAt: purchase.updatedAt.toISOString(),
  };
}

function notifyCardsStorageListeners() {
  cardsStorageListeners.forEach((listener) => listener());
}
