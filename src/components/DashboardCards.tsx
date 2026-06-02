import { CalendarDays, Landmark, PiggyBank, Receipt, TrendingDown, TrendingUp, WalletCards } from 'lucide-react';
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

type CardTone = 'success' | 'danger' | 'neutral';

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
  const balanceStatus = currentBalance > 0 ? 'positivo' : currentBalance < 0 ? 'negativo' : 'neutro';

  const cards: Array<{
    label: string;
    value: string;
    detail: string;
    icon: typeof CalendarDays;
    tone: CardTone;
    priority?: boolean;
  }> = [
    {
      label: 'Despesas do mes',
      value: formatCurrency(currentMonthTotal),
      detail: `${monthlyTotals[currentMonth]?.count ?? 0} despesas no periodo`,
      icon: CalendarDays,
      tone: 'danger',
      priority: true,
    },
    {
      label: 'Saldo do mes',
      value: formatCurrency(currentBalance),
      detail: `Entrada: ${formatCurrency(currentSalary)}`,
      icon: currentBalance < 0 ? TrendingDown : PiggyBank,
      tone: currentBalance < 0 ? 'danger' : currentBalance > 0 ? 'success' : 'neutral',
      priority: true,
    },
    {
      label: 'Receita do mes',
      value: formatCurrency(currentSalary),
      detail: currentSalary > 0 ? 'Valor cadastrado para o mes' : 'Nenhuma entrada cadastrada',
      icon: Landmark,
      tone: 'success',
      priority: true,
    },
    {
      label: 'Media mensal',
      value: formatCurrency(average),
      detail: 'Baseada nos 12 meses',
      icon: TrendingUp,
      tone: 'neutral',
    },
    {
      label: 'Maior categoria',
      value: getTopCategory(expenses),
      detail: 'Por volume financeiro',
      icon: WalletCards,
      tone: 'neutral',
    },
    {
      label: 'Total do ano',
      value: formatCurrency(annualTotal),
      detail: `${expenses.length} despesas cadastradas`,
      icon: Receipt,
      tone: 'neutral',
    },
  ];

  return (
    <section aria-label="Resumo financeiro" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;
        const toneClass =
          card.tone === 'success'
            ? 'text-success bg-success-soft'
            : card.tone === 'danger'
              ? 'text-danger bg-danger-soft'
              : 'text-secondary';

        return (
          <article key={card.label} className={`glass-card glass-card-hover metric-card p-5 ${card.priority ? 'metric-card-primary' : ''}`}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-secondary">{card.label}</p>
              <span className={`icon-tile h-10 w-10 ${toneClass}`}>
                <Icon size={20} />
              </span>
            </div>
            <div>
              <strong className="money-value mt-4 block text-3xl font-bold text-primary">{card.value}</strong>
              <span className="mt-2 block text-sm text-secondary">{card.detail}</span>
              {card.label === 'Saldo do mes' && (
                <span
                  className={`finance-badge mt-3 ${
                    currentBalance < 0 ? 'text-danger bg-danger-soft' : currentBalance > 0 ? 'text-success bg-success-soft' : ''
                  }`}
                >
                  Variacao {balanceStatus}
                </span>
              )}
              {card.label === 'Maior categoria' && highestMonth.total > 0 && (
                <span className="mt-3 block text-xs font-medium text-faint">
                  Maior mes: {highestMonth.month} ({formatCurrency(highestMonth.total)})
                </span>
              )}
            </div>
          </article>
        );
      })}
    </section>
  );
}
