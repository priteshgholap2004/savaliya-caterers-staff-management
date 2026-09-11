import React, { useState } from "react";
import { useStore } from "@/lib/store/StoreContext";
import { StaffProfile } from "./StaffProfile";
import { Search, Filter, MoreVertical } from "lucide-react";

export function StaffPool() {
  const { state, t } = useStore();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedWorkerId, setSelectedWorkerId] = useState<string | null>(null);

  if (selectedWorkerId) {
    return <StaffProfile workerId={selectedWorkerId} onBack={() => setSelectedWorkerId(null)} />;
  }

  const displayed = state.workers.filter(w => {
    if (filter !== "All" && w.role !== filter) return false;
    if (search && !w.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const roles = [
    { id: "All", label: t("role.all"), icon: "👥" },
    { id: "Women Cook", label: t("role.womencook"), icon: "👩‍🍳" },
    { id: "Helper", label: t("role.helper"), icon: "👨‍🔧" },
    { id: "Waiter", label: t("role.waiter"), icon: "🍽️" },
    { id: "Cleaner", label: t("role.cleaner"), icon: "🧹" }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t("staff.title")}</h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">{t("staff.totalStaff")}: {state.workers.length}</p>
        </div>
        
        <div className="flex w-full sm:w-auto items-center gap-3">
          <div className="relative flex-1 sm:w-64">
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
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 lg:mx-0 lg:px-0 hide-scrollbar">
        {roles.map(r => (
          <button 
            key={r.id} 
            onClick={() => setFilter(r.id)} 
            className={`whitespace-nowrap px-4 py-2 rounded-full font-semibold text-sm transition-all flex items-center gap-2 border ${
              filter === r.id 
                ? 'bg-orange-500 text-white border-orange-600 shadow-sm' 
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            <span>{r.icon}</span>
            {r.label}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">{t("staff.name")}</th>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">{t("staff.role")}</th>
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
                  <td className="px-6 py-4 text-slate-600 font-medium">
                    {t(`role.${w.role.toLowerCase().replace(' ', '')}`)}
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
            <div className="p-12 text-center text-slate-500">
              No staff found matching your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
