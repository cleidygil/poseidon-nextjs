"use client";

// 1. Importa React y useState (si necesitas manejar el estado, lo cual harás)
import React, { useState } from "react";

// 2. Importa el componente y sus estilos
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "@/components/styles/calendar-custom.css";

// 3. Importa los métodos necesarios de date-fns
import format from "date-fns/format";
import parse from "date-fns/parse";
import { startOfWeek } from "date-fns/startOfWeek";
import { getDay } from "date-fns/getDay";
import { es } from "date-fns/locale/es"; // Importa el idioma español

// ==========================================================
// 4. Configuración del Localizer
// Esto le dice al calendario cómo manejar las fechas y el idioma.
// ==========================================================
const locales = {
  es
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});
const eventStyleGetter = (event: { type: any; }, start: any, end: any, isSelected: any) => {
  let backgroundColor = '#3174AD'; // Color por defecto

  switch (event.type) {
    case 'Facturable':
      backgroundColor = '#4CAF50'; // Verde elegante para lo facturable
      break;
    case 'Interno':
      backgroundColor = '#2196F3'; // Azul para reuniones internas
      break;
    // Puedes añadir más casos (e.g., 'Urgente': '#F44336')
  }

  const style = {
    backgroundColor: backgroundColor,
    borderRadius: '4px', // Esquinas redondeadas para un look moderno
    opacity: 0.9,
    color: 'white',
    border: '0px',
    display: 'block',
    // Opcional: una sombra sutil
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)', 
  };
  
  return {
    style: style,
  };
};

// ==========================================================
// 5. Datos de Prueba (Simulando citas de tu proyecto)
// ==========================================================
const myEventsList = [
  {
    title: "Cita con Cliente A - Facturar 2h",
    start: new Date(2025, 9, 15, 10, 0, 0), // Octubre 15, 10:00 AM
    end: new Date(2025, 9, 15, 12, 0, 0), // Octubre 15, 12:00 PM
    allDay: false,
     type: 'Facturable', // Añade otra categoría
  },
  {
    title: "Reunión de equipo",
    start: new Date(2025, 9, 17), // Todo el día
    end: new Date(2025, 9, 17),
    allDay: true,
     type: 'Interno', // Añade otra categoría
  },
];

// ==========================================================
// 6. Componente Principal
// ==========================================================
export default function CalendarComponent() {
  // Puedes usar useState para manejar los eventos reales de tu base de datos
  const [events, setEvents] = useState(myEventsList);

  return (
    <div className="py-2">
      {/* Es CRÍTICO establecer una altura al contenedor */}
      <Calendar
        eventPropGetter={eventStyleGetter}
        localizer={localizer}
        events={events} // Tus datos de citas
        startAccessor="start" // Propiedad que indica el inicio del evento
        endAccessor="end" // Propiedad que indica el fin del evento
        style={{ height: '70vh', width: '85vw', padding: 0}} // Estilo interno del calendario
        messages={{
          next: "Sig",
          previous: "Ant",
          today: "Hoy",
          month: "Mes",
          week: "Semana",
          day: "Día",
          agenda: "Agenda",
          date: "Fecha",
          time: "Hora",
          event: "Evento",
        }}
        // Opcional: Define la vista inicial que quieres mostrar (ej: 'week' o 'month')
        // defaultView="week"
        onView={() => setEvents(events)}
        // Opcional: Para empezar la semana en lunes (default es domingo)
        // firstDayOfWeek={1}
      />
    </div>
  );
}
