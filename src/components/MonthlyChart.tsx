import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { Expense } from '../types/expense';
import { calculateTotalByMonth } from '../utils/calculateTotals';
import { formatCurrency } from '../utils/formatCurrency';

type Props = {
  expenses: Expense[];
};

export function MonthlyChart({ expenses }: Props) {
  const data = calculateTotalByMonth(expenses).map((item) => ({
    month: item.month.slice(0, 3),
    total: item.total,
  }));

  return (
    <section className="grid gap-4 xl:grid-cols-5">
      <article className="glass-panel p-5 xl:col-span-3">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-primary">Gastos por mês</h2>
          <p className="text-sm text-secondary">Total financeiro de janeiro a dezembro.</p>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickFormatter={(value) => formatCurrency(Number(value))} tickLine={false} axisLine={false} width={90} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} cursor={{ fill: 'color-mix(in srgb, var(--color-primary), transparent 88%)' }} contentStyle={{ borderRadius: 14 }} />
              <Bar dataKey="total" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="glass-panel p-5 xl:col-span-2">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-primary">Evolução mensal</h2>
          <p className="text-sm text-secondary">Linha de tendência dos gastos.</p>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickFormatter={(value) => formatCurrency(Number(value))} tickLine={false} axisLine={false} width={90} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ borderRadius: 14 }} />
              <Line type="monotone" dataKey="total" stroke="var(--color-secondary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--color-secondary)' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </article>
    </section>
  );
}
