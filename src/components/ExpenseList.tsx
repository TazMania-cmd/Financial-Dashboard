import { Edit3, Trash2 } from 'lucide-react';
import type { Expense } from '../types/expense';
import { formatCurrency } from '../utils/formatCurrency';
import { getMonthName } from '../utils/getMonthName';

type Props = {
  expenses: Expense[];
  title?: string;
  emptyMessage?: string;
  onAddExpense?: () => void;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
};

export function ExpenseList({
  expenses,
  title = 'Despesas cadastradas',
  emptyMessage = 'Nenhuma despesa encontrada com os filtros atuais.',
  onAddExpense,
  onEdit,
  onDelete,
}: Props) {
  return (
    <section className="glass-panel p-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-primary">{title}</h2>
          <p className="text-sm text-secondary">{expenses.length} despesa(s) encontradas.</p>
        </div>
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[860px] border-collapse text-left">
          <thead>
            <tr className="border-b glass-divider text-xs uppercase tracking-wide text-secondary">
              <th className="py-3 pr-4 font-semibold">Descrição</th>
              <th className="py-3 pr-4 font-semibold">Valor</th>
              <th className="py-3 pr-4 font-semibold">Categoria</th>
              <th className="py-3 pr-4 font-semibold">Pagamento</th>
              <th className="py-3 pr-4 font-semibold">Data</th>
              <th className="py-3 pr-4 font-semibold">Mês</th>
              <th className="py-3 text-right font-semibold">Ações</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id} className="border-b glass-divider last:border-0">
                <td className="py-4 pr-4">
                  <div>
                    <p className="font-medium text-primary">{expense.description}</p>
                    {expense.notes && <p className="text-sm text-secondary">{expense.notes}</p>}
                  </div>
                </td>
                <td className="py-4 pr-4 font-semibold text-primary">{formatCurrency(expense.amount)}</td>
                <td className="py-4 pr-4 text-secondary">{expense.category}</td>
                <td className="py-4 pr-4 text-secondary">{expense.payment_method}</td>
                <td className="py-4 pr-4 text-secondary">{new Date(`${expense.expense_date}T00:00:00`).toLocaleDateString('pt-BR')}</td>
                <td className="py-4 pr-4 text-secondary">{getMonthName(expense.expense_date)}</td>
                <td className="py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(expense)}
                      className="glass-button-secondary grid h-9 w-9 place-items-center"
                      aria-label="Editar despesa"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(expense.id)}
                      className="glass-button-danger grid h-9 w-9 place-items-center"
                      aria-label="Excluir despesa"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 md:hidden">
        {expenses.map((expense) => (
          <article key={expense.id} className="glass-card p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-primary">{expense.description}</h3>
                <p className="text-sm text-secondary">
                  {getMonthName(expense.expense_date)} - {expense.category}
                </p>
              </div>
              <strong className="text-primary">{formatCurrency(expense.amount)}</strong>
            </div>
            <p className="mt-2 text-sm text-secondary">
              {expense.payment_method} - {new Date(`${expense.expense_date}T00:00:00`).toLocaleDateString('pt-BR')}
            </p>
            {expense.notes && <p className="mt-2 text-sm text-secondary">{expense.notes}</p>}
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => onEdit(expense)}
                className="glass-button-secondary inline-flex h-9 flex-1 items-center justify-center gap-2 text-sm font-medium"
              >
                <Edit3 size={16} />
                Editar
              </button>
              <button
                type="button"
                onClick={() => onDelete(expense.id)}
                className="glass-button-danger inline-flex h-9 flex-1 items-center justify-center gap-2 text-sm font-medium"
              >
                <Trash2 size={16} />
                Excluir
              </button>
            </div>
          </article>
        ))}
      </div>

      {expenses.length === 0 && (
        <div className="glass-card border-dashed p-8 text-center">
          <p className="text-sm text-secondary">{emptyMessage}</p>
          {onAddExpense && (
            <button
              type="button"
              onClick={onAddExpense}
              className="glass-button-primary mt-4 inline-flex h-10 items-center justify-center px-4 text-sm font-semibold"
            >
              Adicionar despesa para este mês
            </button>
          )}
        </div>
      )}
    </section>
  );
}
