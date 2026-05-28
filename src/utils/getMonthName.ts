export const MONTHS = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

export function getMonthIndex(date: string) {
  const parsedDate = new Date(`${date}T00:00:00`);
  return parsedDate.getMonth();
}

export function getMonthName(date: string) {
  return MONTHS[getMonthIndex(date)] ?? '';
}
