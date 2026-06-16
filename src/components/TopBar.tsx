import { useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useUI } from "@/context/UIContext";
import { Bell, Menu } from "lucide-react";

const pageTitles: Record<string, { en: string; ur: string }> = {
  "/patient": { en: "Dashboard", ur: "ڈیش بورڈ" },
  "/patient/diagnose": { en: "New Diagnosis", ur: "نئی تشخیص" },
  "/patient/results": { en: "Diagnosis Results", ur: "تشخیص کے نتائج" },
  "/patient/history": { en: "My Diagnosis History", ur: "میری تشخیص کی تاریخ" },
  "/patient/medicines": { en: "My Medicines", ur: "میری دوائیں" },
  "/patient/diet": { en: "My Diet Plan", ur: "میری غذائی منصوبہ" },
  "/patient/profile": { en: "Profile", ur: "پروفائل" },
  "/admin": { en: "Admin Dashboard", ur: "ایڈمن ڈیش بورڈ" },
  "/admin/medicines": { en: "Medicine Management", ur: "دوا کا انتظام" },
  "/admin/diseases": { en: "Disease Management", ur: "بیماری کا انتظام" },
  "/admin/patients": { en: "Patient Search", ur: "مریض تلاش" },
  "/admin/ml": { en: "ML Model Health", ur: "ML ماڈل کی صحت" },
  "/admin/logs": { en: "System Logs", ur: "سسٹم لاگز" },
};

export default function TopBar() {
  const location = useLocation();
  const { user } = useAuth();
  const { toggleSidebar } = useUI();

  const title = pageTitles[location.pathname] || { en: "MufradCure", ur: "مفرد کیور" };
  const greeting = user?.role === "admin"
    ? { en: `Welcome, ${user.name}`, ur: "خوش آمدید" }
    : { en: `Assalamu Alaikum, ${user?.name?.split(" ")[0] || ""}`, ur: "السلام علیکم" };

  return (
    <header className="flex items-center justify-between py-4 px-2 mb-2">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-lg hover:bg-[#EDE8DF] transition-colors"
        >
          <Menu className="w-5 h-5 text-[#1A1A1A]" />
        </button>
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold text-[#1A1A1A]">
            {location.pathname === "/patient" || location.pathname === "/admin" ? greeting.en : title.en}
          </h1>
          <p className="font-urdu text-xs text-[#6B7280] leading-loose">
            {location.pathname === "/patient" || location.pathname === "/admin" ? greeting.ur : title.ur}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-lg hover:bg-[#EDE8DF] transition-colors">
          <Bell className="w-5 h-5 text-[#6B7280]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <img
          src={user?.avatar || "/assets/avatar-patient.jpg"}
          alt={user?.name}
          className="w-9 h-9 rounded-full object-cover border-2 border-[#EDE8DF] cursor-pointer hover:border-[#2D6A4F] transition-colors"
        />
      </div>
    </header>
  );
}
