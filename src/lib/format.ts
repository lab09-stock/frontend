const numberFormat = new Intl.NumberFormat("pt-BR");

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
});

const timeFormat = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
});

export const formatNumber = (value: number) => numberFormat.format(value);

export const formatTime = (date: Date | string) =>
  timeFormat.format(new Date(date));

export const formatDateTime = (date: Date | string) =>
  `${dateFormat.format(new Date(date))} ${formatTime(date)}`;

const currencyFormat = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export const formatCurrency = (value: number) => currencyFormat.format(value);
