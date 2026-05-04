export function formatMoney(value: number, locale = "pt-BR", currency = "BRL") {
  return new Intl.NumberFormat(locale, {
    currency,
    style: "currency",
  }).format(value);
}
