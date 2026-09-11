import React, { createContext, useContext, useReducer, ReactNode, useEffect, useState } from "react";
import { getTranslation, Language } from "../i18n";
import {
  initialWorkers,
  initialEvents,
  initialAvailability,
  initialAssignments,
  initialAttendance,
  initialPayments,
  initialLocations,
} from "./initialData";

export type State = {
  workers: any[];
  events: any[];
  availability: any[];
  assignments: any[];
  attendance: any[];
  payments: any[];
  locations: any[];
  lang: Language;
};

type Action = 
  | { type: "ADD_WORKER"; payload: any }
  | { type: "UPDATE_WORKER"; payload: any }
  | { type: "ADD_EVENT"; payload: any }
  | { type: "UPDATE_EVENT"; payload: any }
  | { type: "ADD_ASSIGNMENT"; payload: any }
  | { type: "REMOVE_ASSIGNMENT"; payload: string }
  | { type: "SET_ATTENDANCE"; payload: any }
  | { type: "SET_AVAILABILITY"; payload: any }
  | { type: "ADD_PAYMENT"; payload: any }
  | { type: "SET_LANG"; payload: Language };

const getInitialLang = (): Language => {
  if (typeof window !== 'undefined') {
    return (localStorage.getItem('savaliya_lang') as Language) || 'en';
  }
  return 'en';
};

const initialState: State = {
  workers: initialWorkers,
  events: initialEvents,
  availability: initialAvailability,
  assignments: initialAssignments,
  attendance: initialAttendance,
  payments: initialPayments,
  locations: initialLocations,
  lang: getInitialLang(),
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_LANG":
      if (typeof window !== 'undefined') localStorage.setItem('savaliya_lang', action.payload);
      return { ...state, lang: action.payload };
    case "ADD_WORKER":
      return { ...state, workers: [...state.workers, action.payload] };
    case "UPDATE_WORKER":
      return { ...state, workers: state.workers.map(w => w.id === action.payload.id ? action.payload : w) };
    case "ADD_EVENT":
      return { ...state, events: [...state.events, action.payload] };
    case "UPDATE_EVENT":
      return { ...state, events: state.events.map(e => e.id === action.payload.id ? action.payload : e) };
    case "ADD_ASSIGNMENT":
      return { ...state, assignments: [...state.assignments, action.payload] };
    case "REMOVE_ASSIGNMENT":
      return { ...state, assignments: state.assignments.filter(a => a.id !== action.payload) };
    case "SET_ATTENDANCE":
      const existingAtt = state.attendance.find(a => a.assignmentId === action.payload.assignmentId);
      if (existingAtt) {
        return { ...state, attendance: state.attendance.map(a => a.assignmentId === action.payload.assignmentId ? action.payload : a) };
      }
      return { ...state, attendance: [...state.attendance, action.payload] };
    case "SET_AVAILABILITY":
      const existingAvail = state.availability.find(a => a.workerId === action.payload.workerId && a.date === action.payload.date && a.timing === action.payload.timing);
      if (existingAvail) {
        return { ...state, availability: state.availability.map(a => a.id === existingAvail.id ? action.payload : a) };
      }
      return { ...state, availability: [...state.availability, action.payload] };
    case "ADD_PAYMENT":
      return { ...state, payments: [...state.payments, action.payload] };
    default:
      return state;
  }
}

const StoreContext = createContext<{ 
  state: State; 
  dispatch: React.Dispatch<Action>;
  t: (key: string) => string;
} | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Mount logic for hydration mismatch in SSR environments
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const t = (key: string) => getTranslation(state.lang, key as any);

  if (!mounted) return null; // Avoid hydration mismatch on initial render

  return (
    <StoreContext.Provider value={{ state, dispatch, t }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
