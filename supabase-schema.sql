CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  description VARCHAR(255) NOT NULL,
  amount NUMERIC(10,2) NOT NULL CHECK (amount > 0),
  category VARCHAR(100) NOT NULL CHECK (
    category IN (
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
      'Outros'
    )
  ),
  payment_method VARCHAR(50) NOT NULL DEFAULT 'Pix' CHECK (
    payment_method IN (
      'Pix',
      'Dinheiro',
      'Cartão de débito',
      'Cartão de crédito',
      'Boleto',
      'Transferência',
      'Outro'
    )
  ),
  expense_date DATE NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS expenses_expense_date_idx ON expenses (expense_date DESC);
CREATE INDEX IF NOT EXISTS expenses_category_idx ON expenses (category);
CREATE INDEX IF NOT EXISTS expenses_payment_method_idx ON expenses (payment_method);

ALTER TABLE expenses DROP CONSTRAINT IF EXISTS expenses_category_check;
ALTER TABLE expenses ADD CONSTRAINT expenses_category_check CHECK (
  category IN (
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
    'Outros'
  )
);

ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read expenses" ON expenses;
DROP POLICY IF EXISTS "Allow public insert expenses" ON expenses;
DROP POLICY IF EXISTS "Allow public update expenses" ON expenses;
DROP POLICY IF EXISTS "Allow public delete expenses" ON expenses;

CREATE POLICY "Allow public read expenses"
ON expenses FOR SELECT
TO anon
USING (true);

CREATE POLICY "Allow public insert expenses"
ON expenses FOR INSERT
TO anon
WITH CHECK (true);

CREATE POLICY "Allow public update expenses"
ON expenses FOR UPDATE
TO anon
USING (true)
WITH CHECK (true);

CREATE POLICY "Allow public delete expenses"
ON expenses FOR DELETE
TO anon
USING (true);

CREATE TABLE IF NOT EXISTS salaries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  month INTEGER NOT NULL CHECK (month BETWEEN 0 AND 11),
  year INTEGER NOT NULL CHECK (year >= 2000),
  amount NUMERIC(10,2) NOT NULL CHECK (amount > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (year, month)
);

CREATE INDEX IF NOT EXISTS salaries_year_month_idx ON salaries (year, month);

ALTER TABLE salaries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read salaries" ON salaries;
DROP POLICY IF EXISTS "Allow public insert salaries" ON salaries;
DROP POLICY IF EXISTS "Allow public update salaries" ON salaries;
DROP POLICY IF EXISTS "Allow public delete salaries" ON salaries;

CREATE POLICY "Allow public read salaries"
ON salaries FOR SELECT
TO anon
USING (true);

CREATE POLICY "Allow public insert salaries"
ON salaries FOR INSERT
TO anon
WITH CHECK (true);

CREATE POLICY "Allow public update salaries"
ON salaries FOR UPDATE
TO anon
USING (true)
WITH CHECK (true);

CREATE POLICY "Allow public delete salaries"
ON salaries FOR DELETE
TO anon
USING (true);

-- Para produção com login, substitua essas políticas públicas por user_id + auth.uid().
