import React from "react";
import { useStore } from "@/lib/store/StoreContext";
import { MapPin, CalendarDays, Users, Wallet } from "lucide-react";

export function Locations() {
  const { state, t } = useStore();

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t("nav.locations")}</h1>
        <p className="text-sm text-slate-500 mt-1 font-medium">Manage venues and track location-based performance</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {state.locations.map(loc => {
          const locEvents = state.events.filter((e: any) => e.locationId === loc.id);
          const upcomingEvents = locEvents.filter(e => e.date > "2026-09-18").length;
          const pastEvents = locEvents.length - upcomingEvents;
          
          const locAssignments = state.assignments.filter((a: any) => locEvents.some((e: any) => e.id === a.eventId));
          const locAttendance = state.attendance.filter((att: any) => locAssignments.some((a: any) => a.id === att.assignmentId));
          const locCost = locAttendance.reduce((acc: number, att: any) => acc + att.earned, 0); 
          const staffDays = locAttendance.filter((a: any) => a.status !== 'Absent').length;

          return (
            <div key={loc.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
              <div className="p-6 md:p-8 border-b border-slate-100 flex items-center justify-between bg-gradient-to-br from-white to-slate-50/80">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-sm">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900">{loc.name}</h2>
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md mt-1 inline-block">{loc.type}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6 md:p-8">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5 mb-1"><CalendarDays size={14}/> Upcoming</p>
                    <p className="text-xl font-extrabold text-slate-900">{upcomingEvents}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5 mb-1"><CalendarDays size={14}/> Past Events</p>
                    <p className="text-xl font-extrabold text-slate-900">{pastEvents}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 rounded-2xl bg-white border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500"><Users size={20}/></div>
                      <span className="font-bold text-slate-700">Staff Work Days</span>
                    </div>
                    <span className="font-extrabold text-xl text-slate-900">{staffDays}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600"><Wallet size={20}/></div>
                      <span className="font-bold text-emerald-800">Total Labour Cost</span>
                    </div>
                    <span className="font-extrabold text-xl text-emerald-700">₹{locCost.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
