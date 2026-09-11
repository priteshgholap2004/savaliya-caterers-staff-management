import React, { useState } from "react";
import { useStore } from "@/lib/store/StoreContext";
import { Search, Calendar, Filter } from "lucide-react";

export function Availability() {
  const { state, dispatch, t } = useStore();
  const [date, setDate] = useState("2026-09-18");
  const [roleFilter, setRoleFilter] = useState("All");
  const [search, setSearch] = useState("");

  const displayedWorkers = state.workers.filter(w => {
    if (roleFilter !== "All" && w.role !== roleFilter) return false;
    if (search && !w.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const toggleAvailability = (workerId: string, timing: string, isAvailable: boolean) => {
    dispatch({
      type: "SET_AVAILABILITY",
      payload: {
        id: `av_${Date.now()}_${Math.random()}`,
        workerId,
        date,
        timing,
        status: isAvailable ? "Unavailable" : "Available" // toggle
      }
    });
  };

  const timingsList = ["Morning", "Afternoon", "Evening", "Night"];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t("availability.title")}</h1>
        <p className="text-sm text-slate-500 mt-1 font-medium">Time-aware staff availability matrix</p>
      </div>
      
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="flex items-center gap-2 w-full md:w-auto bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
          <Calendar size={18} className="text-orange-500" />
          <input 
            type="date" 
            value={date} 
            onChange={e => setDate(e.target.value)} 
            className="bg-transparent border-none focus:outline-none text-sm font-semibold text-slate-700 w-full"
          />
        </div>
        
        <select 
          onChange={e => setRoleFilter(e.target.value)} 
          value={roleFilter} 
          className="border border-slate-200 p-2.5 rounded-xl bg-slate-50 text-sm font-semibold text-slate-700 w-full md:w-48 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        >
          <option value="All">{t("role.all")}</option>
          <option value="Women Cook">{t("role.womencook")}</option>
          <option value="Helper">{t("role.helper")}</option>
          <option value="Waiter">{t("role.waiter")}</option>
          <option value="Cleaner">{t("role.cleaner")}</option>
        </select>

        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder={t("common.search")}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="p-4 font-semibold text-slate-500">{t("staff.name")}</th>
                <th className="p-4 font-semibold text-slate-500">{t("staff.role")}</th>
                {timingsList.map(tm => (
                  <th key={tm} className="p-4 font-semibold text-slate-500 text-center">{t(`timing.${tm.toLowerCase()}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {displayedWorkers.slice(0, 50).map(w => {
                // Get all availability records for this worker on this date
                const workerAvails = state.availability.filter(a => a.workerId === w.id && a.date === date);
                
                return (
                  <tr key={w.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold text-slate-900">{w.name}</td>
                    <td className="p-4 text-slate-500 font-medium">{t(`role.${w.role.toLowerCase().replace(' ', '')}`)}</td>
                    
                    {timingsList.map(tm => {
                      const isAvail = workerAvails.find(a => a.timing === tm)?.status === "Available";
                      return (
                        <td key={tm} className="p-4 text-center">
                          <button
                            onClick={() => toggleAvailability(w.id, tm, isAvail)}
                            className={`w-10 h-6 rounded-full transition-colors relative inline-flex items-center ${isAvail ? 'bg-emerald-500' : 'bg-slate-300'}`}
                          >
                            <span className={`w-4 h-4 bg-white rounded-full transition-transform shadow-sm ${isAvail ? 'translate-x-5' : 'translate-x-1'}`} />
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
          {displayedWorkers.length === 0 && (
             <div className="p-12 text-center text-slate-500">No staff found matching criteria.</div>
          )}
        </div>
      </div>
    </div>
  );
}
