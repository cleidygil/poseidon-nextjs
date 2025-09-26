import { create } from 'zustand'
import { Client, Reminder, Debt, Invoice } from '@/types'

interface AppState {
  // Datos
  clients: Client[]
  reminders: Reminder[]
  debts: Debt[]
  invoices: Invoice[]
  
  // Estado UI
  selectedDate: Date
  isSidebarOpen: boolean
  
  // Actions
  setClients: (clients: Client[]) => void
  addClient: (client: Omit<Client, 'id' | 'createdAt'>) => void
  updateClient: (id: string, client: Partial<Client>) => void
  deleteClient: (id: string) => void
  
  setReminders: (reminders: Reminder[]) => void
  addReminder: (reminder: Omit<Reminder, 'id'>) => void
  updateReminder: (id: string, reminder: Partial<Reminder>) => void
  deleteReminder: (id: string) => void
  
  setSelectedDate: (date: Date) => void
  toggleSidebar: () => void
}

export const useStore = create<AppState>((set, get) => ({
  // Estado inicial
  clients: [],
  reminders: [],
  debts: [],
  invoices: [],
  selectedDate: new Date(),
  isSidebarOpen: true,
  
  // Actions
  setClients: (clients) => set({ clients }),
  
  addClient: (client) => {
    const newClient: Client = {
      ...client,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date()
    }
    set((state) => ({ clients: [...state.clients, newClient] }))
  },
  
  updateClient: (id, updates) => set((state) => ({
    clients: state.clients.map(client => 
      client.id === id ? { ...client, ...updates } : client
    )
  })),
  
  deleteClient: (id) => set((state) => ({
    clients: state.clients.filter(client => client.id !== id)
  })),
  
  setReminders: (reminders) => set({ reminders }),
  
  addReminder: (reminder) => {
    const newReminder: Reminder = {
      ...reminder,
      id: Math.random().toString(36).substr(2, 9)
    }
    set((state) => ({ reminders: [...state.reminders, newReminder] }))
  },
  
  updateReminder: (id, updates) => set((state) => ({
    reminders: state.reminders.map(reminder => 
      reminder.id === id ? { ...reminder, ...updates } : reminder
    )
  })),
  
  deleteReminder: (id) => set((state) => ({
    reminders: state.reminders.filter(reminder => reminder.id !== id)
  })),
  
  setSelectedDate: (date) => set({ selectedDate: date }),
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen }))
}))