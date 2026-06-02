import { supabase } from './supabase';
import type { Expense, ExpenseInput } from '../types/expense';

const STORAGE_KEY = 'financeboard-expenses';

const mockExpenses: Expense[] = [
  {
    id: 'mock-1',
    description: 'Internet residencial',
    amount: 99.9,
    category: 'Internet',
    payment_method: 'Pix',
    expense_date: '2026-05-10',
    notes: 'Plano fibra',
    created_at: '2026-05-10T12:00:00Z',
  },
  {
    id: 'mock-2',
    description: 'Mercado',
    amount: 450,
    category: 'Alimentação',
    payment_method: 'Cartão de débito',
    expense_date: '2026-05-12',
    notes: 'Compras da semana',
    created_at: '2026-05-12T12:00:00Z',
  },
  {
    id: 'mock-3',
    description: 'Uber',
    amount: 80,
    category: 'Transporte',
    payment_method: 'Cartão de crédito',
    expense_date: '2026-05-18',
    created_at: '2026-05-18T12:00:00Z',
  },
  {
    id: 'mock-4',
    description: 'Faculdade',
    amount: 700,
    category: 'Faculdade',
    payment_method: 'Boleto',
    expense_date: '2026-05-05',
    created_at: '2026-05-05T12:00:00Z',
  },
  {
    id: 'mock-5',
    description: 'Plano de saúde',
    amount: 320,
    category: 'Saúde',
    payment_method: 'Cartão de crédito',
    expense_date: '2026-06-08',
    created_at: '2026-06-08T12:00:00Z',
  },
  {
    id: 'mock-6',
    description: 'Cinema',
    amount: 92,
    category: 'Lazer',
    payment_method: 'Pix',
    expense_date: '2026-08-15',
    notes: 'Fim de semana',
    created_at: '2026-08-15T12:00:00Z',
  },
];

function loadLocalExpenses() {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockExpenses));
    return mockExpenses;
  }

  try {
    return normalizeExpenses(JSON.parse(stored) as Expense[]);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockExpenses));
    return mockExpenses;
  }
}

function saveLocalExpenses(expenses: Expense[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function createLocalExpense(input: ExpenseInput): Expense {
  return {
    ...input,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };
}

function normalizeExpense(expense: Expense): Expense {
  return {
    ...expense,
    amount: Number(expense.amount),
  };
}

function normalizeExpenses(expenses: Expense[]) {
  return expenses.map(normalizeExpense);
}

export async function getExpenses() {
  if (!supabase) {
    return loadLocalExpenses();
  }

  const { data, error } = await supabase.from('expenses').select('*').order('expense_date', { ascending: false });

  if (error) {
    throw new Error(`Erro ao buscar despesas no Supabase: ${error.message}`);
  }

  return normalizeExpenses(data ?? []);
}

export async function addExpense(input: ExpenseInput) {
  if (!supabase) {
    const expenses = loadLocalExpenses();
    const expense = createLocalExpense(input);
    saveLocalExpenses([expense, ...expenses]);
    return expense;
  }

  const { data, error } = await supabase.from('expenses').insert(input).select().single();
  if (error) throw error;
  return normalizeExpense(data);
}

export async function updateExpense(id: string, input: ExpenseInput) {
  if (!supabase) {
    const expenses = loadLocalExpenses();
    const updated = expenses.map((expense) => (expense.id === id ? { ...expense, ...input } : expense));
    saveLocalExpenses(updated);
    return updated.find((expense) => expense.id === id)!;
  }

  const { data, error } = await supabase.from('expenses').update(input).eq('id', id).select().single();
  if (error) throw error;
  return normalizeExpense(data);
}

export async function deleteExpense(id: string) {
  if (!supabase) {
    saveLocalExpenses(loadLocalExpenses().filter((expense) => expense.id !== id));
    return;
  }

  const { error } = await supabase.from('expenses').delete().eq('id', id);
  if (error) throw error;
}

export async function getExpensesByMonth(monthIndex: number) {
  const expenses = await getExpenses();
  return expenses.filter((expense) => new Date(`${expense.expense_date}T00:00:00`).getMonth() === monthIndex);
}

export async function getExpensesByCategory(category: string) {
  const expenses = await getExpenses();
  return expenses.filter((expense) => expense.category === category);
}
