import { supabase } from './supabase';
import type { Salary, SalaryInput } from '../types/salary';

const STORAGE_KEY = 'financeboard-salaries';

function loadLocalSalaries() {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) return [];

  try {
    return (JSON.parse(stored) as Salary[]).map(normalizeSalary);
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
}

function saveLocalSalaries(salaries: Salary[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(salaries));
}

function normalizeSalary(salary: Salary): Salary {
  return {
    ...salary,
    amount: Number(salary.amount),
  };
}

export async function getSalaries() {
  if (!supabase) return loadLocalSalaries();

  const { data, error } = await supabase.from('salaries').select('*').order('year', { ascending: false }).order('month');

  if (error) {
    throw new Error(`Erro ao buscar salários no Supabase: ${error.message}`);
  }

  return (data ?? []).map(normalizeSalary);
}

export async function upsertSalary(input: SalaryInput) {
  if (!supabase) {
    const salaries = loadLocalSalaries();
    const existing = salaries.find((salary) => salary.month === input.month && salary.year === input.year);

    if (existing) {
      const updated = { ...existing, amount: input.amount, updated_at: new Date().toISOString() };
      saveLocalSalaries(salaries.map((salary) => (salary.id === existing.id ? updated : salary)));
      return updated;
    }

    const created: Salary = {
      ...input,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    saveLocalSalaries([created, ...salaries]);
    return created;
  }

  const { data, error } = await supabase
    .from('salaries')
    .upsert(input, { onConflict: 'year,month' })
    .select()
    .single();

  if (error) throw error;
  return normalizeSalary(data);
}
