import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useUI } from "@/context/UIContext";
import {
  LayoutDashboard, Stethoscope, History, Pill, Apple, Settings,
  BarChart3, Brain, ShieldCheck, LogOut,
  ChevronLeft, ChevronRight, Search, FlaskConical, ClipboardList
} from "lucide-react";

const patientNav = [
  { label: "Dashboard", labelUr: "ڈیش بورڈ", icon: LayoutDashboard, path: "/patient" },
  { label: "New Diagnosis", labelUr: "نئی تشخیص", icon: Stethoscope, path: "/patient/diagnose" },
  { label: "My History", labelUr: "میری تاریخ", icon: History, path: "/patient/history" },
  { label: "My Medicines", labelUr: "میری دوائیں", icon: Pill, path: "/patient/medicines" },
  { label: "My Diet Plan", labelUr: "میری غذا", icon: Apple, path: "/patient/diet" },
  { label: "Settings", labelUr: "ترتیبات", icon: Settings, path: "/patient/profile" },
];

const adminNav = [
  { label: "Dashboard", labelUr: "ڈیش بورڈ", icon: LayoutDashboard, path: "/admin" },
  { label: "Patient Search", labelUr: "مریض تلاش", icon: Search, path: "/admin/patients" },
  { label: "System Statistics", labelUr: "اعداد و شمار", icon: BarChart3, path: "/admin" },
  { label: "ML Model Health", labelUr: "ML ماڈل", icon: Brain, path: "/admin/ml" },
  { label: "Medicine Mgmt", labelUr: "دوا کا انتظام", icon: FlaskConical, path: "/admin/medicines" },
  { label: "Disease Records", labelUr: "بیماریوں کے ریکارڈ", icon: ClipboardList, path: "/admin/diseases" },
  { label: "System Logs", labelUr: "سسٹم لاگز", icon: ShieldCheck, path: "/admin/logs" },
  { label: "Settings", labelUr: "ترتیبات", icon: Settings, path: "/admin" },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useUI();

  const isAdmin = user?.role === "admin" || user?.role === "hakeem";
  const navItems = isAdmin ? adminNav : patientNav;
  const portalLabelUr = isAdmin ? "ایڈمن پورٹل" : "مریض پورٹل";

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-primary-main z-50 transition-all duration-300 flex flex-col ${
          sidebarOpen ? "w-[260px] translate-x-0" : "w-[260px] -translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="px-5 pt-6 pb-4">
          <div className="flex items-center gap-3 mb-1">
            <img src="/assets/logo-icon.png" alt="MufradCure" className="w-8 h-8" />
            <span className="text-white font-semibold text-lg">MufradCure</span>
          </div>
          <p className="text-white/50 text-xs ml-11 font-urdu leading-loose">{portalLabelUr}</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setSidebarOpen(false);
                }}
                className={`sidebar-item w-full text-left mb-0.5 ${isActive ? "active" : ""}`}
              >
                <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm leading-tight">{item.label}</div>
                  <div className="font-urdu text-[10px] text-white/40 leading-loose">{item.labelUr}</div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Bottom: Logout + User */}
        <div className="px-3 pb-4">
          <button
            onClick={() => { logout(); navigate("/"); }}
            className="sidebar-item w-full text-left mb-2"
          >
            <LogOut className="w-[18px] h-[18px] flex-shrink-0" />
            <span className="text-sm">Logout <span className="font-urdu text-[10px] text-white/40">/ لاگ آؤٹ</span></span>
          </button>

          <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/10">
            <img
              src={user?.avatar || "/assets/avatar-patient.jpg"}
              alt={user?.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="text-white text-sm font-medium truncate">{user?.name}</p>
              <p className="text-white/50 text-xs capitalize">{isAdmin ? "Admin" : "Patient"}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Desktop collapse toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="hidden lg:flex fixed bottom-6 left-[260px] z-50 w-7 h-7 bg-white rounded-full shadow-md items-center justify-center border border-[#EDE8DF] hover:shadow-lg transition-all"
        style={{ transform: sidebarOpen ? undefined : "translateX(-260px)" }}
      >
        {sidebarOpen ? <ChevronLeft className="w-4 h-4 text-[#6B7280]" /> : <ChevronRight className="w-4 h-4 text-[#6B7280]" />}
      </button>
    </>
  );
}
