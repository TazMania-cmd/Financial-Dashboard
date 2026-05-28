export type Salary = {
  id: string;
  month: number;
  year: number;
  amount: number;
  created_at?: string;
  updated_at?: string;
};

export type SalaryInput = Omit<Salary, 'id' | 'created_at' | 'updated_at'>;
