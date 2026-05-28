export type Expense = {
  id: string;
  description: string;
  amount: number;
  category: string;
  payment_method: string;
  expense_date: string;
  notes?: string;
  created_at?: string;
};

export type ExpenseInput = Omit<Expense, 'id' | 'created_at'>;

export type ExpenseFilters = {
  month: string;
  category: string;
  paymentMethod: string;
  startDate: string;
  endDate: string;
  minAmount: string;
  maxAmount: string;
};
