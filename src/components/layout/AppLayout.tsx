import React from "react";
import { useStore } from "@/lib/store/StoreContext";
import { Search, Calendar, Globe, Plus, Menu } from "lucide-react";

export function AppLayout({ children, view, setView }: { children: React.ReactNode, view: string, setView: (v: string) => void }) {
  const { state, dispatch, t } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: "dashboard", label: t("nav.dashboard"), icon: "🏠" },
    { id: "staff", label: t("nav.staff"), icon: "👥" },
    { id: "womencooks", label: t("nav.womencooks"), icon: "👩‍🍳" },
    { id: "availability", label: t("nav.availability"), icon: "🗓" },
    { id: "events", label: t("nav.events"), icon: "📅" },
    { id: "locations", label: t("nav.locations"), icon: "🏢" },
    { id: "attendance", label: t("nav.attendance"), icon: "✅" },
    { id: "payments", label: t("nav.payments"), icon: "💰" },
    { id: "reports", label: t("nav.reports"), icon: "📊" },
    { id: "settings", label: t("nav.settings"), icon: "⚙️" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">S</div>
            <div>
              <h2 className="font-bold text-lg leading-tight text-slate-800">सवालीया कैटरर्स</h2>
              <p className="text-xs text-slate-500 font-medium tracking-wide uppercase">Staff & Payment</p>
            </div>
          </div>
          
          <nav className="space-y-1.5 flex-1 overflow-y-auto">
            {navItems.map(item => (
              <button 
                key={item.id} 
                onClick={() => { setView(item.id); setMobileMenuOpen(false); }} 
                className={`w-full flex items-center gap-3 text-left px-3 py-2.5 rounded-xl font-medium transition-colors ${
                  view === item.id 
                    ? 'bg-orange-50 text-orange-600' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 lg:px-8 shrink-0 z-40">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 text-slate-600" onClick={() => setMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
            
            <div className="hidden md:flex items-center bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100 transition-all">
              <Search size={16} className="text-slate-400 mr-2" />
              <input type="text" placeholder={t("header.searchStaff")} className="bg-transparent border-none focus:outline-none text-sm w-48" />
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden sm:flex items-center text-sm font-medium text-slate-600 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
              <Calendar size={14} className="mr-2 text-orange-500" />
              18 Sep 2026
            </div>
            
            <div className="flex items-center bg-slate-100 rounded-full p-1 border border-slate-200">
              <button 
                onClick={() => dispatch({ type: "SET_LANG", payload: "en" })}
                className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${state.lang === 'en' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                English
              </button>
              <button 
                onClick={() => dispatch({ type: "SET_LANG", payload: "hi" })}
                className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${state.lang === 'hi' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                हिन्दी
              </button>
            </div>

            <button onClick={() => setView('events')} className="hidden sm:flex items-center bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full font-semibold text-sm transition-colors shadow-sm shadow-orange-500/20">
              <Plus size={16} className="mr-1" />
              {t("header.newEvent")}
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-slate-50/50">
          <div className="max-w-7xl mx-auto pb-12">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}
    </div>
  );
}
