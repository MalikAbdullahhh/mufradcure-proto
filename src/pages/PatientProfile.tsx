import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import AppLayout from "@/components/AppLayout";
import { mizaajStates } from "@/data/mockData";
import { User, Phone, Mail, Calendar, ChevronRight, Stethoscope, Pill, Globe, Shield, HelpCircle, LogOut } from "lucide-react";

export default function PatientProfile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const currentMizaaj = mizaajStates.find((m) => m.code === (user?.mizaajCode || 5));

  const details = [
    { label: "Patient ID", labelUr: "مریض کی شناخت", value: user?.patientId || "PT-1842", icon: User },
    { label: "Phone", labelUr: "فون", value: user?.phone || "+92 300 1234567", icon: Phone },
    { label: "Email", labelUr: "ای میل", value: user?.email || "muhammad.bilal@example.com", icon: Mail },
    { label: "Registered", labelUr: "رجسٹرڈ", value: user?.registeredAt || "12 Jun 2026", icon: Calendar },
  ];

  const menuItems = [
    { label: "Change Language", labelUr: "زبان تبدیل کریں", icon: Globe },
    { label: "Privacy Policy", labelUr: "رازداری کی پالیسی", icon: Shield },
    { label: "Help & Support", labelUr: "مدد", icon: HelpCircle },
  ];

  return (
    <AppLayout>
      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-6 mb-6 text-center">
        <div className="relative inline-block mb-4">
          <img
            src={user?.avatar || "/assets/avatar-patient.jpg"}
            alt={user?.name}
            className="w-20 h-20 rounded-full object-cover border-4 border-[#EDE8DF] mx-auto"
          />
          <div className="absolute bottom-0 right-0 w-6 h-6 bg-primary-main rounded-full border-2 border-white flex items-center justify-center">
            <User className="w-3 h-3 text-white" />
          </div>
        </div>
        <h1 className="text-2xl font-semibold text-[#1A1A1A] mb-0.5">{user?.name}</h1>
        <span className="inline-block px-3 py-1 bg-[#EDE8DF] text-[#6B7280] text-xs rounded-full mb-2">
          Patient <span className="font-urdu">/ مریض</span>
        </span>
        <p className="text-sm text-[#6B7280]">
          Current Mizaaj: Code {currentMizaaj?.code} — {currentMizaaj?.nameEn}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Total Sessions", labelUr: "کل سیشنز", value: "24" },
          { label: "Recoveries", labelUr: "صحت یابیاں", value: "3" },
          { label: "Active Since", labelUr: "فعال", value: "2025" },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-4 text-center card-hover">
            <p className="text-2xl font-bold text-[#2D6A4F] mb-1">{stat.value}</p>
            <p className="text-xs text-[#6B7280]">{stat.label}</p>
            <p className="font-urdu text-[10px] text-[#6B7280]/70">{stat.labelUr}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Details */}
        <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5">
          <h2 className="text-lg font-semibold text-[#1A1A1A] mb-0.5">My Details</h2>
          <p className="font-urdu text-[10px] text-[#6B7280] mb-4 leading-loose">میری تفصیلات</p>

          <div className="space-y-3">
            {details.map((d, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-[#F8F6F1] rounded-lg">
                <d.icon className="w-4 h-4 text-[#6B7280] flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-[#6B7280] uppercase">{d.label}</p>
                  <p className="text-sm text-[#1A1A1A] font-medium truncate">{d.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Treatment Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5">
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-0.5">Treatment Summary</h2>
            <p className="font-urdu text-[10px] text-[#6B7280] mb-4 leading-loose">علاج کا خلاصہ</p>

            <div className="flex items-center justify-center gap-2 mb-4">
              {[1, 2, 3, 4, 5, 6].map((code) => (
                <div key={code} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                      code === currentMizaaj?.code
                        ? "bg-[#2D6A4F] text-white"
                        : code === ((currentMizaaj?.code || 5) % 6) + 1
                        ? "border-2 border-[#E9C46A] text-[#E9C46A]"
                        : "bg-[#EDE8DF] text-[#6B7280]"
                    }`}
                  >
                    {code}
                  </div>
                  {code < 6 && <div className="w-3 h-px bg-[#EDE8DF]" />}
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-[#1A1A1A]">
              Current: Code {currentMizaaj?.code}, Next: Code {((currentMizaaj?.code || 5) % 6) + 1}
            </p>
            <p className="font-urdu text-[10px] text-[#6B7280] text-center leading-loose">
              آگے بڑھنے والی علاجی ترتیب
            </p>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5">
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4">Quick Actions <span className="font-urdu text-xs text-[#6B7280] font-normal">/ فوری اقدامات</span></h2>
            <button
              onClick={() => navigate("/patient/diagnose")}
              className="w-full flex items-center justify-center gap-2 bg-primary-main text-white py-3 rounded-lg font-medium hover:bg-[#245C43] transition-all mb-3"
            >
              <Stethoscope className="w-4 h-4" /> New Diagnosis <span className="font-urdu text-xs">/ نئی تشخیص</span>
            </button>
            <button
              onClick={() => navigate("/patient/medicines")}
              className="w-full flex items-center justify-center gap-2 border border-[#EDE8DF] text-[#1A1A1A] py-3 rounded-lg font-medium hover:bg-[#F8F6F1] transition-all"
            >
              <Pill className="w-4 h-4" /> View My Medicines <span className="font-urdu text-xs">/ میری دوائیں دیکھیں</span>
            </button>
          </div>
        </div>
      </div>

      {/* Account Section */}
      <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 mt-6">
        <div className="p-4 border-b border-[#EDE8DF]/50">
          <h2 className="text-lg font-semibold text-[#1A1A1A]">Account</h2>
          <p className="font-urdu text-[10px] text-[#6B7280]">اکاؤنٹ</p>
        </div>
        {menuItems.map((item, i) => (
          <button
            key={i}
            className="w-full flex items-center gap-3 p-4 hover:bg-[#F8F6F1]/50 transition-colors border-b border-[#EDE8DF]/30 last:border-0"
          >
            <item.icon className="w-5 h-5 text-[#6B7280]" />
            <div className="flex-1 text-left">
              <span className="text-sm text-[#1A1A1A]">{item.label}</span>
              <span className="font-urdu text-xs text-[#6B7280] block">{item.labelUr}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#6B7280]" />
          </button>
        ))}
        <button
          onClick={() => { logout(); navigate("/"); }}
          className="w-full flex items-center gap-3 p-4 hover:bg-red-50 transition-colors text-red-600"
        >
          <LogOut className="w-5 h-5" />
          <div className="flex-1 text-left">
            <span className="text-sm">Sign Out</span>
            <span className="font-urdu text-xs block">/ سائن آؤٹ</span>
          </div>
        </button>
      </div>
    </AppLayout>
  );
}
