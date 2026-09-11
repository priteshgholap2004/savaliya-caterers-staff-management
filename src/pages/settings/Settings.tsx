import React from "react";
import { useStore } from "@/lib/store/StoreContext";
import { Globe, Building, IndianRupee, Clock } from "lucide-react";

export function Settings() {
  const { state, dispatch, t } = useStore();

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl mx-auto pb-12">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t("nav.settings")}</h1>
        <p className="text-sm text-slate-500 mt-1 font-medium">Application preferences and business settings</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 md:p-8 border-b border-slate-100">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Globe size={24} />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">Language / भाषा</h2>
          </div>
          <p className="text-sm text-slate-500 font-medium ml-16">Choose your preferred application language. Updates immediately without refresh.</p>
        </div>
        
        <div className="p-6 md:p-8 bg-slate-50/50">
          <div className="flex gap-4 max-w-md">
            <button 
              onClick={() => dispatch({ type: "SET_LANG", payload: "en" })}
              className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 ${state.lang === 'en' ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-slate-200 bg-white text-slate-600 hover:border-orange-300'}`}
            >
              <span className="text-2xl font-bold">A</span>
              <span className="font-bold">English</span>
            </button>
            <button 
              onClick={() => dispatch({ type: "SET_LANG", payload: "hi" })}
              className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 ${state.lang === 'hi' ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-slate-200 bg-white text-slate-600 hover:border-orange-300'}`}
            >
              <span className="text-2xl font-bold">अ</span>
              <span className="font-bold">हिन्दी</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <Building className="text-slate-400" />
            <h2 className="text-lg font-extrabold text-slate-900">Business Details</h2>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Business Name</label>
              <input type="text" value="Savaliya Caterers" readOnly className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-semibold text-slate-700 outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Owner</label>
              <input type="text" value="Babulal Sharma" readOnly className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-semibold text-slate-700 outline-none" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <IndianRupee className="text-slate-400" />
            <h2 className="text-lg font-extrabold text-slate-900">Default Staff Rates</h2>
          </div>
          <div className="p-6 space-y-4">
            {["Women Cook", "Helper", "Waiter", "Cleaner"].map(role => (
              <div key={role} className="flex justify-between items-center pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                <span className="font-bold text-slate-700">{t(`role.${role.toLowerCase().replace(' ', '')}`)}</span>
                <span className="font-extrabold text-slate-900">₹{role === 'Women Cook' ? '850' : (role === 'Helper' ? '600' : '450')}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden md:col-span-2">
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <Clock className="text-slate-400" />
            <h2 className="text-lg font-extrabold text-slate-900">Event Timings</h2>
          </div>
          <div className="p-6">
            <div className="flex flex-wrap gap-3">
              {["Morning", "Afternoon", "Evening", "Night", "Custom"].map(tName => (
                <div key={tName} className="bg-slate-100 text-slate-700 px-4 py-2 rounded-xl font-bold text-sm border border-slate-200">
                  {t(`timing.${tName.toLowerCase()}`)}
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-500 mt-4 font-medium">Timings are globally used for event requirements and staff availability overlapping checks.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
