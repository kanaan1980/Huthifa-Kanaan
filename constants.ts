import { Product, Customer, Installment, FinancialRecord } from './types';

export const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'تلفزيون ذكي 55 بوصة', category: 'شاشات', brand: 'سامسونج', price: 650, warrantyMonths: 24, stock: 15, reorderLevel: 5 },
  { id: 2, name: 'تكييف انفرتر 1.5 حصان', category: 'تكييف', brand: 'إل جي', price: 800, warrantyMonths: 36, stock: 4, reorderLevel: 5 },
  { id: 3, name: 'ثلاجة 500 لتر', category: 'مطبخ', brand: 'شارب', price: 950, warrantyMonths: 24, stock: 8, reorderLevel: 3 },
  { id: 4, name: 'ميكروويف', category: 'مطبخ', brand: 'باناسونيك', price: 150, warrantyMonths: 12, stock: 25, reorderLevel: 10 },
  { id: 5, name: 'غسالة 9 كجم', category: 'غسيل', brand: 'بوش', price: 550, warrantyMonths: 24, stock: 2, reorderLevel: 4 },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 1, name: 'أحمد علي', email: 'ahmed@example.com', phone: '0501234567', status: 'active', totalPurchases: 1500 },
  { id: 2, name: 'سارة أحمد', email: 'sara@example.com', phone: '0509876543', status: 'active', totalPurchases: 3200 },
  { id: 3, name: 'خالد عمر', email: 'khaled@example.com', phone: '0501112223', status: 'blocked', totalPurchases: 800 },
];

export const MOCK_INSTALLMENTS: Installment[] = [
  { id: 101, customerId: 1, customerName: 'أحمد علي', amount: 150, dueDate: '2023-11-20', status: 'pending', invoiceId: 5001 },
  { id: 102, customerId: 2, customerName: 'سارة أحمد', amount: 300, dueDate: '2023-11-01', status: 'paid', invoiceId: 5002 },
  { id: 103, customerId: 1, customerName: 'أحمد علي', amount: 150, dueDate: '2023-10-20', status: 'overdue', invoiceId: 5001 },
  { id: 104, customerId: 3, customerName: 'خالد عمر', amount: 200, dueDate: '2023-11-25', status: 'pending', invoiceId: 5003 },
];

export const MOCK_FINANCIALS: FinancialRecord[] = [
  { id: 1, type: 'income', category: 'مبيعات', amount: 5000, date: '2023-11-01', description: 'مبيعات يومية' },
  { id: 2, type: 'expense', category: 'إيجار', amount: 2000, date: '2023-11-01', description: 'إيجار المتجر الشهري' },
  { id: 3, type: 'income', category: 'أقساط', amount: 1500, date: '2023-11-02', description: 'أقساط محصلة' },
  { id: 4, type: 'expense', category: 'مرافق', amount: 400, date: '2023-11-05', description: 'فاتورة الكهرباء' },
  { id: 5, type: 'income', category: 'صيانة', amount: 300, date: '2023-11-06', description: 'خدمات إصلاح' },
];