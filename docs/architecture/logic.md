# Business Logic

## Monthly Summary

```txt
income_sum = SUM(income)
expense_sum = SUM(expense)
net = income_sum - expense_sum
withholding = income_sum * 0.03
```

## Yearly Tax

```txt
taxable_income = income - deduction
estimated_tax = progressive_rate(taxable_income)
final_tax = estimated_tax - withholding
```

## Implementation Notes

- Keep tax estimation isolated in its own service so tax rules can evolve.
- Treat withholding as configurable, even if the MVP defaults to 3 percent.
- Compute dashboard summaries on the server to keep client components simple.
