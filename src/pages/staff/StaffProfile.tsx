import React, { useState } from "react";
import { useStore } from "@/lib/store/StoreContext";
import { ArrowLeft, MapPin, Wallet, Calendar, CheckCircle2 } from "lucide-react";

export function StaffProfile({ workerId, onBack }: { workerId: string, onBack: () => void }) {
  const { state, t } = useStore();
  const worker = state.workers.find(w => w.id === workerId);
  const [activeTab, setActiveTab] = useState("Overview");

  if (!worker) return <div>Worker not found</div>;

  const wAssignments = state.assignments.filter(a => a.workerId === worker.id);
  const wAttendance = state.attendance.filter(att => wAssignments.some(a => a.id === att.assignmentId));
  const totalEarned = wAttendance.reduce((acc, att) => acc + att.earned, 0);
  
  const wPayments = state.payments.filter(p => p.workerId === worker.id);
  const totalAdvances = wPayments.filter(p => p.type === "Advance").reduce((acc, p) => acc + p.amount, 0);
  const totalPaid = wPayments.reduce((acc, p) => acc + p.amount, 0);
  const pending = totalEarned - totalPaid;

  const daysWorked = wAttendance.filter(a => a.status === "Full Day").length;
  const halfDays = wAttendance.filter(a => a.status === "Half Day").length;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <button onClick={onBack} className="text-slate-500 hover:text-orange-600 font-semibold flex items-center gap-1 transition-colors">
        <ArrowLeft size={16} /> {t("common.back")}
      </button>
      
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center">
        <div className="w-20 h-20 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center text-3xl font-bold shadow-inner">
          {worker.name.charAt(0)}
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold text-slate-900">{worker.name}</h1>
          <p className="text-slate-500 font-medium mt-1 flex items-center gap-2">
            <span className="text-slate-700 font-semibold">{t(`role.${worker.role.toLowerCase().replace(' ', '')}`)}</span> 
            <span>•</span> {worker.phone} <span>•</span> ₹{worker.defaultRate}/day
          </p>
          <div className="mt-3">
             <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700">
               <CheckCircle2 size={12} className="mr-1" /> {t("staff.active")}
             </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatBox label={t("staff.thisMonthDays")} value={daysWorked + (halfDays * 0.5)} />
        <StatBox label={t("staff.totalEarned")} value={`₹${totalEarned.toLocaleString()}`} />
        <StatBox label={t("payment.advance")} value={`₹${totalAdvances.toLocaleString()}`} color="amber" />
        <StatBox label={t("staff.totalPaid")} value={`₹${totalPaid.toLocaleString()}`} color="emerald" />
        <StatBox label={t("staff.pending")} value={`₹${pending.toLocaleString()}`} color="orange" emphasis />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex gap-1 border-b border-slate-200 px-2 pt-2 bg-slate-50/50">
          {["Overview", "Work History", "Payments"].map(tab => {
            const transKey = tab === "Overview" ? "staff.financialSummary" : (tab === "Work History" ? "staff.workHistory" : "payment.history");
            return (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)} 
                className={`pb-3 px-4 pt-2 font-semibold text-sm transition-all border-b-2 ${activeTab === tab ? 'border-orange-500 text-orange-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
              >
                {t(transKey)}
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {activeTab === "Overview" && (
            <div className="space-y-6">
              <h3 className="font-bold text-lg text-slate-900">{t("staff.locationsWorked")}</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {state.locations.map(loc => {
                  const locEvents = state.events.filter(e => e.locationId === loc.id);
                  const locAsg = wAssignments.filter(a => locEvents.some(e => e.id === a.eventId));
                  const locDays = locAsg.length;
                  if (locDays === 0) return null;
                  return (
                    <div key={loc.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-slate-400" />
                        <span className="font-semibold text-slate-700">{loc.name}</span>
                      </div>
                      <span className="font-bold text-slate-900">{locDays} days</span>
                    </div>
                  );
                })}
                {wAssignments.length === 0 && (
                  <p className="text-slate-500 col-span-full">No location history found.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === "Work History" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-200">
                    <th className="p-4 font-semibold text-slate-500">{t("event.date")}</th>
                    <th className="p-4 font-semibold text-slate-500">Event</th>
                    <th className="p-4 font-semibold text-slate-500">{t("staff.role")}</th>
                    <th className="p-4 font-semibold text-slate-500">{t("attendance.title")}</th>
                    <th className="p-4 font-semibold text-slate-500 text-right">Earned</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {wAttendance.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-slate-500">No work history found.</td></tr>}
                  {wAttendance.map(att => {
                    const asg = wAssignments.find(a => a.id === att.assignmentId);
                    const event = state.events.find(e => e.id === asg?.eventId);
                    return (
                      <tr key={att.id} className="hover:bg-slate-50 transition">
                        <td className="p-4 text-slate-600 font-medium">{event?.date}</td>
                        <td className="p-4 font-semibold text-slate-900">{event?.name}</td>
                        <td className="p-4 text-slate-600">{asg?.role}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${att.status === 'Full Day' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                            {att.status}
                          </span>
                        </td>
                        <td className="p-4 text-right font-bold text-slate-900">₹{att.earned}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "Payments" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-200">
                    <th className="p-4 font-semibold text-slate-500">{t("event.date")}</th>
                    <th className="p-4 font-semibold text-slate-500">{t("payment.type")}</th>
                    <th className="p-4 font-semibold text-slate-500">Method</th>
                    <th className="p-4 font-semibold text-slate-500 text-right">{t("payment.amount")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {wPayments.length === 0 && <tr><td colSpan={4} className="p-8 text-center text-slate-500">No payment history found.</td></tr>}
                  {wPayments.map(p => (
                    <tr key={p.id} className="hover:bg-slate-50 transition">
                      <td className="p-4 text-slate-600 font-medium">{p.date}</td>
                      <td className="p-4 font-semibold text-indigo-600">{t(`payment.${p.type.toLowerCase()}`)}</td>
                      <td className="p-4 text-slate-600">{p.method}</td>
                      <td className="p-4 text-right font-bold text-emerald-600">₹{p.amount.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatBox({ label, value, color = "slate", emphasis = false }: { label: string, value: string | number, color?: string, emphasis?: boolean }) {
  const colors: Record<string, string> = {
    slate: "text-slate-900",
    amber: "text-amber-600",
    emerald: "text-emerald-600",
    orange: "text-orange-600",
  };
  
  return (
    <div className={`p-5 rounded-2xl border ${emphasis ? 'bg-orange-50 border-orange-200 shadow-sm' : 'bg-white border-slate-200'} flex flex-col justify-center`}>
      <p className={`text-xs font-semibold uppercase tracking-wider mb-1 ${emphasis ? 'text-orange-600/70' : 'text-slate-500'}`}>{label}</p>
      <p className={`text-2xl font-extrabold ${colors[color]}`}>{value}</p>
    </div>
  );
}
