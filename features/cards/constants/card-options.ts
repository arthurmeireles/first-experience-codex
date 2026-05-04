export const CARD_DUE_DAY_OPTIONS = Array.from({ length: 31 }, (_, index) => {
  const day = index + 1;

  return {
    label: String(day),
    value: String(day),
  };
});

export const PURCHASE_INSTALLMENT_OPTIONS = Array.from(
  { length: 24 },
  (_, index) => {
    const installments = index + 1;

    return {
      label:
        installments === 1 ? "1 parcela" : `${installments} parcelas`,
      value: String(installments),
    };
  },
);
