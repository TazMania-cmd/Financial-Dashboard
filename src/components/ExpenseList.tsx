import { Edit3, Plus, ReceiptText, Trash2 } from 'lucide-react';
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
    <section className="glass-panel p-4 sm:p-5" aria-labelledby="expense-list-title">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="expense-list-title" className="text-lg font-semibold text-primary">
            {title}
          </h2>
          <p className="text-sm text-secondary">{expenses.length} despesa(s) encontradas.</p>
        </div>
        <span className="finance-badge">{expenses.length} registros</span>
      </div>

      {expenses.length > 0 && (
        <>
          <div className="hidden overflow-x-auto rounded-2xl border glass-divider md:block">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b glass-divider bg-[color-mix(in_srgb,var(--surface-strong),var(--color-primary)_3%)] text-xs uppercase text-secondary">
                  <th className="py-3 pl-4 pr-4 font-bold">Descrição</th>
                  <th className="py-3 pr-4 text-right font-bold">Valor</th>
                  <th className="py-3 pr-4 font-bold">Categoria</th>
                  <th className="py-3 pr-4 font-bold">Pagamento</th>
                  <th className="py-3 pr-4 font-bold">Data</th>
                  <th className="py-3 pr-4 font-bold">Mês</th>
                  <th className="py-3 pl-4 pr-4 text-right font-bold">Ações</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((expense) => (
                  <tr key={expense.id} className="table-row border-b glass-divider last:border-0">
                    <td className="py-4 pl-4 pr-4">
                      <div className="max-w-[18rem]">
                        <p className="font-semibold text-primary">{expense.description}</p>
                        {expense.notes && <p className="mt-1 line-clamp-2 text-xs text-secondary">{expense.notes}</p>}
                      </div>
                    </td>
                    <td className="money-value py-4 pr-4 text-right font-bold text-primary">{formatCurrency(expense.amount)}</td>
                    <td className="py-4 pr-4">
                      <span className="finance-badge">{expense.category}</span>
                    </td>
                    <td className="py-4 pr-4 text-secondary">{expense.payment_method}</td>
                    <td className="py-4 pr-4 text-secondary">{new Date(`${expense.expense_date}T00:00:00`).toLocaleDateString('pt-BR')}</td>
                    <td className="py-4 pr-4 text-secondary">{getMonthName(expense.expense_date)}</td>
                    <td className="py-4 pl-4 pr-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onEdit(expense)}
                          className="glass-button-secondary grid h-9 w-9 place-items-center"
                          aria-label={`Editar despesa ${expense.description}`}
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(expense.id)}
                          className="glass-button-danger grid h-9 w-9 place-items-center"
                          aria-label={`Excluir despesa ${expense.description}`}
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
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-primary">{expense.description}</h3>
                    <p className="mt-1 text-sm text-secondary">
                      {getMonthName(expense.expense_date)} • {expense.category}
                    </p>
                  </div>
                  <strong className="money-value shrink-0 text-right text-lg text-primary">{formatCurrency(expense.amount)}</strong>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="finance-badge">{expense.payment_method}</span>
                  <span className="finance-badge">{new Date(`${expense.expense_date}T00:00:00`).toLocaleDateString('pt-BR')}</span>
                </div>
                {expense.notes && <p className="mt-3 text-sm text-secondary">{expense.notes}</p>}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(expense)}
                    className="glass-button-secondary inline-flex h-10 items-center justify-center gap-2 text-sm font-semibold"
                  >
                    <Edit3 size={16} />
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(expense.id)}
                    className="glass-button-danger inline-flex h-10 items-center justify-center gap-2 text-sm font-semibold"
                  >
                    <Trash2 size={16} />
                    Excluir
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {expenses.length === 0 && (
        <div className="glass-card border-dashed p-8 text-center">
          <span className="icon-tile mx-auto h-12 w-12 text-secondary">
            <ReceiptText size={22} />
          </span>
          <h3 className="mt-4 text-base font-semibold text-primary">Nenhuma despesa para exibir</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-secondary">{emptyMessage}</p>
          {onAddExpense && (
            <button
              type="button"
              onClick={onAddExpense}
              className="glass-button-primary mt-5 inline-flex h-10 items-center justify-center gap-2 px-4 text-sm font-semibold"
            >
              <Plus size={16} />
              Adicionar despesa
            </button>
          )}
        </div>
      )}
    </section>
  );
}
