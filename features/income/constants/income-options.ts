import type {
  IncomeEntryStatus,
  IncomeEntryType,
} from "@/features/income/types/income-entry";

export const INCOME_ENTRY_TYPE_OPTIONS: Array<{
  label: string;
  value: IncomeEntryType;
}> = [
  { label: "Salario", value: "salary" },
  { label: "Bolsa", value: "scholarship" },
  { label: "Premiacao", value: "award" },
  { label: "Vale refeicao (VR)", value: "meal_voucher" },
  { label: "Vale transporte (VT)", value: "transport_voucher" },
];

export const INCOME_ENTRY_STATUS_OPTIONS: Array<{
  label: string;
  value: IncomeEntryStatus;
}> = [
  { label: "Previsto", value: "expected" },
  { label: "Recebido", value: "received" },
];
