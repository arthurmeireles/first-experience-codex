import type {
  IncomeEntry,
  IncomeEntryStatus,
  IncomeEntryType,
} from "@/features/income/types/income-entry";

export type CreateIncomeEntryFormValues = {
  amount: string;
  expectedDate: string;
  status: IncomeEntryStatus;
  title: string;
  type: IncomeEntryType;
};

export type CreateIncomeEntryFormProps = {
  initialValues?: CreateIncomeEntryFormValues;
  isOpen: boolean;
  mode?: "create" | "edit";
  onClose: () => void;
  onCreate: (entry: IncomeEntry) => void;
};
