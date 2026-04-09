# Database Design

## Core Tables

### `transactions`

- `id` uuid primary key
- `date` date not null
- `type` text check in (`income`, `expense`)
- `amount` numeric not null
- `category` text not null
- `name` text not null
- `note` text nullable
- `created_at` timestamp with time zone default now()
- `updated_at` timestamp with time zone default now()

### `subscriptions`

- `id` uuid primary key
- `name` text not null
- `monthly_cost` numeric not null
- `annual_cost` numeric nullable
- `current_plan` text check in (`monthly`, `annual`)
- `renewal_date` date nullable
- `is_essential` boolean default false
- `source_transaction_name` text nullable
- `created_at` timestamp with time zone default now()
- `updated_at` timestamp with time zone default now()

## Recommended Additions For Implementation

To support rule detection cleanly, add these fields during schema design:

### `transactions`

- `is_recurring_candidate` boolean default false
- `subscription_id` uuid nullable
- `withholding_rate` numeric default 0

### `subscriptions`

- `is_active` boolean default true
- `last_detected_at` timestamp with time zone nullable

## Relationships

- A transaction may optionally belong to one subscription.
- A subscription may be derived from multiple recurring transactions over time.

## Notes

- Store money as `numeric`, not floating-point.
- Add indexes on `date`, `type`, `category`, and `subscription_id`.
- If authentication is added later, include `user_id` on every business table.
