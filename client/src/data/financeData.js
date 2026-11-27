export const initialTransactions = [
  { id: 't1', name: 'Monthly salary', category: 'Salary', date: '2025-03-01', amount: 125000, type: 'income', note: 'Acme Technologies' },
  { id: 't2', name: 'Apartment rent', category: 'Housing', date: '2025-03-02', amount: 28000, type: 'expense', note: 'Monthly rent' },
  { id: 't3', name: 'BigBasket groceries', category: 'Groceries', date: '2025-03-04', amount: 4260, type: 'expense', note: 'Weekly shop' },
  { id: 't4', name: 'Netflix subscription', category: 'Entertainment', date: '2025-03-05', amount: 649, type: 'expense', note: 'Monthly subscription' },
  { id: 't5', name: 'Freelance project', category: 'Freelance', date: '2025-03-06', amount: 18500, type: 'income', note: 'Brand identity project' },
  { id: 't6', name: 'Uber rides', category: 'Transport', date: '2025-03-07', amount: 1830, type: 'expense', note: 'Local travel' },
  { id: 't7', name: 'Dinner at Sora', category: 'Dining', date: '2025-03-08', amount: 3240, type: 'expense', note: 'Weekend dinner' },
  { id: 't8', name: 'Electricity bill', category: 'Utilities', date: '2025-03-09', amount: 2180, type: 'expense', note: 'BESCOM' },
  { id: 't9', name: 'Mutual fund SIP', category: 'Investments', date: '2025-03-10', amount: 15000, type: 'expense', note: 'Monthly investment' },
  { id: 't10', name: 'Pharmacy', category: 'Healthcare', date: '2025-03-11', amount: 980, type: 'expense', note: 'Wellness pharmacy' },
  { id: 't11', name: 'Coffee & Co.', category: 'Dining', date: '2025-03-12', amount: 560, type: 'expense', note: 'Coffee with a friend' },
  { id: 't12', name: 'Mobile recharge', category: 'Utilities', date: '2025-03-13', amount: 799, type: 'expense', note: 'Monthly plan' },
]

export const monthlySpending = [
  { month: 'Oct', income: 112000, expenses: 68400 },
  { month: 'Nov', income: 125000, expenses: 73200 },
  { month: 'Dec', income: 139000, expenses: 96200 },
  { month: 'Jan', income: 125000, expenses: 71600 },
  { month: 'Feb', income: 143500, expenses: 80400 },
  { month: 'Mar', income: 143500, expenses: 57698 },
]

export const initialBudgets = [
  { category: 'Housing', limit: 30000, spent: 28000, color: '#10b981' },
  { category: 'Groceries', limit: 10000, spent: 7260, color: '#7c8cf8' },
  { category: 'Dining', limit: 8000, spent: 6840, color: '#f5a64a' },
  { category: 'Transport', limit: 6000, spent: 3830, color: '#44b8b0' },
  { category: 'Entertainment', limit: 5000, spent: 3649, color: '#df7c91' },
  { category: 'Utilities', limit: 5000, spent: 2979, color: '#7ba6de' },
]

export const expenseCategories = ['Housing', 'Groceries', 'Dining', 'Transport', 'Entertainment', 'Utilities', 'Healthcare', 'Investments', 'Shopping', 'Other']

export const categoryColors = {
  Housing: '#10b981',
  Groceries: '#7c8cf8',
  Dining: '#f5a64a',
  Transport: '#44b8b0',
  Entertainment: '#df7c91',
  Utilities: '#7ba6de',
  Healthcare: '#a985df',
  Investments: '#4d91c9',
  Shopping: '#e89168',
  Other: '#94a3b8',
}
