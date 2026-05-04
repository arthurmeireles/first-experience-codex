export type IncomeEntryType =
  | "salary"
  | "scholarship"
  | "award"
  | "meal_voucher"
  | "transport_voucher";

export type IncomeEntryStatus = "expected" | "received";

export type IncomeEntry = {
  id: string;
  title: string;
  type: IncomeEntryType;
  amount: number;
  expectedDate: string;
  status: IncomeEntryStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type IncomeSummary = {
  expectedTotal: number;
  receivedTotal: number;
  pendingTotal: number;
  entriesCount: number;
};
