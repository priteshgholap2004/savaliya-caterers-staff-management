import React, { useState } from "react";
import { useStore } from "@/lib/store/StoreContext";
import { ArrowLeft, CalendarDays, MapPin, Users, Clock, AlertTriangle } from "lucide-react";

export function Events() {
  const { state, t } = useStore();
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  if (selectedEventId) {
    return <EventDetails eventId={selectedEventId} onBack={() => setSelectedEventId(null)} />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t("event.title")}</h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">Manage events, timings, and staff assignments</p>
        </div>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full font-semibold shadow-sm transition-colors">
          {t("event.create")}
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {state.events.slice(0, 20).map(event => {
          const req = event.requirements.reduce((a, r) => a + r.count, 0);
          const assigned = state.assignments.filter(a => a.eventId === event.id).length;
          const loc = state.locations.find(l => l.id === event.locationId)?.name;
          const timingsStr = event.timings.map(tm => t(`timing.${tm.toLowerCase()}`)).join(" + ");
          
          return (
            <div key={event.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col" onClick={() => setSelectedEventId(event.id)}>
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-bold tracking-wider uppercase text-orange-700 bg-orange-100 px-2.5 py-1 rounded-full">{event.type}</span>
                <span className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full ${assigned >= req ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                  {assigned >= req ? t("event.status.fullyStaffed") : t("event.status.staffNeeded")}
                </span>
              </div>
              
              <h2 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">{event.name}</h2>
              
              <div className="mt-4 space-y-2 text-sm text-slate-600 font-medium">
                <p className="flex items-center gap-2"><CalendarDays size={16} className="text-slate-400" /> {event.date}</p>
                <p className="flex items-center gap-2"><Clock size={16} className="text-slate-400" /> {timingsStr}</p>
                <p className="flex items-center gap-2"><MapPin size={16} className="text-slate-400" /> {loc}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 mt-auto">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-slate-500 uppercase">{t("event.staffRequirements")}</span>
                  <span className="text-sm font-extrabold text-slate-800">{assigned} / {req}</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all ${assigned >= req ? 'bg-emerald-500' : 'bg-orange-500'}`} 
                    style={{ width: `${Math.min(100, (assigned/req)*100)}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EventDetails({ eventId, onBack }) {
  const { state, dispatch, t } = useStore();
  const event = state.events.find(e => e.id === eventId);
  const assignments = state.assignments.filter(a => a.eventId === eventId);
  const loc = state.locations.find(l => l.id === event.locationId)?.name;
  
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assignRole, setAssignRole] = useState(null);

  if (!event) return null;
  const timingsStr = event.timings.map(tm => t(`timing.${tm.toLowerCase()}`)).join(" + ");

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <button onClick={onBack} className="text-slate-500 hover:text-orange-600 font-semibold flex items-center gap-1 transition-colors">
        <ArrowLeft size={16} /> {t("common.back")}
      </button>
      
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-full -mr-16 -mt-16 z-0" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-700 bg-orange-100 px-3 py-1 rounded-full">{event.type}</span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-3 py-1 rounded-full">{event.status}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">{event.name}</h1>
          <div className="flex flex-wrap gap-4 md:gap-8 text-sm md:text-base font-medium text-slate-600">
            <div className="flex items-center gap-2"><CalendarDays className="text-slate-400" /> {event.date}</div>
            <div className="flex items-center gap-2"><Clock className="text-slate-400" /> {timingsStr}</div>
            <div className="flex items-center gap-2"><MapPin className="text-slate-400" /> {loc}</div>
            <div className="flex items-center gap-2"><Users className="text-slate-400" /> {event.guests} {t("dashboard.guests")}</div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-6">{t("event.staffRequirements")}</h2>
          <div className="space-y-5">
            {event.requirements.map(req => {
              const assignedCount = assignments.filter(a => a.role === req.role).length;
              return (
                <div key={req.role} className="flex justify-between items-center pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                  <div>
                    <span className="font-bold text-lg text-slate-900">{t(`role.${req.role.toLowerCase().replace(' ', '')}`)}</span>
                    <div className="text-sm font-medium text-slate-500 mt-1 flex gap-4">
                      <span>{t("event.required")}: <strong className="text-slate-700">{req.count}</strong></span>
                      <span>{t("event.assigned")}: <strong className={assignedCount < req.count ? "text-orange-600" : "text-emerald-600"}>{assignedCount}</strong></span>
                    </div>
                  </div>
                  <button 
                    onClick={() => { setAssignRole(req.role); setShowAssignModal(true); }}
                    className="bg-orange-50 hover:bg-orange-100 text-orange-600 px-4 py-2 rounded-xl text-sm font-bold transition-colors"
                  >
                    + {t("event.assignStaff")}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-6">{t("event.assigned")} ({assignments.length})</h2>
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {assignments.length === 0 && (
               <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                 No staff assigned yet.
               </div>
            )}
            {assignments.map(a => {
              const worker = state.workers.find(w => w.id === a.workerId);
              return (
                <div key={a.id} className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 font-bold flex items-center justify-center">
                      {worker?.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{worker?.name}</p>
                      <p className="text-xs font-semibold text-slate-500">{t(`role.${a.role.toLowerCase().replace(' ', '')}`)} • ₹{a.rate}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => dispatch({ type: "REMOVE_ASSIGNMENT", payload: a.id })}
                    className="text-slate-400 hover:text-red-600 text-sm font-bold bg-white px-3 py-1.5 rounded-lg border border-slate-200 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {showAssignModal && (
        <AssignModal 
          event={event} 
          role={assignRole} 
          close={() => setShowAssignModal(false)} 
        />
      )}
    </div>
  );
}

function AssignModal({ event, role, close }) {
  const { state, dispatch, t } = useStore();
  
  // To avoid overlapping:
  // A worker is overlapping if they have an assignment on the SAME date for ANY event that shares one or more timings with THIS event.
  const eventTimingsSet = new Set(event.timings);

  const availableWorkers = state.workers.filter(w => {
    if (w.role !== role) return false;
    
    // Check time-aware availability for ALL required timings of this event
    const missingTiming = event.timings.find(tm => {
      const avail = state.availability.find(a => a.workerId === w.id && a.date === event.date && a.timing === tm);
      return !avail || avail.status !== "Available";
    });
    if (missingTiming) return false; // Not available for all required timings

    // Check overlaps
    const otherAssignments = state.assignments.filter(a => a.workerId === w.id && a.eventId !== event.id);
    const hasOverlap = otherAssignments.some(a => {
      const otherEvent = state.events.find(e => e.id === a.eventId);
      if (otherEvent && otherEvent.date === event.date) {
        // Intersect timings
        return otherEvent.timings.some(tm => eventTimingsSet.has(tm));
      }
      return false;
    });

    if (hasOverlap) return false;
    
    // Check if already assigned to this exact event
    if (state.assignments.find(a => a.workerId === w.id && a.eventId === event.id)) return false;

    return true;
  });

  const [selectedWorkers, setSelectedWorkers] = useState({});
  const [rates, setRates] = useState({});

  const toggleWorker = (id, defaultRate) => {
    setSelectedWorkers(prev => {
      const next = { ...prev };
      if (next[id]) {
        delete next[id];
      } else {
        next[id] = true;
        setRates(r => ({ ...r, [id]: defaultRate }));
      }
      return next;
    });
  };

  const handleAssign = () => {
    Object.keys(selectedWorkers).forEach(id => {
      dispatch({
        type: "ADD_ASSIGNMENT",
        payload: {
          id: `as_${Date.now()}_${id}`,
          workerId: id,
          eventId: event.id,
          role: role,
          rate: rates[id]
        }
      });
    });
    close();
  };

  const estCost = Object.values(rates).reduce((acc: number, r: number) => acc + r, 0);

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl p-6 w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">{t("assign.title")} - {t(`role.${role.toLowerCase().replace(' ', '')}`)}</h2>
            <p className="text-sm font-medium text-slate-500 mt-1">Requires availability for: {event.timings.join(" & ")}</p>
          </div>
          <button onClick={close} className="text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 w-8 h-8 rounded-full flex items-center justify-center transition-colors">×</button>
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
          {availableWorkers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
              <AlertTriangle size={32} className="text-orange-400 mb-3" />
              <p className="font-bold text-slate-700">No staff available</p>
              <p className="text-sm text-slate-500 mt-1 max-w-xs">No workers found who are available for all required timings without overlapping assignments.</p>
            </div>
          ) : (
            availableWorkers.map(w => {
              const isSelected = selectedWorkers[w.id];
              return (
                <div key={w.id} className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${isSelected ? 'border-orange-500 bg-orange-50' : 'border-slate-200 bg-white hover:border-orange-300'}`} onClick={() => toggleWorker(w.id, w.defaultRate)}>
                  <div className="flex items-center gap-4">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-orange-500 bg-orange-500' : 'border-slate-300'}`}>
                      {isSelected && <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{w.name}</p>
                      <p className="text-xs font-semibold text-slate-500">Rate: ₹{w.defaultRate}</p>
                    </div>
                  </div>
                  {isSelected && (
                    <div onClick={e => e.stopPropagation()} className="flex items-center gap-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">Event Rate</label>
                      <div className="flex items-center bg-white border border-slate-200 rounded-lg px-2 py-1">
                        <span className="text-slate-400 text-sm mr-1">₹</span>
                        <input 
                          type="number" 
                          value={rates[w.id]} 
                          onChange={(e) => setRates({ ...rates, [w.id]: Number(e.target.value) })}
                          className="w-16 text-sm font-bold text-slate-900 outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
        
        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white">
          <div className="text-slate-600 font-medium">
            {t("assign.selected")}: <strong className="text-slate-900 text-lg">{Object.keys(selectedWorkers).length}</strong>
            <span className="mx-2">•</span> 
            {t("assign.estimatedCost")}: <strong className="text-orange-600 text-lg">₹{estCost.toLocaleString()}</strong>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <button onClick={close} className="px-5 py-2.5 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors flex-1 sm:flex-none">{t("common.cancel")}</button>
            <button 
              onClick={handleAssign} 
              disabled={Object.keys(selectedWorkers).length === 0}
              className="px-6 py-2.5 rounded-xl font-bold text-white bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm flex-1 sm:flex-none"
            >
              {t("assign.button")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
