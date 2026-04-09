# Smart Rules

## Detect Recurring

Match transactions with:

- Same or normalized name
- Similar amount
- Activity across at least 3 months

## Annual Cost

```txt
annual_cost = monthly_cost * 12
```

## Annual Suggestion

Suggest annual billing when:

```txt
annual_plan_price < monthly_price * 12
```

## Unnecessary Spending

Flag subscriptions when they are:

- Recurring
- Marked as non-essential

## Renewal Alert

Trigger alert when:

```txt
renewal_date - today < 7 days
```

## Price Increase

Flag potential increase when:

```txt
latest_payment > average_previous_payments
```

## Implementation Strategy

- Start with deterministic rules only.
- Run rule evaluation as reusable server-side functions.
- Save rule outputs when helpful for performance, but derive them first.
