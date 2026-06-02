import { AlertTriangle, Moon, Plus, Sun, Trash2, Wallet, X } from 'lucide-react';
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { DashboardCards } from '../components/DashboardCards';
import { ExpenseForm } from '../components/ExpenseForm';
import { FinancialInsights } from '../components/FinancialInsights';
import { ExpenseList } from '../components/ExpenseList';
import { Filters } from '../components/Filters';
import { MonthCards } from '../components/MonthCards';
import { SalarySection } from '../components/SalarySection';
import { addExpense, deleteExpense, getExpenses, updateExpense } from '../services/expenseService';
import { getSalaries, upsertSalary } from '../services/salaryService';
import type { Expense, ExpenseFilters, ExpenseInput } from '../types/expense';
import type { Salary, SalaryInput } from '../types/salary';
import { calculateTotalByMonth } from '../utils/calculateTotals';
import { parseCurrencyInput } from '../utils/currencyInput';
import { formatCurrency } from '../utils/formatCurrency';
import { getMonthIndex, MONTHS } from '../utils/getMonthName';

const emptyFilters: ExpenseFilters = {
  month: '',
  category: '',
  paymentMethod: '',
  startDate: '',
  endDate: '',
  minAmount: '',
  maxAmount: '',
};

const MonthlyChart = lazy(() => import('../components/MonthlyChart').then((module) => ({ default: module.MonthlyChart })));
const CategoryChart = lazy(() => import('../components/CategoryChart').then((module) => ({ default: module.CategoryChart })));

function ChartSkeleton() {
  return (
    <section className="grid gap-4 xl:grid-cols-5" aria-label="Carregando gráficos">
      <div className="glass-panel p-5 xl:col-span-3">
        <div className="loading-shimmer h-5 w-44 rounded-full" />
        <div className="loading-shimmer mt-4 h-72 rounded-2xl" />
      </div>
      <div className="glass-panel p-5 xl:col-span-2">
        <div className="loading-shimmer h-5 w-36 rounded-full" />
        <div className="loading-shimmer mt-4 h-72 rounded-2xl" />
      </div>
    </section>
  );
}

export function Dashboard() {
  const currentMonth = new Date().getMonth();
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const storedTheme = localStorage.getItem('financeboard-theme');
    if (storedTheme === 'light' || storedTheme === 'dark') return storedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [salaries, setSalaries] = useState<Salary[]>([]);
  const [filters, setFilters] = useState<ExpenseFilters>({ ...emptyFilters, month: String(currentMonth) });
  const [selectedMonth, setSelectedMonth] = useState<number | null>(currentMonth);
  const [salaryMonth, setSalaryMonth] = useState(currentMonth);
  const [salaryYear, setSalaryYear] = useState(new Date().getFullYear());
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [expenseToDelete, setExpenseToDelete] = useState<Expense | null>(null);
  const [isDeletingExpense, setIsDeletingExpense] = useState(false);
  const [databaseError, setDatabaseError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    Promise.all([getExpenses(), getSalaries()])
      .then(([expenseData, salaryData]) => {
        setExpenses(expenseData);
        setSalaries(salaryData);
      })
      .catch((error: Error) => setDatabaseError(error.message))
      .finally(() => setIsLoading(false));
  }, []);


  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('financeboard-theme', theme);
  }, [theme]);

  const currentMonthTotal = useMemo(() => {
    const currentMonth = new Date().getMonth();
    return calculateTotalByMonth(expenses)[currentMonth]?.total ?? 0;
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    return expenses
      .filter((expense) => {
        const expenseMonth = getMonthIndex(expense.expense_date);

        if (selectedMonth !== null && expenseMonth !== selectedMonth) return false;
        if (filters.category && expense.category !== filters.category) return false;
        if (filters.paymentMethod && expense.payment_method !== filters.paymentMethod) return false;
        if (filters.startDate && expense.expense_date < filters.startDate) return false;
        if (filters.endDate && expense.expense_date > filters.endDate) return false;
        if (filters.minAmount && expense.amount < parseCurrencyInput(filters.minAmount)) return false;
        if (filters.maxAmount && expense.amount > parseCurrencyInput(filters.maxAmount)) return false;

        return true;
      })
      .sort((a, b) => b.expense_date.localeCompare(a.expense_date));
  }, [expenses, filters, selectedMonth]);

  function handleSelectMonth(month: number) {
    setSelectedMonth(month);
    setFilters((current) => ({ ...current, month: String(month) }));
  }

  function scrollToForm() {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleEdit(expense: Expense) {
    setEditingExpense(expense);
    scrollToForm();
  }

  async function handleSubmit(input: ExpenseInput) {
    setDatabaseError('');

    if (editingExpense) {
      try {
        const updated = await updateExpense(editingExpense.id, input);
        setExpenses((current) => current.map((expense) => (expense.id === editingExpense.id ? updated : expense)));
        setEditingExpense(null);
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Não foi possível atualizar a despesa no Supabase.';
        setDatabaseError(message);
        throw new Error(message, { cause: error });
      }
      return;
    }

    try {
      const created = await addExpense(input);
      setExpenses((current) => [created, ...current]);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Não foi possível salvar a despesa no Supabase.';
      setDatabaseError(message);
      throw new Error(message, { cause: error });
    }
  }

  async function handleSalarySave(input: SalaryInput) {
    setDatabaseError('');

    try {
      const saved = await upsertSalary(input);
      setSalaries((current) => {
        const exists = current.some((salary) => salary.id === saved.id || (salary.month === saved.month && salary.year === saved.year));
        if (!exists) return [saved, ...current];

        return current.map((salary) =>
          salary.id === saved.id || (salary.month === saved.month && salary.year === saved.year) ? saved : salary,
        );
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro ao salvar salário no Supabase.';
      setDatabaseError(message);
      throw new Error(message, { cause: error });
    }
  }

  function handleDelete(id: string) {
    const expense = expenses.find((item) => item.id === id);
    if (expense) setExpenseToDelete(expense);
  }

  async function confirmDelete() {
    if (!expenseToDelete) return;

    setDatabaseError('');
    setIsDeletingExpense(true);

    try {
      await deleteExpense(expenseToDelete.id);
      setExpenses((current) => current.filter((expense) => expense.id !== expenseToDelete.id));
      if (editingExpense?.id === expenseToDelete.id) setEditingExpense(null);
      setExpenseToDelete(null);
    } catch (error) {
      setDatabaseError(error instanceof Error ? error.message : 'Erro ao excluir despesa no Supabase.');
    } finally {
      setIsDeletingExpense(false);
    }
  }

  return (
    <main className="app-shell">
      <header className="border-b glass-divider bg-transparent">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <span className="brand-mark grid h-12 w-12 place-items-center rounded-2xl text-white">
              <Wallet size={24} />
            </span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">FinanceBoard</h1>
              <p className="text-sm text-secondary">Controle mensal de gastos pessoais</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
              className="glass-button-secondary grid h-11 w-11 place-items-center"
              aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <div className="glass-card px-4 py-3">
              <p className="text-sm font-medium text-secondary">Resumo do mês atual</p>
              <strong className="money-value text-2xl font-semibold text-primary">{formatCurrency(currentMonthTotal)}</strong>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <FinancialInsights expenses={expenses} salaries={salaries} onAddExpense={scrollToForm} />
        <DashboardCards expenses={expenses} salaries={salaries} />

        {databaseError && (
          <section className="glass-card bg-danger-soft p-4 text-sm font-medium text-danger" role="alert">
            {databaseError}
          </section>
        )}

        <div ref={formRef}>
          <ExpenseForm
            key={editingExpense?.id ?? 'new-expense'}
            editingExpense={editingExpense}
            onCancel={() => setEditingExpense(null)}
            onSubmit={handleSubmit}
          />
        </div>

        <SalarySection
          salaries={salaries}
          expenses={expenses}
          selectedMonth={salaryMonth}
          selectedYear={salaryYear}
          onChangeMonth={setSalaryMonth}
          onChangeYear={setSalaryYear}
          onSave={handleSalarySave}
        />

        <Filters
          filters={filters}
          onChange={(nextFilters) => {
            setFilters(nextFilters);
            setSelectedMonth(nextFilters.month ? Number(nextFilters.month) : null);
          }}
          onReset={() => {
            setFilters({ ...emptyFilters, month: String(currentMonth) });
            setSelectedMonth(currentMonth);
          }}
        />

        <MonthCards expenses={expenses} selectedMonth={selectedMonth} onSelectMonth={handleSelectMonth} />

        {isLoading ? (
          <section className="glass-panel p-5" aria-live="polite" aria-label="Carregando despesas">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <div className="loading-shimmer h-5 w-48 rounded-full" />
                <div className="loading-shimmer mt-3 h-4 w-32 rounded-full" />
              </div>
              <div className="loading-shimmer h-9 w-24 rounded-full" />
            </div>
            <div className="grid gap-3">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index} className="loading-shimmer h-14 rounded-2xl" />
              ))}
            </div>
          </section>
        ) : (
          <ExpenseList
            expenses={filteredExpenses}
            title={selectedMonth === null ? 'Todas as despesas' : `Despesas de ${MONTHS[selectedMonth]}`}
            emptyMessage={
              selectedMonth === null
                ? 'Nenhuma despesa encontrada. Ajuste os filtros ou adicione uma nova despesa.'
                : 'Nenhuma despesa cadastrada para este mês. Ajuste os filtros ou adicione uma nova despesa.'
            }
            onAddExpense={scrollToForm}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

        <Suspense fallback={<ChartSkeleton />}>
          <MonthlyChart expenses={expenses} />
          <CategoryChart expenses={expenses} />
        </Suspense>

        <button
          type="button"
          onClick={scrollToForm}
          className="glass-button-primary fixed bottom-5 right-5 inline-flex h-12 items-center gap-2 px-4 text-sm font-semibold sm:hidden"
          aria-label="Adicionar nova despesa"
        >
          <Plus size={18} />
          Novo
        </button>
      </div>

      {expenseToDelete && (
        <div className="modal-backdrop fixed inset-0 z-50 grid place-items-center px-4 backdrop-blur-sm">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-expense-title"
            className="glass-modal w-full max-w-md rounded-3xl p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="icon-tile h-11 w-11 text-danger">
                <AlertTriangle size={22} />
              </span>
              <button
                type="button"
                onClick={() => setExpenseToDelete(null)}
                className="glass-button-secondary grid h-9 w-9 place-items-center"
                aria-label="Fechar confirmação"
              >
                <X size={17} />
              </button>
            </div>

            <div className="mt-4">
              <h2 id="delete-expense-title" className="text-lg font-semibold text-primary">
                Confirmar exclusão
              </h2>
              <p className="mt-2 text-sm text-secondary">
                Deseja excluir a despesa <strong className="text-primary">{expenseToDelete.description}</strong> no valor de{' '}
                <strong className="money-value text-primary">{formatCurrency(expenseToDelete.amount)}</strong>?
              </p>
              <p className="mt-1 text-sm text-faint">Esta ação não pode ser desfeita.</p>
            </div>

            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setExpenseToDelete(null)}
                className="glass-button-secondary inline-flex h-11 items-center justify-center px-4 text-sm font-semibold"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={isDeletingExpense}
                className="glass-button-danger inline-flex h-11 items-center justify-center gap-2 px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Trash2 size={17} />
                {isDeletingExpense ? 'Excluindo...' : 'Excluir despesa'}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
