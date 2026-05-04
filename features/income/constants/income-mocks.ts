import type { IncomeEntry } from "@/features/income/types/income-entry";

export const MOCK_INCOME_ENTRIES: IncomeEntry[] = [
  {
    amount: 6500,
    createdAt: new Date("2026-05-01T12:00:00.000Z"),
    expectedDate: "2026-05-05",
    id: "income-salary",
    status: "received",
    title: "Salario",
    type: "salary",
    updatedAt: new Date("2026-05-01T12:00:00.000Z"),
  },
  {
    amount: 850,
    createdAt: new Date("2026-05-01T12:00:00.000Z"),
    expectedDate: "2026-05-01",
    id: "income-vr",
    status: "received",
    title: "VR",
    type: "meal_voucher",
    updatedAt: new Date("2026-05-01T12:00:00.000Z"),
  },
  {
    amount: 240,
    createdAt: new Date("2026-05-01T12:00:00.000Z"),
    expectedDate: "2026-05-01",
    id: "income-vt",
    status: "expected",
    title: "VT",
    type: "transport_voucher",
    updatedAt: new Date("2026-05-01T12:00:00.000Z"),
  },
];
