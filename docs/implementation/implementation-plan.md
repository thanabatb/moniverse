# Implementation Plan

## Goal

Move from planning to an implementation-ready Next.js and Supabase app with a
clear MVP boundary.

## Phase 1: Project Setup

- Create a Next.js app with TypeScript and App Router
- Configure ESLint and formatting
- Add Supabase client setup
- Add environment variable templates
- Establish base folder structure

## Phase 2: Data Layer

- Create database schema for `transactions` and `subscriptions`
- Add indexes and basic constraints
- Create typed data access functions
- Prepare seed data for local development

## Phase 3: MVP Features

- Transaction CRUD
- Monthly dashboard summary
- Yearly summary with estimated withholding
- Subscription list and recurring detection
- Rule-based insights

## Phase 4: Hardening

- Add form validation
- Add empty states and loading states
- Add tests for summary and rule logic
- Review schema for future `user_id` support

## Suggested App Structure

```txt
app/
  page.tsx
  transactions/
  subscriptions/
  insights/
components/
  dashboard/
  forms/
  transactions/
lib/
  supabase/
  finance/
  subscriptions/
  validations/
types/
```

## Recommended First Build Order

1. Create schema and local seed data.
2. Build transaction create and list flows.
3. Add monthly summary calculations.
4. Add recurring subscription detection.
5. Add yearly tax estimation.
6. Add insights page.

## Non-Goals For The First Iteration

- Bank sync
- Push notifications
- Mobile app
- Heavy AI automation
