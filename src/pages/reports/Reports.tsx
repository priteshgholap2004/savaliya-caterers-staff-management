import React, { useState } from "react";
import { useStore } from "@/lib/store/StoreContext";
import { MapPin, Calendar, Users, Download, ArrowRight } from "lucide-react";

export function Reports() {
  const { state, t } = useStore();
  const [activeTab, setActiveTab] = useState("Location");

  // Location Stats
  const locationStats = state.locations.map((loc: any) => {
    const locEvents = state.events.filter((e: any) => e.locationId === loc.id);
    const locAssignments = state.assignments.filter((a: any) => locEvents.some((e: any) => e.id === a.eventId));
    
    // Labor cost calculation based on attendance (actually earned) rather than just assigned rate
    const locAttendance = state.attendance.filter((att: any) => locAssignments.some((a: any) => a.id === att.assignmentId));
    const locCost = locAttendance.reduce((acc: number, att: any) => acc + att.earned, 0); 
    
    return { name: loc.name, events: locEvents.length, staffDays: locAttendance.filter((a: any) => a.status !== 'Absent').length, cost: locCost };
  });

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
  
  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t("report.title")}</h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">Business insights, financial summaries, and work history</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-full font-bold text-sm shadow-sm hover:bg-slate-50 transition-colors">
            <Download size={16} /> PDF
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-full font-bold text-sm shadow-sm hover:bg-slate-50 transition-colors">
            <Download size={16} /> Excel
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex gap-2 border-b border-slate-200 px-4 pt-4 bg-slate-50/50 overflow-x-auto hide-scrollbar">
          {["Location", "Monthly History", "Who Worked?"].map(tab => {
            const transKey = tab === "Location" ? "report.location" : (tab === "Monthly History" ? "report.monthly" : "report.whoWorked");
            return (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)} 
                className={`pb-4 px-5 font-bold text-sm transition-all border-b-2 whitespace-nowrap ${activeTab === tab ? 'border-orange-500 text-orange-600' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}
              >
                {t(transKey)}
              </button>
            );
          })}
        </div>

        <div className="p-6 md:p-8">
          {activeTab === "Location" && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="grid gap-6 md:grid-cols-2">
                {locationStats.map(ls => (
                  <div key={ls.name} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-orange-500" />
                    
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
                        <MapPin size={24} />
                      </div>
                      <h3 className="font-extrabold text-xl text-slate-900">{ls.name}</h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                        <span className="text-sm font-semibold text-slate-500 flex items-center gap-2"><Calendar size={16}/> Total Events</span>
                        <span className="font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-lg">{ls.events}</span>
                      </div>
                      <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                        <span className="text-sm font-semibold text-slate-500 flex items-center gap-2"><Users size={16}/> Staff Work Days</span>
                        <span className="font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-lg">{ls.staffDays}</span>
                      </div>
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">{t("report.totalLabourCost")}</span>
                        <span className="font-extrabold text-2xl text-orange-600">₹{ls.cost.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "Monthly History" && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200">
                    <th className="p-5 font-bold text-slate-500 uppercase tracking-wider text-xs">Month (2026)</th>
                    <th className="p-5 font-bold text-slate-500 uppercase tracking-wider text-xs text-right">{t("report.totalEvents")}</th>
                    <th className="p-5 font-bold text-slate-500 uppercase tracking-wider text-xs text-right">Worked Days</th>
                    <th className="p-5 font-bold text-slate-500 uppercase tracking-wider text-xs text-right">Earnings</th>
                    <th className="p-5 font-bold text-slate-500 uppercase tracking-wider text-xs text-right">Paid</th>
                    <th className="p-5 font-bold text-slate-500 uppercase tracking-wider text-xs text-right">Pending</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {months.map((m, i) => {
                    const mEvents = state.events.filter((e: any) => new Date(e.date).getMonth() === i);
                    const mAsg = state.assignments.filter((a: any) => mEvents.some((e: any) => e.id === a.eventId));
                    const mAtt = state.attendance.filter((att: any) => mAsg.some((a: any) => a.id === att.assignmentId));
                    const earned = mAtt.reduce((acc: number, att: any) => acc + att.earned, 0);
                    const workedDays = mAtt.filter((a: any) => a.status !== 'Absent').length;
                    
                    const mPayments = state.payments.filter((p: any) => new Date(p.date).getMonth() === i);
                    const paid = mPayments.reduce((acc: number, p: any) => acc + p.amount, 0);
                    
                    return (
                      <tr key={m} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="p-5 font-extrabold text-slate-900 group-hover:text-orange-600 transition-colors">{m} 2026</td>
                        <td className="p-5 text-right font-semibold text-slate-600">{mEvents.length}</td>
                        <td className="p-5 text-right font-semibold text-slate-600">{workedDays}</td>
                        <td className="p-5 text-right font-extrabold text-slate-800">₹{earned.toLocaleString()}</td>
                        <td className="p-5 text-right font-extrabold text-emerald-600">₹{paid.toLocaleString()}</td>
                        <td className="p-5 text-right font-extrabold text-orange-600">₹{(earned - paid).toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "Who Worked?" && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8 text-center max-w-2xl mx-auto">
                <Users size={48} className="text-orange-300 mx-auto mb-4" />
                <h2 className="text-2xl font-extrabold text-slate-900 mb-3">{t("report.whoWorked")}</h2>
                <p className="text-slate-500 font-medium mb-8">Select a date to see exactly which staff worked, their roles, and earnings across all events.</p>
                
                <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
                   <div className="relative flex-1">
                     <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                     <input type="date" className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 font-bold text-slate-700" defaultValue="2026-09-18" />
                   </div>
                   <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-extrabold shadow-sm transition-colors flex items-center justify-center gap-2">
                     Search <ArrowRight size={18} />
                   </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
