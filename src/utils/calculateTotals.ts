import type { Expense } from '../types/expense';
import { MONTHS, getMonthIndex } from './getMonthName';

export function calculateTotalByMonth(expenses: Expense[]) {
  return MONTHS.map((month, index) => {
    const monthExpenses = expenses.filter((expense) => getMonthIndex(expense.expense_date) === index);
    const total = monthExpenses.reduce((sum, expense) => sum + expense.amount, 0);

    return {
      month,
      monthIndex: index,
      total,
      count: monthExpenses.length,
    };
  });
}

export function calculateAnnualTotal(expenses: Expense[]) {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0);
}

export function calculateMonthlyAverage(expenses: Expense[]) {
  return calculateAnnualTotal(expenses) / 12;
}

export function getTopCategory(expenses: Expense[]) {
  const totals = expenses.reduce<Record<string, number>>((acc, expense) => {
    acc[expense.category] = (acc[expense.category] ?? 0) + expense.amount;
    return acc;
  }, {});

  return Object.entries(totals).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'Sem dados';
}

export function getHighestMonth(expenses: Expense[]) {
  const monthlyTotals = calculateTotalByMonth(expenses);
  return monthlyTotals.sort((a, b) => b.total - a.total)[0] ?? {
    month: 'Sem dados',
    monthIndex: 0,
    total: 0,
    count: 0,
  };
}

export function calculateTotalByCategory(expenses: Expense[]) {
  const totals = expenses.reduce<Record<string, number>>((acc, expense) => {
    acc[expense.category] = (acc[expense.category] ?? 0) + expense.amount;
    return acc;
  }, {});

  return Object.entries(totals).map(([category, total]) => ({ category, total }));
}
