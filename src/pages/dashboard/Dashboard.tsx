import React from "react";
import { useStore } from "@/lib/store/StoreContext";
import { Users, CalendarDays, Wallet, Clock, ArrowRight } from "lucide-react";

export function Dashboard() {
  const { state, t } = useStore();
  const today = "2026-09-18"; // Mock current date for prototype
  
  const todayEvents = state.events.filter(e => e.date === today);
  const totalRequired = todayEvents.reduce((acc, event) => 
    acc + event.requirements.reduce((reqAcc, req) => reqAcc + req.count, 0), 0);
  
  const todayAssignments = state.assignments.filter(a => todayEvents.some(e => e.id === a.eventId));
  const totalAssigned = todayAssignments.length;
  
  // Pending payments (mock calculated from history up to today)
  const totalEarned = state.attendance.reduce((acc, att) => acc + att.earned, 0);
  const totalPaid = state.payments.reduce((acc, p) => acc + p.amount, 0);
  const pendingPayments = totalEarned - totalPaid;

  const thisMonthPayments = state.payments
    .filter(p => p.date.startsWith("2026-09"))
    .reduce((acc, p) => acc + p.amount, 0);

  const upcomingEvents = state.events.filter(e => e.date > today).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{t("header.greeting")}</p>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t("dashboard.title")}</h1>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        <MetricCard label={t("dashboard.todaysEvents")} value={todayEvents.length} icon={<CalendarDays size={20} />} color="blue" />
        <MetricCard label={t("dashboard.todaysStaff")} value={totalAssigned} icon={<Users size={20} />} color="indigo" />
        <MetricCard label={t("dashboard.thisMonthPayments")} value={`₹${thisMonthPayments.toLocaleString()}`} icon={<Wallet size={20} />} color="emerald" />
        <MetricCard label={t("dashboard.pendingPayments")} value={`₹${pendingPayments.toLocaleString()}`} icon={<Clock size={20} />} color="orange" emphasis />
        <MetricCard label={t("dashboard.upcomingEvents")} value={upcomingEvents} icon={<CalendarDays size={20} />} color="slate" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="space-y-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800">{t("dashboard.todaysEvents")}</h2>
            <button className="text-sm font-semibold text-orange-600 hover:text-orange-700 flex items-center">View All <ArrowRight size={16} className="ml-1" /></button>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            {todayEvents.map(event => {
              const req = event.requirements.reduce((a, r) => a + r.count, 0);
              const assigned = state.assignments.filter(a => a.eventId === event.id).length;
              const loc = state.locations.find(l => l.id === event.locationId)?.name;
              const timingsStr = event.timings.map(tm => t(`timing.${tm.toLowerCase()}`)).join(" + ");

              return (
                <div key={event.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group cursor-pointer">
                  <div className="absolute top-0 left-0 w-1 h-full bg-orange-500 group-hover:w-2 transition-all" />
                  <div className="pl-2">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-orange-700 bg-orange-100 px-2 py-0.5 rounded-full">{event.type}</span>
                      <span className="text-xs font-semibold text-slate-500">{timingsStr}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight mb-1">{event.name}</h3>
                    <p className="text-sm text-slate-500 mb-4 flex items-center"><span className="w-4 h-4 mr-1 opacity-70">📍</span> {loc}</p>
                    
                    <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase font-semibold">{t("dashboard.guests")}</p>
                        <p className="font-bold text-slate-800">{event.guests}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase font-semibold">{t("dashboard.staffRequired")}</p>
                        <p className="font-bold text-slate-800">{req}</p>
                      </div>
                      <div className="col-span-2 mt-1">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="font-semibold text-slate-600">{t("dashboard.staffAssigned")}</span>
                          <span className={`font-bold ${assigned < req ? 'text-orange-600' : 'text-emerald-600'}`}>{assigned} / {req}</span>
                        </div>
                        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${assigned < req ? 'bg-orange-500' : 'bg-emerald-500'}`} 
                            style={{ width: `${Math.min(100, (assigned/req)*100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            
            {todayEvents.length === 0 && (
              <div className="col-span-2 bg-white border border-slate-200 border-dashed rounded-2xl p-12 text-center">
                <p className="text-slate-500 font-medium">No events scheduled for today.</p>
              </div>
            )}
          </div>
        </section>
        
        <section className="space-y-5">
           <h2 className="text-lg font-bold text-slate-800">{t("dashboard.whereAreStaff")}</h2>
           <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
             <div className="space-y-4">
               {state.locations.map(loc => {
                 const locEvents = todayEvents.filter(e => e.locationId === loc.id);
                 const locStaff = todayAssignments.filter(a => locEvents.some(e => e.id === a.eventId)).length;
                 if (locStaff === 0) return null;
                 return (
                   <div key={loc.id} className="flex items-center justify-between pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                     <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                         🏢
                       </div>
                       <div>
                         <p className="font-bold text-slate-900">{loc.name}</p>
                         <p className="text-xs text-slate-500">{locEvents.length} event(s)</p>
                       </div>
                     </div>
                     <div className="text-right">
                       <p className="text-xl font-extrabold text-slate-800">{locStaff}</p>
                       <p className="text-[10px] text-slate-400 font-semibold uppercase">Staff</p>
                     </div>
                   </div>
                 );
               })}
               {todayAssignments.length === 0 && (
                 <p className="text-slate-500 text-center py-4 text-sm">No staff assigned today.</p>
               )}
             </div>
           </div>
        </section>
      </div>
    </div>
  );
}

function MetricCard({ label, value, icon, color, emphasis = false }: { label: string, value: any, icon: any, color: string, emphasis?: boolean }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    indigo: "bg-indigo-50 text-indigo-600",
    emerald: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-600 border-orange-200",
    slate: "bg-slate-100 text-slate-600"
  };
  
  return (
    <div className={`bg-white rounded-2xl p-5 border shadow-sm flex flex-col justify-between ${emphasis ? 'border-orange-300 ring-1 ring-orange-100' : 'border-slate-200'}`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[color as keyof typeof colors]}`}>
          {icon}
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-extrabold text-slate-900 mb-1">{value}</h3>
        <p className="text-xs font-semibold text-slate-500">{label}</p>
      </div>
    </div>
  );
}
