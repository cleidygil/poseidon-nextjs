export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: Date;
}
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: Date;
}
export interface Login {
  id: string;
  username: string;
  email: string;
}
export interface Reminder {
  id: string;
  title: string;
  description: string;
  date: Date;
  clientId?: string;
  completed: boolean;
  notification: boolean;
}

export interface Debt {
  id: string;
  clientId: string;
  amount: number;
  description: string;
  dueDate: Date;
  paid: boolean;
  createdAt: Date;
}

export interface Invoice {
  id: string;
  clientId: string;
  items: InvoiceItem[];
  total: number;
  status: 'pending' | 'paid' | 'overdue';
  dueDate: Date;
  createdAt: Date;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  price: number;
}