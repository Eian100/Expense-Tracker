import { z } from 'zod';

// Categories for expense validation
export const EXPENSE_CATEGORIES = [
  'Food',
  'Transportation', 
  'Shopping',
  'Entertainment',
  'Health',
  'Utilities',
  'Education',
  'Travel',
  'Housing',
  'Other'
];

// Expense form validation schema
export const expenseSchema = z.object({
  name: z.string()
    .min(1, 'Expense name is required')
    .max(100, 'Expense name must be less than 100 characters')
    .trim(),
  amount: z.number()
    .positive('Amount must be positive')
    .max(999999, 'Amount is too large'),
  category: z.enum(EXPENSE_CATEGORIES, {
    required_error: 'Please select a category',
  }),
});

// ExpenseFormData type would be: z.infer<typeof expenseSchema>
