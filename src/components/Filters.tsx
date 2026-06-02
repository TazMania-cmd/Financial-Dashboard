import { Filter, RotateCcw } from 'lucide-react';
import type { ExpenseFilters } from '../types/expense';
import { formatCurrencyInput, parseCurrencyInput, sanitizeCurrencyInput } from '../utils/currencyInput';
import { CustomDatePicker } from './ui/CustomDatePicker';
import { CustomSelect } from './ui/CustomSelect';

const categories = [
  'Todas',
  'Alimentação',
  'Transporte',
  'Casa',
  'Faculdade',
  'Internet',
  'Lazer',
  'Saúde',
  'Assinaturas',
  'Investimentos',
  'Empréstimos',
  'Outros',
];

const paymentMethods = ['Todas', 'Pix', 'Dinheiro', 'Cartão de débito', 'Cartão de crédito', 'Boleto', 'Transferência', 'Outro'];
const monthOptions = [
  { label: 'Todos', value: '' },
  ...Array.from({ length: 12 }, (_, index) => ({ label: String(index + 1), value: String(index) })),
];
const categoryOptions = categories.map((category) => ({ label: category, value: category === 'Todas' ? '' : category }));
const paymentMethodOptions = paymentMethods.map((method) => ({ label: method, value: method === 'Todas' ? '' : method }));

type Props = {
  filters: ExpenseFilters;
  onChange: (filters: ExpenseFilters) => void;
  onReset: () => void;
};

export function Filters({ filters, onChange, onReset }: Props) {
  const activeFilterCount = [
    filters.month,
    filters.category,
    filters.paymentMethod,
    filters.startDate,
    filters.endDate,
    filters.minAmount,
    filters.maxAmount,
  ].filter(Boolean).length;

  return (
    <section className="glass-panel relative z-40 overflow-visible p-4 sm:p-5" aria-labelledby="filters-title">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="icon-tile h-9 w-9">
            <Filter size={18} />
          </span>
          <div>
            <h2 id="filters-title" className="text-lg font-semibold text-primary">
              Filtros
            </h2>
            <p className="text-sm text-secondary">{activeFilterCount} filtro(s) ativos.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="glass-button-secondary inline-flex h-10 items-center gap-2 px-3 text-sm font-semibold"
          aria-label="Limpar filtros de despesas"
        >
          <RotateCcw size={16} />
          Limpar
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <CustomSelect label="Mês" value={filters.month} options={monthOptions} onChange={(month) => onChange({ ...filters, month })} />
        <CustomSelect label="Categoria" value={filters.category} options={categoryOptions} onChange={(category) => onChange({ ...filters, category })} />
        <CustomSelect
          label="Pagamento"
          value={filters.paymentMethod}
          options={paymentMethodOptions}
          onChange={(paymentMethod) => onChange({ ...filters, paymentMethod })}
        />
        <CustomDatePicker label="Início" value={filters.startDate} onChange={(startDate) => onChange({ ...filters, startDate })} />
        <CustomDatePicker label="Fim" value={filters.endDate} onChange={(endDate) => onChange({ ...filters, endDate })} />
        <label className="grid gap-2 text-sm font-medium text-secondary">
          Valor min.
          <div className="glass-input flex h-11 overflow-hidden">
            <span className="grid w-11 place-items-center border-r glass-divider text-sm font-semibold text-secondary">R$</span>
            <input
              aria-label="Valor mínimo"
              inputMode="decimal"
              type="text"
              value={filters.minAmount}
              onBlur={() => onChange({ ...filters, minAmount: formatCurrencyInput(parseCurrencyInput(filters.minAmount)) })}
              onChange={(event) => onChange({ ...filters, minAmount: sanitizeCurrencyInput(event.target.value) })}
              className="min-w-0 flex-1 bg-transparent px-3 outline-none"
              placeholder="0,00"
            />
          </div>
        </label>
        <label className="grid gap-2 text-sm font-medium text-secondary">
          Valor max.
          <div className="glass-input flex h-11 overflow-hidden">
            <span className="grid w-11 place-items-center border-r glass-divider text-sm font-semibold text-secondary">R$</span>
            <input
              aria-label="Valor máximo"
              inputMode="decimal"
              type="text"
              value={filters.maxAmount}
              onBlur={() => onChange({ ...filters, maxAmount: formatCurrencyInput(parseCurrencyInput(filters.maxAmount)) })}
              onChange={(event) => onChange({ ...filters, maxAmount: sanitizeCurrencyInput(event.target.value) })}
              className="min-w-0 flex-1 bg-transparent px-3 outline-none"
              placeholder="0,00"
            />
          </div>
        </label>
      </div>
    </section>
  );
}
