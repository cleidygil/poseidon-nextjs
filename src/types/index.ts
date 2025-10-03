export interface Client {
  id: number | string
  name: string
  phone: string
  address: string
  status_id: number
  client_type: string
  days_service: string
  tariff_id: number
  created_at: string
  updated_at: string
  user_id: number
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

export interface Tariff {
  id: number | string;
  name: number;
  cost: number;
  description: string
  status_id: string
}

export interface Days{
  id: string,
  name: string,
  acronym: string
}