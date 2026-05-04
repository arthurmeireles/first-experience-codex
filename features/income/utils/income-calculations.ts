import type {
  IncomeEntry,
  IncomeSummary,
} from "@/features/income/types/income-entry";

export function calculateIncomeSummary(entries: IncomeEntry[]): IncomeSummary {
  return entries.reduce(
    (summary, entry) => {
      const nextExpectedTotal = summary.expectedTotal + entry.amount;
      const nextReceivedTotal =
        entry.status === "received"
          ? summary.receivedTotal + entry.amount
          : summary.receivedTotal;

      return {
        entriesCount: summary.entriesCount + 1,
        expectedTotal: nextExpectedTotal,
        pendingTotal: nextExpectedTotal - nextReceivedTotal,
        receivedTotal: nextReceivedTotal,
      };
    },
    {
      entriesCount: 0,
      expectedTotal: 0,
      pendingTotal: 0,
      receivedTotal: 0,
    },
  );
}

export function sortIncomeEntriesByDate(entries: IncomeEntry[]) {
  return [...entries].sort((firstEntry, secondEntry) =>
    firstEntry.expectedDate.localeCompare(secondEntry.expectedDate),
  );
}
