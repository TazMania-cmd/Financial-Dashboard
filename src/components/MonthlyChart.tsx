import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { Expense } from '../types/expense';
import { calculateTotalByMonth } from '../utils/calculateTotals';
import { formatCurrency } from '../utils/formatCurrency';

type Props = {
  expenses: Expense[];
};

function EmptyChartState() {
  return (
    <div className="grid h-full place-items-center rounded-2xl border border-dashed glass-divider p-6 text-center">
      <div>
        <p className="text-sm font-semibold text-primary">Sem dados para o gráfico</p>
        <p className="mt-1 text-sm text-secondary">Adicione despesas para acompanhar a evolução mensal.</p>
      </div>
    </div>
  );
}

export function MonthlyChart({ expenses }: Props) {
  const data = calculateTotalByMonth(expenses).map((item) => ({
    month: item.month.slice(0, 3),
    total: item.total,
  }));
  const hasData = data.some((item) => item.total > 0);

  return (
    <section className="grid gap-4 xl:grid-cols-5" aria-label="Graficos mensais de despesas">
      <article className="glass-panel p-4 sm:p-5 xl:col-span-3">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-primary">Gastos por mês</h2>
            <p className="text-sm text-secondary">Total financeiro de janeiro a dezembro.</p>
          </div>
          <span className="finance-badge">12 meses</span>
        </div>
        <div className="h-80">
          {!hasData ? (
            <EmptyChartState />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickFormatter={(value) => formatCurrency(Number(value))} tickLine={false} axisLine={false} width={90} />
                <Tooltip
                  formatter={(value) => formatCurrency(Number(value))}
                  cursor={{ fill: 'color-mix(in srgb, var(--color-primary), transparent 88%)' }}
                  contentStyle={{ borderRadius: 14 }}
                />
                <Bar dataKey="total" fill="var(--color-primary)" radius={[8, 8, 0, 0]} maxBarSize={42} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </article>

      <article className="glass-panel p-4 sm:p-5 xl:col-span-2">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-primary">Evolução mensal</h2>
          <p className="text-sm text-secondary">Linha de tendência dos gastos.</p>
        </div>
        <div className="h-80">
          {!hasData ? (
            <EmptyChartState />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickFormatter={(value) => formatCurrency(Number(value))} tickLine={false} axisLine={false} width={90} />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} contentStyle={{ borderRadius: 14 }} />
                <Line type="monotone" dataKey="total" stroke="var(--color-secondary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--color-secondary)' }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </article>
    </section>
  );
}
