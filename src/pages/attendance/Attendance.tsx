import React, { useState } from "react";
import { useStore } from "@/lib/store/StoreContext";
import { CalendarDays, MapPin, Clock, CheckCircle2 } from "lucide-react";

export function Attendance() {
  const { state, dispatch, t } = useStore();
  const [selectedEventId, setSelectedEventId] = useState("");
  
  // Only show active events (where staff are assigned)
  const activeEvents = state.events.filter(e => state.assignments.some(a => a.eventId === e.id)).slice(0, 15);
  const event = state.events.find(e => e.id === selectedEventId) || activeEvents[0];
  const assignments = event ? state.assignments.filter(a => a.eventId === event.id) : [];

  const handleStatus = (assignmentId: string, status: string, rate: number) => {
    let earned = 0;
    if (status === "Full Day") earned = rate;
    if (status === "Half Day") earned = rate / 2;
    
    dispatch({
      type: "SET_ATTENDANCE",
      payload: {
        id: `att_${Date.now()}_${assignmentId}`,
        assignmentId,
        status,
        earned
      }
    });
  };

  const timingsStr = event ? event.timings.map((tm: string) => t(`timing.${tm.toLowerCase()}`)).join(" + ") : "";

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t("attendance.title")}</h1>
        <p className="text-sm text-slate-500 mt-1 font-medium">Record staff presence and calculate earnings</p>
      </div>
      
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <label className="font-bold text-slate-700 whitespace-nowrap">Select Event:</label>
        <select 
          value={event?.id || ""} 
          onChange={e => setSelectedEventId(e.target.value)}
          className="w-full border border-slate-200 rounded-xl p-2.5 bg-slate-50 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        >
          {activeEvents.map(e => (
            <option key={e.id} value={e.id}>{e.name} — {e.date}</option>
          ))}
        </select>
      </div>

      {event && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="bg-slate-50/50 p-6 border-b border-slate-200">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-3">{event.name}</h2>
            <div className="flex flex-wrap gap-4 text-sm font-semibold text-slate-600">
              <span className="flex items-center gap-1.5"><CalendarDays size={16} className="text-slate-400" /> {event.date}</span>
              <span className="flex items-center gap-1.5"><Clock size={16} className="text-slate-400" /> {timingsStr}</span>
              <span className="flex items-center gap-1.5"><MapPin size={16} className="text-slate-400" /> {state.locations.find((l: any) => l.id === event.locationId)?.name}</span>
            </div>
          </div>
          
          <div className="divide-y divide-slate-100">
            {assignments.length === 0 && (
               <div className="p-12 text-center text-slate-500 font-medium">
                 No staff assigned to this event yet.
               </div>
            )}
            {assignments.map(a => {
              const worker = state.workers.find((w: any) => w.id === a.workerId);
              const att = state.attendance.find((at: any) => at.assignmentId === a.id);
              const currentStatus = att?.status;
              
              return (
                <div key={a.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center text-lg">
                      {worker?.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-extrabold text-slate-900 text-lg">{worker?.name}</p>
                      <p className="text-sm font-semibold text-slate-500">
                        {t(`role.${a.role.toLowerCase().replace(' ', '')}`)} <span className="mx-1">•</span> Event Rate: <span className="text-slate-700">₹{a.rate}</span>
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap md:flex-nowrap items-center gap-3">
                    <div className="flex bg-slate-100 p-1 rounded-xl w-full md:w-auto">
                      <button 
                        onClick={() => handleStatus(a.id, "Full Day", a.rate)} 
                        className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-all ${currentStatus === "Full Day" ? 'bg-white text-emerald-600 shadow-sm ring-1 ring-emerald-200' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        {t("attendance.present")}
                      </button>
                      <button 
                        onClick={() => handleStatus(a.id, "Half Day", a.rate)}
                        className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-all ${currentStatus === "Half Day" ? 'bg-white text-amber-600 shadow-sm ring-1 ring-amber-200' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        {t("attendance.halfDay")}
                      </button>
                      <button 
                        onClick={() => handleStatus(a.id, "Absent", a.rate)}
                        className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-all ${currentStatus === "Absent" ? 'bg-white text-red-600 shadow-sm ring-1 ring-red-200' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        {t("attendance.absent")}
                      </button>
                    </div>
                    <div className="w-full md:w-24 text-right">
                      {currentStatus ? (
                        <div className="animate-in slide-in-from-right-4 duration-300">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Earned</p>
                          <p className={`font-extrabold text-lg ${currentStatus === 'Absent' ? 'text-slate-400' : 'text-emerald-600'}`}>₹{att?.earned}</p>
                        </div>
                      ) : (
                        <div className="text-sm font-medium text-slate-400 italic">Not marked</div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
