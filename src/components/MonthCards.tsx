import type { Expense } from '../types/expense';
import { calculateTotalByMonth } from '../utils/calculateTotals';
import { formatCurrency } from '../utils/formatCurrency';
import { MONTHS } from '../utils/getMonthName';

type Props = {
  expenses: Expense[];
  selectedMonth: number;
  onSelectMonth: (month: number) => void;
};

export function MonthCards({ expenses, selectedMonth, onSelectMonth }: Props) {
  const summaries = calculateTotalByMonth(expenses);

  return (
    <section>
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-primary">Meses do ano</h2>
        <p className="text-sm text-secondary">Clique em um mês para ver somente as despesas daquele período.</p>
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
              className={`glass-card glass-card-hover p-4 text-left ${
                isActive
                  ? 'active-card'
                  : ''
              }`}
            >
              <span className="text-sm font-semibold text-primary">{month}</span>
              <strong className="mt-3 block text-xl font-semibold text-primary">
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
