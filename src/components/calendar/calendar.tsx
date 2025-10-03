// 'use client'

// import { useState } from 'react'
// import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday } from 'date-fns'
// import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
// import { useStore } from '@/lib/store'
// import { ReminderModal } from './reminder-modal'

// export function Calendar() {
//   const [currentMonth, setCurrentMonth] = useState(new Date())
//   const [isModalOpen, setIsModalOpen] = useState(false)
//   const [selectedDay, setSelectedDay] = useState<Date | null>(null)
  
//   const { reminders, setSelectedDate } = useStore()

//   const monthStart = startOfMonth(currentMonth)
//   const monthEnd = endOfMonth(currentMonth)
//   const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

//   const nextMonth = () => setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1))
//   const prevMonth = () => setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1))

//   const handleDayClick = (day: Date) => {
//     setSelectedDate(day)
//     setSelectedDay(day)
//     setIsModalOpen(true)
//   }

//   const getRemindersForDay = (day: Date) => {
//     return reminders.filter(reminder => isSameDay(new Date(reminder.date), day))
//   }

//   return (
//     <div className="bg-white rounded-lg shadow-lg p-6">
//       {/* Header del calendario */}
//       <div className="flex items-center justify-between mb-6">
//         <h2 className="text-2xl font-bold text-gray-900">
//           {format(currentMonth, 'MMMM yyyy')}
//         </h2>
//         <div className="flex items-center space-x-4">
//           <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded">
//             <ChevronLeft className="w-5 h-5" />
//           </button>
//           <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded">
//             <ChevronRight className="w-5 h-5" />
//           </button>
//           <button 
//             onClick={() => setIsModalOpen(true)}
//             className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
//           >
//             <Plus className="w-4 h-4" />
//             <span>Nuevo Recordatorio</span>
//           </button>
//         </div>
//       </div>

//       {/* Grid de días */}
//       <div className="grid grid-cols-7 gap-1 mb-4">
//         {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
//           <div key={day} className="text-center font-medium text-gray-500 py-2">
//             {day}
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-7 gap-1">
//         {days.map(day => {
//           const dayReminders = getRemindersForDay(day)
//           return (
//             <div
//               key={day.toISOString()}
//               onClick={() => handleDayClick(day)}
//               className={`
//                 min-h-[100px] p-2 border rounded-lg cursor-pointer transition-colors
//                 ${isToday(day) ? 'bg-blue-50 border-blue-200' : 'border-gray-200 hover:border-blue-300'}
//                 ${isSameDay(day, new Date()) ? 'ring-2 ring-blue-500' : ''}
//               `}
//             >
//               <div className="flex justify-between items-center mb-1">
//                 <span className={`
//                   text-sm font-medium
//                   ${isToday(day) ? 'text-blue-600' : 'text-gray-700'}
//                 `}>
//                   {format(day, 'd')}
//                 </span>
//               </div>
              
//               {/* Recordatorios del día */}
//               <div className="space-y-1">
//                 {dayReminders.slice(0, 3).map(reminder => (
//                   <div
//                     key={reminder.id}
//                     className="text-xs p-1 rounded bg-blue-100 text-blue-800 truncate"
//                   >
//                     {reminder.title}
//                   </div>
//                 ))}
//                 {dayReminders.length > 3 && (
//                   <div className="text-xs text-gray-500">
//                     +{dayReminders.length - 3} más
//                   </div>
//                 )}
//               </div>
//             </div>
//           )
//         })}
//       </div>

//       {/* Modal para agregar recordatorio */}
//       <ReminderModal 
//         isOpen={isModalOpen}
//         onClose={() => {
//           setIsModalOpen(false)
//           setSelectedDay(null)
//         }}
//         selectedDate={selectedDay}
//       />
//     </div>
//   )
// }
const CalendarComponent = () => {
  return (  <div>
    Calendar
  </div>);
}
 
export default CalendarComponent;