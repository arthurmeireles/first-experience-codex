"use client";

import { useMemo, useState } from "react";
import { Button, EmptyState } from "@/components/ui";
import { CardsList } from "@/features/cards/components/cards-list";
import { CardsSummary } from "@/features/cards/components/cards-summary";
import { CARDS_PAGE_COPY } from "@/features/cards/constants/card-copy";
import { CreateCardForm } from "@/features/cards/forms/create-card";
import { CreateCardPurchaseForm } from "@/features/cards/forms/create-card-purchase";
import {
  saveStoredCardPurchases,
  saveStoredCards,
} from "@/features/cards/storage/cards-storage";
import {
  useStoredCardPurchases,
  useStoredCards,
} from "@/features/cards/storage/use-stored-cards";
import type { CardPurchase, CreditCard } from "@/features/cards/types/card";
import {
  calculateCardsSummary,
  enrichCardsWithUsage,
} from "@/features/cards/utils/card-calculations";

export function CardsDashboard() {
  const cards = useStoredCards();
  const purchases = useStoredCardPurchases();
  const [isCreateCardOpen, setIsCreateCardOpen] = useState(false);
  const [isCreatePurchaseOpen, setIsCreatePurchaseOpen] = useState(false);

  const cardsWithUsage = useMemo(
    () => enrichCardsWithUsage(cards, purchases),
    [cards, purchases],
  );

  const summary = useMemo(
    () => calculateCardsSummary(cards, purchases),
    [cards, purchases],
  );

  function handleCreateCard(card: CreditCard) {
    saveStoredCards([card, ...cards]);
  }

  function handleCreatePurchase(purchase: CardPurchase) {
    saveStoredCardPurchases([purchase, ...purchases]);
  }

  function handleRemovePurchase(purchaseId: string) {
    saveStoredCardPurchases(
      purchases.filter((purchase) => purchase.id !== purchaseId),
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button onClick={() => setIsCreateCardOpen(true)}>
          {CARDS_PAGE_COPY.addCardButton}
        </Button>
        <Button
          disabled={cards.length === 0}
          onClick={() => setIsCreatePurchaseOpen(true)}
        >
          {CARDS_PAGE_COPY.addPurchaseButton}
        </Button>
      </div>

      <CardsSummary
        availableLimit={summary.availableLimit}
        cardsCount={summary.cardsCount}
        totalLimit={summary.totalLimit}
        usedLimit={summary.usedLimit}
      />

      {cardsWithUsage.length > 0 ? (
        <CardsList
          cards={cardsWithUsage}
          purchases={purchases}
          onRemovePurchase={handleRemovePurchase}
        />
      ) : (
        <EmptyState
          title={CARDS_PAGE_COPY.emptyCards.title}
          description={CARDS_PAGE_COPY.emptyCards.description}
        />
      )}

      <CreateCardForm
        isOpen={isCreateCardOpen}
        onClose={() => setIsCreateCardOpen(false)}
        onCreate={handleCreateCard}
      />
      <CreateCardPurchaseForm
        cards={cards}
        isOpen={isCreatePurchaseOpen}
        onClose={() => setIsCreatePurchaseOpen(false)}
        onCreate={handleCreatePurchase}
      />
    </section>
  );
}
