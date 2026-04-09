insert into public.transactions (
  date,
  type,
  amount,
  category,
  name,
  note,
  withholding_rate
) values
  ('2026-04-01', 'income', 4200.00, 'Salary', 'Monthly Salary', 'Primary job income', 0.03),
  ('2026-04-03', 'expense', 950.00, 'Housing', 'Rent', null, 0),
  ('2026-04-06', 'expense', 14.99, 'Entertainment', 'Spotify', null, 0),
  ('2026-03-06', 'expense', 14.99, 'Entertainment', 'Spotify', null, 0),
  ('2026-02-06', 'expense', 14.99, 'Entertainment', 'Spotify', null, 0);
