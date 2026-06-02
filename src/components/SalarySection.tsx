import { Banknote, Save, TrendingDown, TrendingUp } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { Expense } from '../types/expense';
import type { Salary, SalaryInput } from '../types/salary';
import { formatCurrencyInput, parseCurrencyInput, sanitizeCurrencyInput } from '../utils/currencyInput';
import { formatCurrency } from '../utils/formatCurrency';
import { MONTHS } from '../utils/getMonthName';

type Props = {
  salaries: Salary[];
  expenses: Expense[];
  selectedMonth: number;
  selectedYear: number;
  onChangeMonth: (month: number) => void;
  onChangeYear: (year: number) => void;
  onSave: (input: SalaryInput) => Promise<void>;
};

type MonthFinancialSummary = {
  month: number;
  salary: number;
  expenses: number;
  balance: number;
};

export function SalarySection({ salaries, expenses, selectedMonth, selectedYear, onChangeMonth, onChangeYear, onSave }: Props) {
  const monthSummaries = useMemo<MonthFinancialSummary[]>(() => {
    return MONTHS.map((_, month) => {
      const salary = salaries.find((item) => item.month === month && item.year === selectedYear)?.amount ?? 0;
      const monthExpenses = expenses
        .filter((expense) => {
          const expenseDate = new Date(`${expense.expense_date}T00:00:00`);
          return expenseDate.getMonth() === month && expenseDate.getFullYear() === selectedYear;
        })
        .reduce((sum, expense) => sum + Number(expense.amount), 0);

      return {
        month,
        salary,
        expenses: monthExpenses,
        balance: salary - monthExpenses,
      };
    });
  }, [expenses, salaries, selectedYear]);

  const selectedSummary = monthSummaries[selectedMonth] ?? {
    month: selectedMonth,
    salary: 0,
    expenses: 0,
    balance: 0,
  };

  return (
    <section className="glass-panel p-4 sm:p-5" aria-labelledby="salary-section-title">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="icon-tile h-11 w-11 text-accent">
            <Banknote size={22} />
          </span>
          <div>
            <h2 id="salary-section-title" className="text-lg font-semibold text-primary">
              Salário e saldo
            </h2>
            <p className="text-sm text-secondary">Compare sua entrada mensal com os gastos do mês.</p>
          </div>
        </div>

        <label className="grid gap-2 text-sm font-medium text-secondary">
          Ano
          <input
            type="number"
            value={selectedYear}
            onChange={(event) => onChangeYear(Number(event.target.value))}
            className="glass-input h-11 w-full px-3 text-sm outline-none sm:w-32"
            aria-label="Ano do resumo financeiro"
          />
        </label>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {MONTHS.map((month, index) => {
          const summary = monthSummaries[index];
          const isActive = selectedMonth === index;
          const isNegative = summary.balance < 0;

          return (
            <button
              key={month}
              type="button"
              onClick={() => onChangeMonth(index)}
              aria-pressed={isActive}
              aria-label={`${month}: salário ${formatCurrency(summary.salary)}, gastos ${formatCurrency(summary.expenses)}, saldo ${formatCurrency(summary.balance)}`}
              className={`glass-card glass-card-hover p-4 text-left ${isActive ? 'active-card' : ''}`}
            >
              <span className="flex items-center justify-between gap-3 text-sm font-semibold text-primary">
                {month}
                {isActive && <span className="finance-badge text-success bg-success-soft">Ativo</span>}
              </span>
              <dl className="mt-3 grid gap-1 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-secondary">Salário</dt>
                  <dd className="money-value font-semibold text-primary">{formatCurrency(summary.salary)}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-secondary">Gastos</dt>
                  <dd className="money-value font-semibold text-primary">{formatCurrency(summary.expenses)}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-secondary">Saldo</dt>
                  <dd className={`money-value font-semibold ${isNegative ? 'text-danger' : 'text-success'}`}>{formatCurrency(summary.balance)}</dd>
                </div>
              </dl>
            </button>
          );
        })}
      </div>

      <SalaryMonthEditor
        key={`${selectedYear}-${selectedMonth}`}
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        selectedSummary={selectedSummary}
        onSave={onSave}
      />
    </section>
  );
}

type SalaryMonthEditorProps = {
  selectedMonth: number;
  selectedYear: number;
  selectedSummary: MonthFinancialSummary;
  onSave: (input: SalaryInput) => Promise<void>;
};

function SalaryMonthEditor({ selectedMonth, selectedYear, selectedSummary, onSave }: SalaryMonthEditorProps) {
  const spentPercentage = selectedSummary.salary > 0 ? (selectedSummary.expenses / selectedSummary.salary) * 100 : 0;
  const progressPercentage = Math.min(spentPercentage, 100);
  const [amountText, setAmountText] = useState(formatCurrencyInput(selectedSummary.salary));
  const [isSaving, setIsSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amount = parseCurrencyInput(amountText);

    setIsSaving(true);
    setSavedMessage('');

    try {
      await onSave({ month: selectedMonth, year: selectedYear, amount });
      setAmountText(formatCurrencyInput(amount));
      setSavedMessage('Salário salvo.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="glass-card mt-6 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-primary">
            Resumo de {MONTHS[selectedMonth]} de {selectedYear}
          </h3>
          <p className="text-sm text-secondary">Valor atual cadastrado: {formatCurrency(selectedSummary.salary)}</p>
        </div>
        {savedMessage && <span className="text-sm font-medium text-success">{savedMessage}</span>}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 md:grid-cols-[minmax(180px,260px)_auto] md:items-end">
        <label className="grid gap-2 text-sm font-medium text-secondary">
          Salário do mês selecionado
          <div className="glass-input flex h-11 overflow-hidden">
            <span className="grid w-12 place-items-center border-r glass-divider text-sm font-semibold text-secondary">R$</span>
            <input
              required
              inputMode="decimal"
              type="text"
              value={amountText}
              onBlur={() => setAmountText(formatCurrencyInput(parseCurrencyInput(amountText)))}
              onChange={(event) => setAmountText(sanitizeCurrencyInput(event.target.value))}
              className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none"
              placeholder="3000,00"
            />
          </div>
        </label>
        <button
          type="submit"
          disabled={isSaving}
          className="glass-button-primary inline-flex h-11 items-center justify-center gap-2 px-4 text-sm font-semibold disabled:opacity-70"
        >
          <Save size={17} />
          {isSaving ? 'Salvando...' : 'Salvar salário'}
        </button>
      </form>

      <div className="mt-5 grid gap-4 md:grid-cols-4">
        <article className="glass-card p-4">
          <p className="text-sm font-medium text-secondary">Salário do mês</p>
          <strong className="money-value mt-2 block text-2xl font-bold text-primary">{formatCurrency(selectedSummary.salary)}</strong>
        </article>
        <article className="glass-card p-4">
          <p className="text-sm font-medium text-secondary">Gastos do mês</p>
          <strong className="money-value mt-2 block text-2xl font-bold text-primary">{formatCurrency(selectedSummary.expenses)}</strong>
        </article>
        <article className={`glass-card p-4 ${selectedSummary.balance >= 0 ? 'bg-success-soft' : 'bg-danger-soft'}`}>
          <p className={`flex items-center gap-2 text-sm font-medium ${selectedSummary.balance >= 0 ? 'text-success' : 'text-danger'}`}>
            {selectedSummary.balance >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            Saldo restante
          </p>
          <strong className={`money-value mt-2 block text-2xl font-bold ${selectedSummary.balance >= 0 ? 'text-success' : 'text-danger'}`}>
            {formatCurrency(selectedSummary.balance)}
          </strong>
        </article>
        <article className="glass-card p-4">
          <p className="text-sm font-medium text-secondary">Uso do salário</p>
          <strong className="money-value mt-2 block text-2xl font-bold text-primary">{spentPercentage.toFixed(1)}%</strong>
        </article>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-sm text-secondary">
          <span>Uso do salário</span>
          <span>{spentPercentage.toFixed(1)}%</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-[var(--color-surface-soft)]">
          <div
            className={`h-full rounded-full ${spentPercentage >= 100 ? 'bg-[var(--color-danger)]' : spentPercentage >= 80 ? 'bg-[var(--color-warning)]' : 'bg-[var(--color-success)]'}`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
