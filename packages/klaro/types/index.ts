// Types de base pour l'application Klaro

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface Workspace {
  id: string
  name: string
  description?: string
  members: WorkspaceMember[]
  createdAt: Date
  updatedAt: Date
}

export interface WorkspaceMember {
  id: string
  userId: string
  workspaceId: string
  role: 'owner' | 'admin' | 'member'
  user: User
  joinedAt: Date
}

export interface Account {
  id: string
  name: string
  type: 'checking' | 'savings' | 'credit' | 'investment' | 'cash'
  balance: number
  currency: string
  isShared: boolean
  workspaceId?: string
  userId: string
  bankId?: string
  bankName?: string
  lastSyncAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Transaction {
  id: string
  amount: number
  description: string
  category: TransactionCategory
  subcategory?: string
  date: Date
  accountId: string
  account: Account
  userId: string
  isRecurring: boolean
  recurringPattern?: RecurringPattern
  tags: string[]
  notes?: string
  isSplit: boolean
  splitTransactions?: SplitTransaction[]
  createdAt: Date
  updatedAt: Date
}

export interface SplitTransaction {
  id: string
  transactionId: string
  userId: string
  amount: number
  user: User
}

export interface TransactionCategory {
  id: string
  name: string
  icon: string
  color: string
  type: 'income' | 'expense' | 'transfer'
  parentId?: string
  children?: TransactionCategory[]
}

export interface RecurringPattern {
  id: string
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly'
  interval: number
  dayOfMonth?: number
  dayOfWeek?: number
  endDate?: Date
  isActive: boolean
}

export interface Budget {
  id: string
  name: string
  categoryId: string
  category: TransactionCategory
  amount: number
  period: 'monthly' | 'yearly'
  workspaceId?: string
  userId: string
  isShared: boolean
  spent: number
  remaining: number
  startDate: Date
  endDate: Date
  createdAt: Date
  updatedAt: Date
}

export interface SavingsGoal {
  id: string
  name: string
  description?: string
  targetAmount: number
  currentAmount: number
  targetDate?: Date
  category: 'emergency' | 'vacation' | 'purchase' | 'investment' | 'other'
  icon: string
  color: string
  isShared: boolean
  workspaceId?: string
  userId: string
  contributors: SavingsGoalContributor[]
  createdAt: Date
  updatedAt: Date
}

export interface SavingsGoalContributor {
  id: string
  goalId: string
  userId: string
  amount: number
  user: User
  contributedAt: Date
}

export interface Bill {
  id: string
  name: string
  description?: string
  amount: number
  dueDate: Date
  frequency: 'monthly' | 'quarterly' | 'yearly' | 'one-time'
  category: string
  isPaid: boolean
  paidAt?: Date
  workspaceId?: string
  userId: string
  isShared: boolean
  reminderDays: number[]
  createdAt: Date
  updatedAt: Date
}

export interface Notification {
  id: string
  type: 'bill_reminder' | 'budget_alert' | 'goal_milestone' | 'transaction' | 'workspace_invite'
  title: string
  message: string
  userId: string
  isRead: boolean
  data?: Record<string, any>
  createdAt: Date
}

export interface BankConnection {
  id: string
  userId: string
  bankName: string
  accountId: string
  isActive: boolean
  lastSyncAt?: Date
  syncError?: string
  createdAt: Date
}

// Types pour les statistiques et analyses
export interface FinancialSummary {
  totalBalance: number
  monthlyIncome: number
  monthlyExpenses: number
  netCashFlow: number
  topCategories: CategorySpending[]
  upcomingBills: Bill[]
  savingsProgress: SavingsGoalProgress[]
}

export interface CategorySpending {
  category: TransactionCategory
  amount: number
  percentage: number
  trend: 'up' | 'down' | 'stable'
}

export interface SavingsGoalProgress {
  goal: SavingsGoal
  progress: number
  daysRemaining?: number
  monthlyTarget?: number
}

// Types pour les filtres et recherches
export interface TransactionFilters {
  dateRange?: {
    start: Date
    end: Date
  }
  categories?: string[]
  accounts?: string[]
  amountRange?: {
    min: number
    max: number
  }
  search?: string
}

export interface DashboardFilters {
  period: 'week' | 'month' | 'quarter' | 'year'
  accounts?: string[]
  categories?: string[]
}

// Types pour les API responses
export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Types pour les formulaires
export interface CreateTransactionData {
  amount: number
  description: string
  categoryId: string
  accountId: string
  date: Date
  notes?: string
  tags?: string[]
  isRecurring?: boolean
  recurringPattern?: Partial<RecurringPattern>
}

export interface CreateBudgetData {
  name: string
  categoryId: string
  amount: number
  period: 'monthly' | 'yearly'
  startDate: Date
  endDate: Date
}

export interface CreateSavingsGoalData {
  name: string
  description?: string
  targetAmount: number
  targetDate?: Date
  category: 'emergency' | 'vacation' | 'purchase' | 'investment' | 'other'
  icon: string
  color: string
}

export interface CreateBillData {
  name: string
  description?: string
  amount: number
  dueDate: Date
  frequency: 'monthly' | 'quarterly' | 'yearly' | 'one-time'
  category: string
  reminderDays: number[]
}