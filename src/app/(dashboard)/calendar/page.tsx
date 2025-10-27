import CalendarComponent from "@/components/calendar/calendar";
import { Calendar1Icon, CalendarIcon, PlusIcon } from "lucide-react";
import Link from "next/link";

const CalendarPage = () => {
  return (
    <div>
      <div className="flex items-center mb-4 space-x-2">
        <CalendarIcon className="h-5 w-5 text-gray-500 " />
        <span className="text-lg text-gray-600">Calendario</span>
      </div>
      <div className="border-t-2 border-gray-200">
        <CalendarComponent />
         <Link
          href="/calendar/add"
          className="rounded-full bg-poseidon text-white p-2 fixed bottom-20 right-4"
        >
          <PlusIcon className="h-8 w-8" />
        </Link>
      </div>
    </div>
  );
};

export default CalendarPage;
