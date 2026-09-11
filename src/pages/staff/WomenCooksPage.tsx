import React, { useState } from "react";
import { useStore } from "@/lib/store/StoreContext";
import { StaffProfile } from "./StaffProfile";
import { Search, MoreVertical, Wallet, Users, Calendar } from "lucide-react";

export function WomenCooksPage() {
  const { state, t } = useStore();
  const [search, setSearch] = useState("");
  const [selectedWorkerId, setSelectedWorkerId] = useState<string | null>(null);

  if (selectedWorkerId) {
    return <StaffProfile workerId={selectedWorkerId} onBack={() => setSelectedWorkerId(null)} />;
  }

  const womenCooks = state.workers.filter(w => w.role === "Women Cook");
  const displayed = womenCooks.filter(w => search === "" || w.name.toLowerCase().includes(search.toLowerCase()));

  // Quick stats
  const totalCooks = womenCooks.length;
  
  // Calculate mock total earnings for all women cooks this month
  const wCooksAssignments = state.assignments.filter(a => a.role === "Women Cook");
  const wCooksAttendance = state.attendance.filter(att => wCooksAssignments.some(a => a.id === att.assignmentId));
  const totalEarnings = wCooksAttendance.reduce((acc, att) => acc + att.earned, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            👩‍🍳 {t("nav.womencooks")}
          </h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">Dedicated management for primary kitchen workforce</p>
        </div>
        
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder={t("common.search")}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center"><Users size={24} /></div>
          <div><p className="text-sm font-semibold text-slate-500">{t("staff.totalStaff")}</p><p className="text-2xl font-bold text-slate-900">{totalCooks}</p></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center"><Wallet size={24} /></div>
          <div><p className="text-sm font-semibold text-slate-500">{t("staff.totalEarned")} (All)</p><p className="text-2xl font-bold text-slate-900">₹{totalEarnings.toLocaleString()}</p></div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center"><Calendar size={24} /></div>
          <div><p className="text-sm font-semibold text-slate-500">Active Rate</p><p className="text-2xl font-bold text-slate-900">~₹850/day</p></div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">{t("staff.name")}</th>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">{t("staff.mobile")}</th>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-wider text-xs text-right">{t("staff.defaultRate")}</th>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-wider text-xs text-center">{t("staff.status")}</th>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-wider text-xs text-right">{t("staff.actions")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {displayed.map(w => (
                <tr 
                  key={w.id} 
                  onClick={() => setSelectedWorkerId(w.id)}
                  className="hover:bg-slate-50 transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-xs">
                        {w.name.charAt(0)}
                      </div>
                      <span className="font-bold text-slate-900 group-hover:text-orange-600 transition-colors">{w.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{w.phone}</td>
                  <td className="px-6 py-4 text-slate-900 font-bold text-right">₹{w.defaultRate}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700">
                      {t("staff.active")}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-orange-600 p-1 rounded-md hover:bg-orange-50 transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {displayed.length === 0 && (
             <div className="p-12 text-center text-slate-500">No women cooks found.</div>
          )}
        </div>
      </div>
    </div>
  );
}
