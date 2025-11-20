export interface Product {
  id: number;
  name: string;
  category: string;
  brand: string;
  price: number;
  warrantyMonths: number;
  stock: number;
  reorderLevel: number;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: 'active' | 'blocked';
  totalPurchases: number;
}

export interface Installment {
  id: number;
  customerId: number;
  customerName: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  invoiceId: number;
}

export interface FinancialRecord {
  id: number;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  date: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  INVENTORY = 'INVENTORY',
  SALES = 'SALES',
  INSTALLMENTS = 'INSTALLMENTS',
  FINANCE = 'FINANCE',
  AI_ASSISTANT = 'AI_ASSISTANT'
}