import React, { useState } from "react";
import { useStore } from "@/lib/store/StoreContext";
import { Wallet, Search, CheckCircle2 } from "lucide-react";

export function Payments() {
  const { state, dispatch, t } = useStore();
  const [selectedWorkerId, setSelectedWorkerId] = useState("");
  const [search, setSearch] = useState("");
  
  const filteredWorkers = state.workers.filter((w: any) => search === "" || w.name.toLowerCase().includes(search.toLowerCase()));
  const worker = state.workers.find((w: any) => w.id === selectedWorkerId) || filteredWorkers[0];
  
  // Calculate earnings vs payments
  const w_assignments = state.assignments.filter((a: any) => a.workerId === worker?.id);
  const w_attendance = state.attendance.filter((att: any) => w_assignments.some((a: any) => a.id === att.assignmentId));
  const totalEarned = w_attendance.reduce((acc: number, att: any) => acc + att.earned, 0);
  
  const w_payments = state.payments.filter((p: any) => p.workerId === worker?.id);
  const totalPaid = w_payments.reduce((acc: number, p: any) => acc + p.amount, 0);
  const pending = totalEarned - totalPaid;

  const [amount, setAmount] = useState<number | "">("");
  const [type, setType] = useState("Advance");
  const [method, setMethod] = useState("Cash");
  const [notes, setNotes] = useState("");
  const [success, setSuccess] = useState(false);

  const handlePayment = () => {
    if (!amount || amount <= 0) return;
    dispatch({
      type: "ADD_PAYMENT",
      payload: {
        id: `p_${Date.now()}`,
        workerId: worker.id,
        date: "2026-09-18",
        amount: Number(amount),
        type,
        method,
        notes
      }
    });
    setAmount("");
    setNotes("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t("payment.title")}</h1>
        <p className="text-sm text-slate-500 mt-1 font-medium">Record staff advances and final settlements</p>
      </div>
      
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-start md:items-center">
        <label className="font-bold text-slate-700 whitespace-nowrap">Select Staff:</label>
        
        <div className="relative w-full md:w-64 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder={t("common.search")}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
        </div>

        <select 
          value={worker?.id || ""} 
          onChange={e => setSelectedWorkerId(e.target.value)}
          className="w-full border border-slate-200 rounded-xl p-2.5 bg-slate-50 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        >
          {filteredWorkers.slice(0, 50).map((w: any) => (
            <option key={w.id} value={w.id}>{w.name} — {t(`role.${w.role.toLowerCase().replace(' ', '')}`)}</option>
          ))}
        </select>
      </div>

      {worker && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 font-bold flex items-center justify-center text-3xl shadow-inner">
                  {worker.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">{worker.name}</h2>
                  <p className="text-sm font-semibold text-slate-500">{t(`role.${worker.role.toLowerCase().replace(' ', '')}`)} • {worker.phone}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{t("staff.totalEarned")}</p>
                  <p className="text-xl font-extrabold text-slate-900">₹{totalEarned.toLocaleString()}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{t("staff.totalPaid")}</p>
                  <p className="text-xl font-extrabold text-emerald-600">₹{totalPaid.toLocaleString()}</p>
                </div>
                <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10"><Wallet size={48} /></div>
                  <p className="text-xs font-bold text-orange-600/70 uppercase tracking-wider mb-1">{t("staff.pending")}</p>
                  <p className="text-2xl font-extrabold text-orange-600">₹{pending.toLocaleString()}</p>
                </div>
              </div>

              <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-200 relative">
                {success && (
                  <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-2xl animate-in fade-in zoom-in duration-300">
                    <CheckCircle2 size={48} className="text-emerald-500 mb-2" />
                    <p className="font-bold text-slate-900 text-lg">Payment Recorded Successfully!</p>
                  </div>
                )}
                <h3 className="font-extrabold text-lg text-slate-900 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-orange-100 text-orange-600 flex items-center justify-center text-xs">₹</span> 
                  {t("payment.record")}
                </h3>
                
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{t("payment.amount")} (₹)</label>
                    <input 
                      type="number" 
                      value={amount} 
                      onChange={e => setAmount(e.target.value === "" ? "" : Number(e.target.value))} 
                      placeholder="0" 
                      className="w-full border border-slate-200 bg-white px-4 py-3 rounded-xl font-bold text-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{t("payment.type")}</label>
                    <div className="flex bg-slate-200/50 p-1 rounded-xl">
                      <button 
                        onClick={() => setType("Advance")}
                        className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${type === 'Advance' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        {t("payment.advance")}
                      </button>
                      <button 
                        onClick={() => setType("Settlement")}
                        className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${type === 'Settlement' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        {t("payment.settlement")}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Method</label>
                    <select value={method} onChange={e => setMethod(e.target.value)} className="w-full border border-slate-200 bg-white px-4 py-3 rounded-xl font-semibold text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20">
                      <option value="Cash">Cash</option>
                      <option value="UPI">UPI</option>
                      <option value="Bank Transfer">Bank Transfer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{t("payment.notes")}</label>
                    <input type="text" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Optional details..." className="w-full border border-slate-200 bg-white px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all" />
                  </div>
                </div>

                <button 
                  onClick={handlePayment} 
                  disabled={!amount || amount <= 0}
                  className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:hover:bg-orange-500 text-white font-extrabold py-3.5 rounded-xl transition-all shadow-sm shadow-orange-500/20 text-sm tracking-wide uppercase"
                >
                  {t("payment.record")}
                </button>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm h-full flex flex-col overflow-hidden">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                <h2 className="text-lg font-extrabold text-slate-900">{t("payment.history")}</h2>
              </div>
              <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
                <div className="space-y-4">
                  {w_payments.length === 0 && (
                    <div className="text-center py-12 text-slate-400 font-medium border border-slate-100 border-dashed rounded-2xl">
                      No payments recorded yet.
                    </div>
                  )}
                  {[...w_payments].reverse().map((p: any) => (
                    <div key={p.id} className="flex justify-between items-center p-4 border border-slate-100 bg-slate-50/50 rounded-2xl hover:bg-slate-50 transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${p.type === 'Advance' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                          {p.type === 'Advance' ? 'A' : 'S'}
                        </div>
                        <div>
                          <p className="font-extrabold text-slate-900">{t(`payment.${p.type.toLowerCase()}`)}</p>
                          <p className="text-xs font-semibold text-slate-500">{p.date} <span className="mx-1">•</span> {p.method}</p>
                        </div>
                      </div>
                      <p className="font-extrabold text-lg text-emerald-600">₹{p.amount.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
