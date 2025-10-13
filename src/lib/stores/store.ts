import { create } from 'zustand'
import { Client, Reminder, Debt, Invoice, Tariff } from '@/types'

interface AppState {
  // Datos
  clients: Client[]
  reminders: Reminder[]
  debts: Debt[]
  invoices: Invoice[]
  tariffs: Tariff[]
  // Estado UI
  selectedDate: Date
  isSidebarOpen: boolean

  // Actions
  //Clients
  setClients: (clients: Client[]) => void

  //Tariff
  setTariff: (tariffs: Tariff[]) => void
  //Reminders
  setReminders: (reminders: Reminder[]) => void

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
  tariffs: [],
  // Actions
  //Clients
  setClients: (clients) => set({ clients }),
  // Tariff
  setTariff: (tariffs) => set({ tariffs }),

  setReminders: (reminders) => set({ reminders }),

  // Other...
  setSelectedDate: (date) => set({ selectedDate: date }),
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen }))
}))