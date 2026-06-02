import { Save, X } from 'lucide-react';
import { useState } from 'react';
import type { Expense, ExpenseInput } from '../types/expense';
import { formatCurrencyInput, parseCurrencyInput, sanitizeCurrencyInput } from '../utils/currencyInput';
import { CustomDatePicker } from './ui/CustomDatePicker';
import { CustomSelect } from './ui/CustomSelect';

const categories = [
  'Alimentação',
  'Transporte',
  'Casa',
  'Faculdade',
  'Internet',
  'Lazer',
  'Saúde',
  'Assinaturas',
  'Investimentos',
  'Empréstimos',
  'Outros',
];

const paymentMethods = ['Pix', 'Dinheiro', 'Cartão de débito', 'Cartão de crédito', 'Boleto', 'Transferência', 'Outro'];
const categoryOptions = categories.map((category) => ({ label: category, value: category }));
const paymentMethodOptions = paymentMethods.map((method) => ({ label: method, value: method }));

type Props = {
  editingExpense: Expense | null;
  onCancel: () => void;
  onSubmit: (input: ExpenseInput) => Promise<void>;
};

const initialForm: ExpenseInput = {
  description: '',
  amount: 30,
  category: 'Alimentação',
  payment_method: 'Pix',
  expense_date: new Date().toISOString().slice(0, 10),
  notes: '',
};

export function ExpenseForm({ editingExpense, onCancel, onSubmit }: Props) {
  const startingForm: ExpenseInput = editingExpense
    ? {
        description: editingExpense.description,
        amount: editingExpense.amount,
        category: editingExpense.category,
        payment_method: editingExpense.payment_method,
        expense_date: editingExpense.expense_date,
        notes: editingExpense.notes ?? '',
      }
    : initialForm;
  const [form, setForm] = useState<ExpenseInput>(startingForm);
  const [amountText, setAmountText] = useState(formatCurrencyInput(startingForm.amount));
  const [amountError, setAmountError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  function clearForm() {
    setForm({
      ...initialForm,
      description: '',
      amount: 0,
      expense_date: form.expense_date,
      notes: '',
    });
    setAmountText('');
    setAmountError('');
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsedAmount = parseCurrencyInput(amountText);

    if (parsedAmount <= 0) {
      setAmountError('Informe um valor maior que zero.');
      return;
    }

    setAmountError('');
    setIsSaving(true);

    try {
      await onSubmit({ ...form, amount: parsedAmount, notes: form.notes?.trim() || undefined });
      clearForm();
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel relative z-40 overflow-visible p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-primary">{editingExpense ? 'Editar gasto' : 'Novo gasto'}</h2>
          <p className="text-sm text-secondary">O mês é calculado automaticamente pela data.</p>
        </div>
        {editingExpense && (
          <button
            type="button"
            onClick={() => {
              clearForm();
              onCancel();
            }}
            className="glass-button-secondary inline-flex h-10 items-center gap-2 px-3 text-sm font-medium"
          >
            <X size={16} />
            Cancelar
          </button>
        )}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <label className="grid gap-2 text-sm font-medium text-secondary">
          Descrição
          <input
            required
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            className="glass-input h-11 px-3 outline-none"
            placeholder="Internet"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-secondary">
          Valor
          <div className="glass-input flex h-11 overflow-hidden">
            <span className="grid w-12 place-items-center border-r glass-divider text-sm font-semibold text-secondary">
              R$
            </span>
            <input
              required
              aria-invalid={Boolean(amountError)}
              aria-describedby={amountError ? 'expense-amount-error' : undefined}
              inputMode="decimal"
              type="text"
              value={amountText}
              onBlur={() => setAmountText(formatCurrencyInput(parseCurrencyInput(amountText)))}
              onChange={(event) => {
                const nextAmountText = sanitizeCurrencyInput(event.target.value);
                setAmountText(nextAmountText);
                if (amountError) setAmountError('');
                setForm({ ...form, amount: parseCurrencyInput(nextAmountText) });
              }}
              className="min-w-0 flex-1 bg-transparent px-3 outline-none"
              placeholder="99,90"
            />
          </div>
          {amountError && (
            <span id="expense-amount-error" className="text-xs font-medium text-danger">
              {amountError}
            </span>
          )}
        </label>
        <CustomSelect label="Categoria" value={form.category} options={categoryOptions} onChange={(category) => setForm({ ...form, category })} />
        <CustomSelect
          label="Forma de pagamento"
          value={form.payment_method}
          options={paymentMethodOptions}
          onChange={(payment_method) => setForm({ ...form, payment_method })}
        />
        <CustomDatePicker label="Data do gasto" value={form.expense_date} onChange={(expense_date) => setForm({ ...form, expense_date })} />
        <label className="grid gap-2 text-sm font-medium text-secondary">
          Observação
          <input
            value={form.notes ?? ''}
            onChange={(event) => setForm({ ...form, notes: event.target.value })}
            className="glass-input h-11 px-3 outline-none"
            placeholder="Opcional"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={isSaving}
        className="glass-button-primary mt-5 inline-flex h-11 items-center gap-2 px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70"
      >
        <Save size={17} />
        {isSaving ? 'Salvando...' : editingExpense ? 'Salvar alterações' : 'Adicionar gasto'}
      </button>
    </form>
  );
}
