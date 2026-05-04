"use client";

import { useMemo, useState } from "react";
import { Button, Card, EmptyState } from "@/components/ui";
import { InvestmentList } from "@/features/investments/components/investment-list";
import { INVESTMENTS_PAGE_COPY } from "@/features/investments/constants/investment-copy";
import { CreateInvestmentForm } from "@/features/investments/forms/create-investment";
import { saveStoredInvestments } from "@/features/investments/storage/investments-storage";
import { useStoredInvestments } from "@/features/investments/storage/use-stored-investments";
import type { Investment } from "@/features/investments/types/investment";
import { formatMoney } from "@/lib/money";

export function InvestmentsDashboard() {
  const investments = useStoredInvestments();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const totalInvested = useMemo(
    () => investments.reduce((total, investment) => total + investment.amount, 0),
    [investments],
  );

  function handleCreateInvestment(investment: Investment) {
    saveStoredInvestments([investment, ...investments]);
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <p className="text-sm font-medium text-zinc-500">
              {INVESTMENTS_PAGE_COPY.summary.totalLabel}
            </p>
            <p className="mt-2 text-2xl font-semibold text-zinc-950">
              {formatMoney(totalInvested)}
            </p>
          </Card>
          <Card>
            <p className="text-sm font-medium text-zinc-500">
              {INVESTMENTS_PAGE_COPY.summary.countLabel}
            </p>
            <p className="mt-2 text-2xl font-semibold text-zinc-950">
              {investments.length}
            </p>
          </Card>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          {INVESTMENTS_PAGE_COPY.addButton}
        </Button>
      </div>

      {investments.length > 0 ? (
        <InvestmentList investments={investments} />
      ) : (
        <EmptyState
          title={INVESTMENTS_PAGE_COPY.emptyState.title}
          description={INVESTMENTS_PAGE_COPY.emptyState.description}
        />
      )}

      <CreateInvestmentForm
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreateInvestment}
      />
    </section>
  );
}
