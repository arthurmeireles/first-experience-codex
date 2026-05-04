"use client";

import { useMemo, useState } from "react";
import { Button, EmptyState } from "@/components/ui";
import { IncomeList } from "@/features/income/components/income-list";
import { IncomeSummary } from "@/features/income/components/income-summary";
import { INCOME_PAGE_COPY } from "@/features/income/constants/income-copy";
import { CreateIncomeEntryForm } from "@/features/income/forms/create-income-entry";
import type { CreateIncomeEntryFormValues } from "@/features/income/forms/create-income-entry/types";
import { saveStoredIncomeEntries } from "@/features/income/storage/income-storage";
import { useStoredIncomeEntries } from "@/features/income/storage/use-stored-income";
import type { IncomeEntry } from "@/features/income/types/income-entry";
import {
  calculateIncomeSummary,
  sortIncomeEntriesByDate,
} from "@/features/income/utils/income-calculations";

export function IncomeDashboard() {
  const entries = useStoredIncomeEntries();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<IncomeEntry | null>(null);

  const sortedEntries = useMemo(() => sortIncomeEntriesByDate(entries), [entries]);
  const summary = useMemo(() => calculateIncomeSummary(entries), [entries]);

  function handleOpenCreateForm() {
    setEditingEntry(null);
    setIsFormOpen(true);
  }

  function handleCloseForm() {
    setEditingEntry(null);
    setIsFormOpen(false);
  }

  function handleSaveEntry(entry: IncomeEntry) {
    if (editingEntry) {
      saveStoredIncomeEntries(
        entries.map((currentEntry) =>
          currentEntry.id === editingEntry.id
            ? {
                ...entry,
                createdAt: editingEntry.createdAt,
                id: editingEntry.id,
              }
            : currentEntry,
        ),
      );
      return;
    }

    saveStoredIncomeEntries([entry, ...entries]);
  }

  function handleRemoveEntry(entryId: string) {
    saveStoredIncomeEntries(entries.filter((entry) => entry.id !== entryId));
  }

  function handleToggleStatus(entryId: string) {
    saveStoredIncomeEntries(
      entries.map((entry) => {
        if (entry.id !== entryId) {
          return entry;
        }

        return {
          ...entry,
          status: entry.status === "received" ? "expected" : "received",
          updatedAt: new Date(),
        };
      }),
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={handleOpenCreateForm}>
          {INCOME_PAGE_COPY.actions.addEntry}
        </Button>
      </div>

      <IncomeSummary summary={summary} />

      {sortedEntries.length > 0 ? (
        <IncomeList
          entries={sortedEntries}
          onEdit={(entry) => {
            setEditingEntry(entry);
            setIsFormOpen(true);
          }}
          onRemove={handleRemoveEntry}
          onToggleStatus={handleToggleStatus}
        />
      ) : (
        <EmptyState
          title={INCOME_PAGE_COPY.emptyState.title}
          description={INCOME_PAGE_COPY.emptyState.description}
        />
      )}

      <CreateIncomeEntryForm
        initialValues={
          editingEntry ? incomeEntryToFormValues(editingEntry) : undefined
        }
        isOpen={isFormOpen}
        mode={editingEntry ? "edit" : "create"}
        onClose={handleCloseForm}
        onCreate={handleSaveEntry}
      />
    </section>
  );
}

function incomeEntryToFormValues(entry: IncomeEntry): CreateIncomeEntryFormValues {
  return {
    amount: String(entry.amount),
    expectedDate: entry.expectedDate,
    status: entry.status,
    title: entry.title,
    type: entry.type,
  };
}
