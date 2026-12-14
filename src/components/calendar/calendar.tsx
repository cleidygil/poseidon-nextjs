"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import {
  addDays,
  endOfMonth,
  endOfWeek,
  format,
  getDay,
  parse,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { es } from "date-fns/locale/es";
import { fetchAllClientss } from "@/lib/services/clients/clientsServices";
import { Client } from "@/types";
import Loading from "../ui/Loading";

const locales = { es };

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
})

const dayIndexByCode: Record<string, number> = {
  D: 0,
  L: 1,
  Ma: 2,
  Mi: 3,
  J: 4,
  V: 5,
  S: 6,
};

interface CalendarEvent {
  title: string;
  start: Date;
  end: Date;
  allDay: true;
  type: "Facturable";
}

interface VisibleRange {
  start: Date;
  end: Date;
}

function parseServiceDays(value: string | string[] | null | undefined): number[] {
  const codes = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value
          .replace(/^\{|\}$/g, "")
          .split(",")
          .map((day) => day.trim().replace(/^"|"$/g, ""))
      : [];

  return codes
    .map((code) => dayIndexByCode[code])
    .filter((day): day is number => day !== undefined);
}

function getVisibleRange(range: Date[] | VisibleRange): VisibleRange | null {
  if (Array.isArray(range)) {
    if (range.length === 0) return null;
    return { start: range[0], end: range[range.length - 1] };
  }
  return { start: range.start, end: range.end };
}

function getEvents(clients: Client[], range: VisibleRange): CalendarEvent[] {
  const events: CalendarEvent[] = [];
  const serviceDaysByClient = clients.map((client) => ({
    client,
    days: parseServiceDays(client.days_service),
  }));
  const firstDay = startOfDay(range.start);
  const lastDay = startOfDay(range.end);

  for (let date = firstDay; date <= lastDay; date = addDays(date, 1)) {
    for (const { client, days } of serviceDaysByClient) {
      if (days.includes(date.getDay())) {
        events.push({
          title: client.name,
          start: date,
          end: date,
          allDay: true,
          type: "Facturable",
        });
      }
    }
  }

  return events;
}

const eventStyleGetter = (event: CalendarEvent) => ({
  style: {
    backgroundColor: event.type === "Facturable" ? "#4CAF50" : "#3174AD",
    borderRadius: "4px",
    opacity: 0.9,
    color: "white",
    border: "0px",
    display: "block",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
});

export default function CalendarComponent() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [visibleRange, setVisibleRange] = useState<VisibleRange>(() => {
    const today = new Date();
    return {
      start: startOfWeek(startOfMonth(today), { weekStartsOn: 0 }),
      end: endOfWeek(endOfMonth(today), { weekStartsOn: 0 }),
    };
  });

  useEffect(() => {
    let cancelled = false;

    async function loadClients() {
      try {
        const result = await fetchAllClientss();
        if (!cancelled) setClients(result);
      } catch (error) {
        if (!cancelled) {
          setLoadError(
            error instanceof Error ? error.message : "No se pudieron cargar los clientes."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadClients();
    return () => {
      cancelled = true;
    };
  }, []);

  const events = useMemo(
    () => getEvents(clients, visibleRange),
    [clients, visibleRange]
  );

  return (
    <div className="py-2">
      {loading && <Loading />}
      {loadError && <p role="alert">{loadError}</p>}
      <Calendar
        eventPropGetter={eventStyleGetter}
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: "70vh", width: "85vw", padding: 0 }}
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
          event: "Cliente",
        }}
        defaultView="week"
        onRangeChange={(range) => {
          const nextRange = getVisibleRange(range);
          if (nextRange) setVisibleRange(nextRange);
        }}
      />
    </div>
  );
}
