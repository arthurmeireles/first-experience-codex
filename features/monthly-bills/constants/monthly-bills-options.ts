export const MONTHLY_BILL_DUE_DAY_OPTIONS = Array.from(
  { length: 31 },
  (_, index) => {
    const day = index + 1;

    return {
      label: String(day),
      value: String(day),
    };
  },
);
