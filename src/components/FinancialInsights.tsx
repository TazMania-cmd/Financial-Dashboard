import { ArrowUpRight, BadgeCheck, PiggyBank, ReceiptText, Target, TriangleAlert } from 'lucide-react';
import type { Expense } from '../types/expense';
import type { Salary } from '../types/salary';
import { calculateTotalByCategory, calculateTotalByMonth } from '../utils/calculateTotals';
import { formatCurrency } from '../utils/formatCurrency';
import { MONTHS } from '../utils/getMonthName';

type Props = {
  expenses: Expense[];
  salaries: Salary[];
  onAddExpense: () => void;
};

export function FinancialInsights({ expenses, salaries, onAddExpense }: Props) {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthlyTotals = calculateTotalByMonth(expenses);
  const currentMonthSummary = monthlyTotals[currentMonth];
  const currentMonthTotal = currentMonthSummary?.total ?? 0;
  const currentSalary = salaries.find((salary) => salary.month === currentMonth && salary.year === currentYear)?.amount ?? 0;
  const balance = currentSalary - currentMonthTotal;
  const spentPercentage = currentSalary > 0 ? (currentMonthTotal / currentSalary) * 100 : 0;
  const progressPercentage = Math.min(spentPercentage, 100);
  const topCategory = calculateTotalByCategory(expenses).sort((a, b) => b.total - a.total)[0];
  const recentExpenses = expenses
    .slice()
    .sort((a, b) => b.expense_date.localeCompare(a.expense_date))
    .slice(0, 3);

  const insight =
    currentSalary <= 0
      ? {
          icon: Target,
          label: 'Configure sua receita',
          title: 'Cadastre o salário do mês para acompanhar saldo e uso.',
          tone: 'warning',
        }
      : balance < 0
        ? {
            icon: TriangleAlert,
            label: 'Atenção ao saldo',
            title: `Você passou ${formatCurrency(Math.abs(balance))} da receita de ${MONTHS[currentMonth]}.`,
            tone: 'danger',
          }
        : spentPercentage >= 80
          ? {
              icon: TriangleAlert,
              label: 'Perto do limite',
              title: `Você já usou ${spentPercentage.toFixed(1)}% da receita do mês.`,
              tone: 'warning',
            }
          : {
              icon: BadgeCheck,
              label: 'Mês sob controle',
              title: `Ainda restam ${formatCurrency(balance)} para ${MONTHS[currentMonth]}.`,
              tone: 'success',
            };
  const InsightIcon = insight.icon;

  return (
    <section className="overview-panel" aria-labelledby="financial-insights-title">
      <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="grid content-between gap-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className={`finance-badge ${insight.tone === 'danger' ? 'text-danger bg-danger-soft' : insight.tone === 'warning' ? 'text-warning bg-warning-soft' : 'text-success bg-success-soft'}`}>
                <InsightIcon size={14} />
                {insight.label}
              </span>
              <h2 id="financial-insights-title" className="mt-3 max-w-2xl text-2xl font-bold text-primary sm:text-3xl">
                {insight.title}
              </h2>
            </div>
            <button type="button" onClick={onAddExpense} className="glass-button-primary inline-flex h-11 items-center justify-center gap-2 px-4 text-sm font-semibold">
              <ReceiptText size={17} />
              Novo gasto
            </button>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
              <span className="font-medium text-secondary">Uso da receita em {MONTHS[currentMonth]}</span>
              <span className="money-value font-semibold text-primary">{currentSalary > 0 ? `${spentPercentage.toFixed(1)}%` : 'Sem receita'}</span>
            </div>
            <div className="insight-meter" aria-hidden="true">
              <span
                className={spentPercentage >= 100 ? 'bg-[var(--color-danger)]' : spentPercentage >= 80 ? 'bg-[var(--color-warning)]' : 'bg-[var(--color-success)]'}
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <dl className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="insight-stat">
                <dt>Receita</dt>
                <dd>{formatCurrency(currentSalary)}</dd>
              </div>
              <div className="insight-stat">
                <dt>Gastos</dt>
                <dd>{formatCurrency(currentMonthTotal)}</dd>
              </div>
              <div className="insight-stat">
                <dt>Saldo</dt>
                <dd className={balance < 0 ? 'text-danger' : 'text-success'}>{formatCurrency(balance)}</dd>
              </div>
            </dl>
          </div>
        </div>

        <aside className="insight-side" aria-label="Atalhos de análise">
          <div className="flex items-center gap-3">
            <span className="icon-tile h-10 w-10 text-accent">
              <PiggyBank size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold text-primary">Leitura rápida</p>
              <p className="text-xs text-secondary">Baseada nos seus últimos lançamentos.</p>
            </div>
          </div>
          <div className="mt-4 grid gap-3">
            <div className="insight-row">
              <span>Top categoria</span>
              <strong>{topCategory ? `${topCategory.category} · ${formatCurrency(topCategory.total)}` : 'Sem dados'}</strong>
            </div>
            <div className="insight-row">
              <span>Registros do mês</span>
              <strong>{currentMonthSummary?.count ?? 0} despesas</strong>
            </div>
            <div className="insight-row">
              <span>Último lançamento</span>
              <strong>{recentExpenses[0] ? `${recentExpenses[0].description} · ${formatCurrency(recentExpenses[0].amount)}` : 'Nenhum ainda'}</strong>
            </div>
          </div>
          {recentExpenses.length > 0 && (
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-secondary">
              <ArrowUpRight size={14} />
              {recentExpenses.length} lançamento(s) recentes analisados
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
