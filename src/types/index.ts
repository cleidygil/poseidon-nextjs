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
  client_id: string;
  client_name?: string;
  description: string;
  since: Date;
  until: Date;
  start_time?: string;
  end_time?: string;
  recurrence?: "none" | "daily" | "weekly" | "monthly" | "yearly";
  status_reminder: boolean;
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
  id: number;
  name: string;
  cost: string;
  description: string
  status_id: number
}

export interface Days {
  id: string,
  name: string,
  acronym: string
}