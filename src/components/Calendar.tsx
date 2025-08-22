import React from 'react';
import FullCalendar, { EventClickArg } from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

interface CalendarProps {
  initialEvents: any[];
  handleDateClick: (arg: EventClickArg) => void;
}

const Calendar: React.FC<CalendarProps> = ({ initialEvents, handleDateClick }) => {
  return (
    <FullCalendar
      plugins={[dayGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      events={initialEvents}
      dateClick={handleDateClick}
      aria-labelledby="calendar"
    />
  );
};

export default Calendar;
