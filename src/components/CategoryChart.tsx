import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { Expense } from '../types/expense';
import { calculateTotalByCategory } from '../utils/calculateTotals';
import { formatCurrency } from '../utils/formatCurrency';

const colors = ['#6F8F72', '#C8A96A', '#4F6F52', '#B85C4A', '#12313F', '#A7A29A', '#8A8175', '#7FA582', '#A9823A', '#101820'];

type Props = {
  expenses: Expense[];
};

export function CategoryChart({ expenses }: Props) {
  const data = calculateTotalByCategory(expenses);

  return (
    <article className="glass-panel p-5">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-primary">Gastos por categoria</h2>
        <p className="text-sm text-secondary">Distribuição das despesas cadastradas.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(220px,340px)_1fr]">
        <div className="h-72">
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
        </div>

        <div className="grid content-center gap-3 sm:grid-cols-2">
          {data.length === 0 && <p className="text-sm text-secondary">Nenhum dado para exibir.</p>}
          {data.map((item, index) => (
            <div key={item.category} className="glass-card flex items-center justify-between gap-3 px-3 py-2">
              <span className="flex min-w-0 items-center gap-2 text-sm font-medium text-secondary">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: colors[index % colors.length] }} />
                <span className="truncate">{item.category}</span>
              </span>
              <strong className="text-sm text-primary">{formatCurrency(item.total)}</strong>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
