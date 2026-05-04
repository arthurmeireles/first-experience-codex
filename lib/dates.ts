export function formatDate(date: Date, locale = "pt-BR") {
  return new Intl.DateTimeFormat(locale).format(date);
}
