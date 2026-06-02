import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { Expense } from '../types/expense';
import { calculateTotalByCategory } from '../utils/calculateTotals';
import { formatCurrency } from '../utils/formatCurrency';

const colors = ['#6F8F72', '#C8A96A', '#4F6F52', '#B85C4A', '#12313F', '#A7A29A', '#8A8175', '#7FA582', '#A9823A', '#101820'];

type Props = {
  expenses: Expense[];
};

export function CategoryChart({ expenses }: Props) {
  const data = calculateTotalByCategory(expenses).sort((a, b) => b.total - a.total);
  const total = data.reduce((sum, item) => sum + item.total, 0);

  return (
    <article className="glass-panel p-4 sm:p-5" aria-labelledby="category-chart-title">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="category-chart-title" className="text-lg font-semibold text-primary">
            Gastos por categoria
          </h2>
          <p className="text-sm text-secondary">Distribuição das despesas cadastradas.</p>
        </div>
        {total > 0 && <span className="finance-badge money-value">Total {formatCurrency(total)}</span>}
      </div>

      {data.length === 0 ? (
        <div className="grid min-h-60 place-items-center rounded-2xl border border-dashed glass-divider p-6 text-center">
          <div>
            <p className="text-sm font-semibold text-primary">Sem categorias para comparar</p>
            <p className="mt-1 text-sm text-secondary">As categorias aparecem aqui depois que houver despesas cadastradas.</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[minmax(220px,340px)_1fr]">
          <div className="relative h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} dataKey="total" nameKey="category" innerRadius={62} outerRadius={104} paddingAngle={3}>
                  {data.map((entry, index) => (
                    <Cell key={entry.category} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ borderRadius: 14 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
              <div>
                <span className="block text-xs font-semibold uppercase text-secondary">Total</span>
                <strong className="money-value block text-lg font-bold text-primary">{formatCurrency(total)}</strong>
              </div>
            </div>
          </div>

          <div className="grid content-center gap-3 sm:grid-cols-2">
            {data.map((item, index) => {
              const percentage = total > 0 ? (item.total / total) * 100 : 0;

              return (
                <div key={item.category} className="glass-card flex items-center justify-between gap-3 px-3 py-3">
                  <span className="flex min-w-0 items-center gap-2 text-sm font-semibold text-secondary">
                    <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: colors[index % colors.length] }} />
                    <span className="truncate">{item.category}</span>
                  </span>
                  <span className="shrink-0 text-right">
                    <strong className="money-value block text-sm text-primary">{formatCurrency(item.total)}</strong>
                    <span className="text-xs text-secondary">{percentage.toFixed(1)}%</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </article>
  );
}
