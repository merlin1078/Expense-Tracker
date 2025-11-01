import React, { createContext, useState, useContext, ReactNode } from 'react';

// --- 1. Define Types ---

export type TransactionType = 'Credit' | 'Debit' | 'Refund';
export type CategoryType = 'Shopping' | 'Travel' | 'Utility' | 'Food' | 'Other';

export interface Transaction {
  id: string;
  date: string; // ISO string or simple YYYY-MM-DD format
  amount: number;
  description: string;
  location: string;
  type: TransactionType;
  category: CategoryType;
}

interface ExpenseContextType {
  transactions: Transaction[];
  addTransaction: (newTransaction: Omit<Transaction, 'id'>) => void;
}

// --- 2. Create Context ---

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

// --- 3. Mock Data for initial view ---

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    date: '2025-10-30',
    amount: 55.50,
    description: 'Groceries at Walmart',
    location: 'Local Store',
    type: 'Debit',
    category: 'Shopping',
  },
  {
    id: '2',
    date: '2025-10-29',
    amount: 1500.00,
    description: 'Monthly Salary Deposit',
    location: 'Bank Transfer',
    type: 'Credit',
    category: 'Other',
  },
  {
    id: '3',
    date: '2025-10-28',
    amount: 15.99,
    description: 'Netflix Subscription',
    location: 'Online',
    type: 'Debit',
    category: 'Utility',
  },
];

// --- 4. Provider Component ---

export const ExpenseProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);

  const addTransaction = (newTransactionData: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...newTransactionData,
      id: Date.now().toString(), // Simple unique ID generation
    };
    // Adds the new transaction to the beginning of the list
    setTransactions(prev => [newTransaction, ...prev]); 
  };

  return (
    <ExpenseContext.Provider value={{ transactions, addTransaction }}>
      {children}
    </ExpenseContext.Provider>
  );
};

// --- 5. Custom Hook ---

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
};