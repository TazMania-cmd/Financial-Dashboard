import { CalendarDays, Landmark, PiggyBank, Receipt, TrendingUp, WalletCards } from 'lucide-react';
import type { Expense } from '../types/expense';
import type { Salary } from '../types/salary';
import {
  calculateAnnualTotal,
  calculateMonthlyAverage,
  calculateTotalByMonth,
  getHighestMonth,
  getTopCategory,
} from '../utils/calculateTotals';
import { formatCurrency } from '../utils/formatCurrency';

type Props = {
  expenses: Expense[];
  salaries: Salary[];
};

export function DashboardCards({ expenses, salaries }: Props) {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthlyTotals = calculateTotalByMonth(expenses);
  const currentMonthTotal = monthlyTotals[currentMonth]?.total ?? 0;
  const currentSalary = salaries.find((salary) => salary.month === currentMonth && salary.year === currentYear)?.amount ?? 0;
  const currentBalance = currentSalary - currentMonthTotal;
  const annualTotal = calculateAnnualTotal(expenses);
  const average = calculateMonthlyAverage(expenses);
  const highestMonth = getHighestMonth(expenses);

  const cards = [
    {
      label: 'Mês atual',
      value: formatCurrency(currentMonthTotal),
      detail: `${monthlyTotals[currentMonth]?.count ?? 0} despesas`,
      icon: CalendarDays,
    },
    {
      label: 'Saldo do mês',
      value: formatCurrency(currentBalance),
      detail: `Salário: ${formatCurrency(currentSalary)}`,
      icon: PiggyBank,
    },
    {
      label: 'Total do ano',
      value: formatCurrency(annualTotal),
      detail: `${expenses.length} despesas cadastradas`,
      icon: Landmark,
    },
    {
      label: 'Média mensal',
      value: formatCurrency(average),
      detail: 'Baseada nos 12 meses',
      icon: TrendingUp,
    },
    {
      label: 'Maior categoria',
      value: getTopCategory(expenses),
      detail: 'Por volume financeiro',
      icon: WalletCards,
    },
    { label: 'Mês com maior gasto', value: highestMonth.month, detail: formatCurrency(highestMonth.total), icon: Receipt },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <article key={card.label} className="glass-card glass-card-hover p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-secondary">{card.label}</p>
              <span className="icon-tile h-10 w-10">
                <Icon size={20} />
              </span>
            </div>
            <strong className="mt-4 block text-2xl font-semibold tracking-tight text-primary">{card.value}</strong>
            <span className="mt-1 block text-sm text-secondary">{card.detail}</span>
          </article>
        );
      })}
    </section>
  );
}
