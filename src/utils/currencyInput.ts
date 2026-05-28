export function formatCurrencyInput(value: number) {
  return value > 0 ? value.toFixed(2).replace('.', ',') : '';
}

export function parseCurrencyInput(value: string) {
  return Number(value.replace(/\./g, '').replace(',', '.')) || 0;
}

export function sanitizeCurrencyInput(value: string) {
  const normalized = value.replace('.', ',').replace(/[^\d,]/g, '');
  const [integerPart, ...decimalParts] = normalized.split(',');
  const integer = integerPart.replace(/^0+(?=\d)/, '');
  const decimals = decimalParts.join('').slice(0, 2);

  if (!normalized) return '';
  if (decimalParts.length > 0) return `${integer || '0'},${decimals}`;

  return integer === '0' ? '' : integer;
}
