import type { Expense } from '../types/expense';
import { calculateTotalByMonth } from '../utils/calculateTotals';
import { formatCurrency } from '../utils/formatCurrency';
import { MONTHS } from '../utils/getMonthName';

type Props = {
  expenses: Expense[];
  selectedMonth: number | null;
  onSelectMonth: (month: number) => void;
};

export function MonthCards({ expenses, selectedMonth, onSelectMonth }: Props) {
  const summaries = calculateTotalByMonth(expenses);

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-primary">Meses do ano</h2>
          <p className="text-sm text-secondary">Clique em um mês para ver somente as despesas daquele período.</p>
        </div>
        {selectedMonth === null && <span className="finance-badge">Todos os meses</span>}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {MONTHS.map((month, index) => {
          const summary = summaries.find((item) => item.monthIndex === index);
          const count = summary?.count ?? 0;
          const isActive = selectedMonth === index;

          return (
            <button
              type="button"
              key={month}
              onClick={() => onSelectMonth(index)}
              aria-pressed={isActive}
              aria-label={`Selecionar ${month}, ${count} despesas, total ${formatCurrency(summary?.total ?? 0)}`}
              className={`glass-card glass-card-hover p-4 text-left ${
                isActive
                  ? 'active-card'
                  : ''
              }`}
            >
              <span className="flex items-center justify-between gap-3 text-sm font-semibold text-primary">
                {month}
                {isActive && <span className="finance-badge text-success bg-success-soft">Ativo</span>}
              </span>
              <strong className="money-value mt-3 block text-xl font-bold text-primary">
                {formatCurrency(summary?.total ?? 0)}
              </strong>
              <span className="mt-1 block text-sm text-secondary">
                {count} {count === 1 ? 'despesa' : 'despesas'}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
