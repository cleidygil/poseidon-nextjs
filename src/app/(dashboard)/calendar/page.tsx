import CalendarComponent from "@/components/calendar/calendar";
import { Calendar1Icon, CalendarIcon } from "lucide-react";

const CalendarPage = () => {
  return (
    <div>
      <div className="flex items-center mb-4 space-x-2">
        <CalendarIcon className="h-5 w-5 text-gray-500 " />
        <span className="text-lg text-gray-600">Calendario</span>
      </div>
      <div className="border-t-2 border-gray-200">
        <CalendarComponent />
      </div>
    </div>
  );
};

export default CalendarPage;
