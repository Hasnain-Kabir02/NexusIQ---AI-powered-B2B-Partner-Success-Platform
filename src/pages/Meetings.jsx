import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock, Users } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Helper to compute dynamic dates relative to the current week's Sunday
const getDynamicDate = (dayOffset) => {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 is Sunday, 1 is Monday, etc.
  const sunday = new Date(today);
  sunday.setDate(today.getDate() - dayOfWeek);
  
  const targetDate = new Date(sunday);
  targetDate.setDate(sunday.getDate() + dayOffset);
  
  const year = targetDate.getFullYear();
  const month = String(targetDate.getMonth() + 1).padStart(2, '0');
  const day = String(targetDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const MEETINGS = [
  {
    id: 'm1',
    title: 'BrightPath QBR',
    partner: 'BrightPath Solutions',
    date: getDynamicDate(3), // Wednesday of this week
    startTime: '10:00',
    endTime: '11:00',
    type: 'QBR',
    color: '#4F8EF7',
    attendees: ['AK', 'JS', 'OT'],
    notes: 'Review Q1 performance, set Q2 targets, discuss co-marketing opportunities.',
  },
  {
    id: 'm2',
    title: 'Apex Cloud Monthly Sync',
    partner: 'Apex Cloud Alliance',
    date: getDynamicDate(3), // Wednesday of this week
    startTime: '14:00',
    endTime: '14:30',
    type: 'Check-in',
    color: '#7C6EF5',
    attendees: ['MG', 'AK'],
    notes: 'Pipeline review and blockers discussion.',
  },
  {
    id: 'm3',
    title: 'TechFlow Solutions Demo',
    partner: 'TechFlow Solutions',
    date: getDynamicDate(5), // Friday of this week
    startTime: '11:00',
    endTime: '12:00',
    type: 'Demo',
    color: '#6A5CE0',
    attendees: ['DL', 'WB'],
    notes: 'Product walkthrough for their new API integration use case.',
  },
  {
    id: 'm4',
    title: 'Synergy Partners Onboarding',
    partner: 'Synergy Partners',
    date: getDynamicDate(8), // Monday of next week
    startTime: '09:00',
    endTime: '10:30',
    type: 'Onboarding',
    color: '#10B981',
    attendees: ['AK', 'MG', 'DL', 'AT'],
    notes: 'Initial platform walkthrough and certification path discussion.',
  },
  {
    id: 'm5',
    title: 'Orbit Digital Strategy Session',
    partner: 'Orbit Digital',
    date: getDynamicDate(10), // Wednesday of next week
    startTime: '15:00',
    endTime: '16:00',
    type: 'QBR',
    color: '#F59E0B',
    attendees: ['MG', 'JS'],
    notes: 'H1 strategic planning, joint go-to-market initiatives.',
  },
  {
    id: 'm6',
    title: 'BlueOcean Check-in',
    partner: 'BlueOcean Consulting',
    date: getDynamicDate(12), // Friday of next week
    startTime: '13:00',
    endTime: '13:30',
    type: 'Check-in',
    color: '#2DD4BF',
    attendees: ['DL'],
    notes: 'Monthly relationship touchpoint.',
  },
];

const getDaysInMonth = (date) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  
  const firstDay = new Date(year, month, 1);
  const startDayOfWeek = firstDay.getDay(); 
  
  const totalDays = new Date(year, month + 1, 0).getDate();
  const prevMonthTotalDays = new Date(year, month, 0).getDate();
  
  const days = [];
  
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    days.push({
      date: new Date(year, month - 1, prevMonthTotalDays - i),
      isCurrentMonth: false,
    });
  }
  
  for (let i = 1; i <= totalDays; i++) {
    days.push({
      date: new Date(year, month, i),
      isCurrentMonth: true,
    });
  }
  
  const remainingCells = 42 - days.length;
  for (let i = 1; i <= remainingCells; i++) {
    days.push({
      date: new Date(year, month + 1, i),
      isCurrentMonth: false,
    });
  }
  
  return days;
};

const formatDateString = (date) => {
  if (!date) return '';
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export default function Meetings() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const handlePrevMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const todayStr = formatDateString(new Date());
  const selectedDateStr = selectedDate ? formatDateString(selectedDate) : null;

  // Generate days in month for grid
  const days = getDaysInMonth(currentMonth);

  // Sort all meetings chronologically
  const sortedAllMeetings = [...MEETINGS].sort((a, b) => {
    const timeA = `${a.date}T${a.startTime}`;
    const timeB = `${b.date}T${b.startTime}`;
    return timeA.localeCompare(timeB);
  });

  // Filter 5 upcoming meetings starting from today
  const upcomingMeetings = sortedAllMeetings
    .filter(m => m.date >= todayStr)
    .slice(0, 5);

  // Find meetings on the selected day
  const selectedDayMeetings = selectedDateStr 
    ? sortedAllMeetings.filter(m => m.date === selectedDateStr)
    : [];

  // Calculate current week range (Sunday to Saturday)
  const today = new Date();
  const sunday = new Date(today);
  sunday.setDate(today.getDate() - today.getDay());
  
  const currentWeekDays = Array.from({ length: 7 }).map((_, idx) => {
    const d = new Date(sunday);
    d.setDate(sunday.getDate() + idx);
    return d;
  });

  // Filter and group current week's meetings
  const weekMeetingsGrouped = currentWeekDays.map(day => {
    const dateStr = formatDateString(day);
    const dayMeetings = sortedAllMeetings.filter(m => m.date === dateStr);
    return {
      day,
      meetings: dayMeetings
    };
  }).filter(group => group.meetings.length > 0);

  const handleSelectUpcoming = (mDate) => {
    const parsedDate = new Date(mDate + 'T00:00:00');
    setSelectedDate(parsedDate);
    setCurrentMonth(parsedDate);
  };

  return (
    <div className="flex h-full overflow-hidden bg-background">
      {/* LEFT PANEL */}
      <div className="w-80 flex-shrink-0 border-r border-border bg-background flex flex-col">
        {/* Mini Calendar */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">
              {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h3>
            <div className="flex items-center gap-1">
              <button 
                onClick={handlePrevMonth}
                className="p-1 text-textMuted hover:text-white rounded-md hover:bg-surfaceHover transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={handleNextMonth}
                className="p-1 text-textMuted hover:text-white rounded-md hover:bg-surfaceHover transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-y-2 text-center text-xs mb-2 text-textMuted font-semibold">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <span key={i} className="w-8 h-8 flex items-center justify-center">{d}</span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-2">
            {days.map((day, idx) => {
              const dayStr = formatDateString(day.date);
              const isTodayVal = dayStr === todayStr;
              const isSelectedVal = selectedDateStr && dayStr === selectedDateStr;
              const hasMeetingVal = MEETINGS.some(m => m.date === dayStr);

              return (
                <div key={idx} className="flex flex-col items-center justify-center relative py-0.5">
                  <button
                    onClick={() => setSelectedDate(day.date)}
                    className={cn(
                      "w-8 h-8 flex items-center justify-center text-xs font-medium transition-colors",
                      !day.isCurrentMonth && "text-textMuted/30",
                      day.isCurrentMonth && "text-text",
                      isTodayVal && "bg-primary text-white font-bold rounded-xl shadow-glow",
                      isSelectedVal && !isTodayVal && "bg-surfaceBright text-text rounded-xl",
                      !isTodayVal && !isSelectedVal && "hover:bg-surfaceHover/50 rounded-xl"
                    )}
                  >
                    {day.date.getDate()}
                  </button>
                  {hasMeetingVal && (
                    <span className="absolute bottom-0.5 w-1 h-1 bg-teal rounded-full" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Meetings List */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col min-h-0">
          <h4 className="text-xs font-semibold text-textMuted uppercase tracking-wider mb-4">Upcoming</h4>
          <div className="space-y-3 flex-1 overflow-y-auto">
            {upcomingMeetings.length > 0 ? (
              upcomingMeetings.map(m => (
                <div
                  key={m.id}
                  onClick={() => handleSelectUpcoming(m.date)}
                  className="flex flex-col p-3 bg-surface hover:bg-surfaceHover border border-border rounded-lg cursor-pointer transition-colors relative pl-4"
                >
                  <div 
                    className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg" 
                    style={{ backgroundColor: m.color }}
                  />
                  <span className="text-sm font-semibold text-white truncate">{m.title}</span>
                  <span className="text-xs text-textMuted mt-1">
                    {new Date(m.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {m.startTime}
                  </span>
                  <span className="text-xs text-textMuted truncate mt-0.5">{m.partner}</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-textMuted italic">No upcoming meetings</p>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 bg-background overflow-y-auto p-6">
        {selectedDate ? (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-text">
                {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              </h2>
              <button 
                onClick={() => setSelectedDate(null)}
                className="text-xs font-semibold text-primary hover:underline"
              >
                View Week Overview
              </button>
            </div>

            {selectedDayMeetings.length > 0 ? (
              selectedDayMeetings.map(m => (
                <div 
                  key={m.id} 
                  className="relative bg-surface border border-border rounded-2xl p-5 pl-7 shadow-card hover:shadow-cardHover hover:border-borderBright transition-all duration-200 mb-4"
                >
                  <div 
                    className="absolute left-0 top-0 bottom-0 w-1 rounded-full" 
                    style={{ backgroundColor: m.color }} 
                  />
                  
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h3 className="text-base font-semibold text-text">{m.title}</h3>
                        <span className="bg-surfaceBright border border-border text-textMuted text-[10px] font-semibold uppercase tracking-wider rounded-lg px-2 py-0.5">
                          {m.type}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-textMuted">
                        <span className="flex items-center gap-1.5 text-sm text-textMuted">
                          <Clock className="w-4 h-4 text-textMuted" /> {m.startTime} - {m.endTime}
                        </span>
                        <span className="flex items-center gap-1.5 text-sm text-textMuted">
                          <Users className="w-4 h-4 text-textMuted" /> {m.partner}
                        </span>
                      </div>

                      <p className="text-sm text-textMuted line-clamp-2 mt-2 leading-relaxed">
                        {m.notes}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-3 min-w-[120px]">
                      {/* Attendees Avatars */}
                      <div className="flex -space-x-1.5 overflow-hidden">
                        {m.attendees.slice(0, 3).map((initials, idx) => (
                          <div 
                            key={idx} 
                            className="inline-block h-6 w-6 rounded-lg ring-2 ring-surface bg-primary/20 border border-primary/30 flex items-center justify-center text-[10px] font-bold text-white"
                          >
                            {initials}
                          </div>
                        ))}
                        {m.attendees.length > 3 && (
                          <div className="inline-block h-6 w-6 rounded-lg ring-2 ring-surface bg-surfaceHover border border-border flex items-center justify-center text-[10px] font-bold text-textMuted">
                            +{m.attendees.length - 3}
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2 w-full justify-end">
                        <button className="bg-primary hover:bg-primaryHover text-white text-xs font-semibold rounded-lg px-3 py-1.5 shadow-glow hover:shadow-none transition-colors">
                          Join Meeting
                        </button>
                        <button className="bg-surfaceBright hover:bg-surfaceHover border border-border text-text text-xs font-semibold rounded-lg px-3 py-1.5 transition-colors">
                          View Notes
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <CalendarIcon className="w-12 h-12 text-textMuted mb-4 opacity-50" />
                <h3 className="text-lg font-semibold text-white mb-2">No meetings on this day</h3>
                <button className="px-4 py-2 bg-primary hover:bg-primaryHover text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-glow hover:shadow-none mt-4">
                  Schedule Meeting
                </button>
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-text">This Week</h2>
              <p className="text-sm text-textMuted mt-1">Reviewing meetings scheduled for this calendar week.</p>
            </div>

            {weekMeetingsGrouped.length > 0 ? (
              <div className="space-y-8">
                {weekMeetingsGrouped.map((group, idx) => (
                  <div key={idx} className="space-y-4">
                    <h3 className="text-sm font-bold text-text uppercase tracking-wider border-b border-border pb-1.5">
                      {group.day.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                    </h3>
                    
                    <div className="space-y-3">
                      {group.meetings.map(m => (
                        <div 
                          key={m.id} 
                          className="relative bg-surface border border-border rounded-2xl p-5 pl-7 shadow-card hover:shadow-cardHover hover:border-borderBright transition-all duration-200"
                        >
                          <div 
                            className="absolute left-0 top-0 bottom-0 w-1 rounded-full" 
                            style={{ backgroundColor: m.color }} 
                          />
                          
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                            <div className="space-y-2">
                              <div className="flex items-center gap-3">
                                <h4 className="text-base font-semibold text-text">{m.title}</h4>
                                <span className="bg-surfaceBright border border-border text-textMuted text-[10px] font-semibold uppercase tracking-wider rounded-lg px-2 py-0.5">
                                  {m.type}
                                </span>
                              </div>
                              
                              <div className="flex flex-wrap gap-4 text-sm text-textMuted">
                                <span className="flex items-center gap-1.5 text-sm text-textMuted">
                                  <Clock className="w-4 h-4 text-textMuted" /> {m.startTime} - {m.endTime}
                                </span>
                                <span className="flex items-center gap-1.5 text-sm text-textMuted">
                                  <Users className="w-4 h-4 text-textMuted" /> {m.partner}
                                </span>
                              </div>

                              <p className="text-sm text-textMuted line-clamp-2 mt-2 leading-relaxed">
                                {m.notes}
                              </p>
                            </div>

                            <div className="flex flex-col items-end gap-3 min-w-[120px]">
                              {/* Attendees Avatars */}
                              <div className="flex -space-x-1.5 overflow-hidden">
                                {m.attendees.slice(0, 3).map((initials, idx) => (
                                  <div 
                                    key={idx} 
                                    className="inline-block h-6 w-6 rounded-lg ring-2 ring-surface bg-primary/20 border border-primary/30 flex items-center justify-center text-[10px] font-bold text-white"
                                  >
                                    {initials}
                                  </div>
                                ))}
                                {m.attendees.length > 3 && (
                                  <div className="inline-block h-6 w-6 rounded-lg ring-2 ring-surface bg-surfaceHover border border-border flex items-center justify-center text-[10px] font-bold text-textMuted">
                                    +{m.attendees.length - 3}
                                  </div>
                                )}
                              </div>

                              <div className="flex gap-2 w-full justify-end">
                                <button className="bg-primary hover:bg-primaryHover text-white text-xs font-semibold rounded-lg px-3 py-1.5 shadow-glow hover:shadow-none transition-colors">
                                  Join Meeting
                                </button>
                                <button className="bg-surfaceBright hover:bg-surfaceHover border border-border text-text text-xs font-semibold rounded-lg px-3 py-1.5 transition-colors">
                                  View Notes
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <CalendarIcon className="w-12 h-12 text-textMuted mb-4 opacity-50" />
                <h3 className="text-lg font-semibold text-white mb-2">No meetings scheduled this week</h3>
                <button className="px-4 py-2 bg-primary hover:bg-primaryHover text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-glow hover:shadow-none mt-4">
                  Schedule Meeting
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
