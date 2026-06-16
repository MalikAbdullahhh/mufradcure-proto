import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import AppLayout from "@/components/AppLayout";
import { diagnosisSessions, mizaajStates } from "@/data/mockData";
import { ClipboardList, Activity, CheckCircle, TrendingUp, Plus, Pill, ChevronRight } from "lucide-react";

export default function PatientDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const currentMizaaj = mizaajStates.find((m) => m.code === (user?.mizaajCode || 5));
  const recentSessions = diagnosisSessions.slice(0, 3);

  const stats = [
    { label: "My Total Sessions", labelUr: "میری کل نشستیں", value: "24", icon: ClipboardList, color: "bg-[#2D6A4F]/10" },
    { label: "Current Mizaaj", labelUr: "موجودہ مزاج", value: `Code ${currentMizaaj?.code} — ${currentMizaaj?.nameEn}`, icon: Activity, color: "bg-[#40916C]/10" },
    { label: "Confirmed Recoveries", labelUr: "تصدیق شدہ صحت یابیاں", value: "3", icon: CheckCircle, color: "bg-[#52B788]/10" },
    { label: "Active Treatment", labelUr: "علاج جاری", value: "Ongoing", icon: TrendingUp, color: "bg-[#74C69D]/10" },
  ];

  const statusColor = (s: string) => {
    if (s === "Improved") return "bg-green-50 text-green-700 border-green-200";
    if (s === "Stable") return "bg-blue-50 text-blue-700 border-blue-200";
    return "bg-amber-50 text-amber-700 border-amber-200";
  };

  return (
    <AppLayout>
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-5 shadow-sm border border-[#EDE8DF]/50 card-hover animate-fade-in-up"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2.5 rounded-lg ${stat.color}`}>
                <stat.icon className="w-5 h-5 text-[#2D6A4F]" />
              </div>
            </div>
            <p className="text-2xl font-semibold text-[#1A1A1A] mb-0.5">{stat.value}</p>
            <p className="text-xs text-[#6B7280]">{stat.label}</p>
            <p className="font-urdu text-[10px] text-[#6B7280]/70 leading-loose">{stat.labelUr}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Recent Diagnoses */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 animate-fade-in-up stagger-2">
          <div className="p-5 border-b border-[#EDE8DF]/50 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#1A1A1A]">My Recent Diagnoses</h2>
              <p className="font-urdu text-[10px] text-[#6B7280] leading-loose">میری حالیہ تشخیصات</p>
            </div>
            <button
              onClick={() => navigate("/patient/history")}
              className="text-sm text-[#2D6A4F] hover:underline flex items-center gap-1"
            >
              View Details <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-5">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[#6B7280] text-xs border-b border-[#EDE8DF]">
                    <th className="pb-3 font-medium">Date</th>
                    <th className="pb-3 font-medium">Diagnosis</th>
                    <th className="pb-3 font-medium">Code</th>
                    <th className="pb-3 font-medium">Confidence</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium"></th>
                  </tr>
                </thead>
                <tbody>
                  {recentSessions.map((session) => (
                    <tr key={session.id} className="border-b border-[#EDE8DF]/50 last:border-0 hover:bg-[#F8F6F1]/50">
                      <td className="py-3.5 text-[#1A1A1A]">{session.date}</td>
                      <td className="py-3.5">
                        <div>
                          <span className="text-[#1A1A1A] font-medium">{session.diseaseNameEn}</span>
                          <span className="font-urdu text-xs text-[#6B7280] block leading-loose">{session.diseaseNameUr}</span>
                        </div>
                      </td>
                      <td className="py-3.5">
                        <div className="flex items-center gap-1">
                          <span className="px-2 py-0.5 bg-primary-main text-white text-xs rounded-full font-mono">{session.currentCode}</span>
                          <span className="text-[#6B7280]">→</span>
                          <span className="px-2 py-0.5 bg-[#E9C46A]/20 text-[#B8860B] text-xs rounded-full font-mono">{session.nextCode}</span>
                        </div>
                      </td>
                      <td className="py-3.5">
                        <span className="text-[#1A1A1A] font-medium">{Math.round(session.confidence * 100)}%</span>
                      </td>
                      <td className="py-3.5">
                        <span className={`px-2.5 py-1 text-xs rounded-full border font-medium ${statusColor(session.status)}`}>
                          {session.status}
                        </span>
                      </td>
                      <td className="py-3.5">
                        <button
                          onClick={() => navigate("/patient/history")}
                          className="text-xs text-[#2D6A4F] hover:underline"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Treatment Path */}
          <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5 animate-fade-in-up stagger-3">
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-0.5">My Treatment Path</h2>
            <p className="font-urdu text-[10px] text-[#6B7280] mb-5 leading-loose">میرا علاجی راستہ</p>

            {/* Code progression */}
            <div className="flex items-center justify-center gap-2 mb-4">
              {[1, 2, 3, 4, 5, 6].map((code) => (
                <div key={code} className="flex items-center">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                      code === currentMizaaj?.code
                        ? "bg-[#2D6A4F] text-white animate-pulse-ring"
                        : code === ((currentMizaaj?.code || 5) % 6) + 1
                        ? "border-2 border-[#E9C46A] text-[#E9C46A]"
                        : "bg-[#EDE8DF] text-[#6B7280]"
                    }`}
                  >
                    {code}
                  </div>
                  {code < 6 && <div className="w-4 h-px bg-[#EDE8DF] mx-0.5" />}
                </div>
              ))}
            </div>

            <div className="text-center mb-4">
              <p className="text-sm text-[#1A1A1A]">
                Current Code <span className="font-semibold text-[#2D6A4F]">{currentMizaaj?.code}</span>,
                {" "}Next Code <span className="font-semibold text-[#E9C46A]">{((currentMizaaj?.code || 5) % 6) + 1}</span>
              </p>
            </div>

            <p className="text-xs text-[#6B7280] text-center leading-relaxed">
              Your treatment path is shown as a forward-only progression so you can clearly see the current stage and the next step.
            </p>
            <p className="font-urdu text-[10px] text-[#6B7280]/70 text-center leading-loose mt-1">
              آپ کا علاجی راستہ آگے بڑھنے والے ترتیب میں دکھایا گیا ہے
            </p>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5 animate-fade-in-up stagger-4">
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-0.5">Quick Actions</h2>
            <p className="font-urdu text-[10px] text-[#6B7280] mb-4 leading-loose">فوری اقدامات</p>

            <button
              onClick={() => navigate("/patient/diagnose")}
              className="w-full flex items-center justify-center gap-2 bg-primary-main text-white py-3 rounded-lg font-medium hover:bg-[#245C43] transition-all mb-3 active:scale-[0.99]"
            >
              <Plus className="w-4 h-4" />
              New Diagnosis <span className="font-urdu text-xs">/ نئی تشخیص</span>
            </button>

            <button
              onClick={() => navigate("/patient/medicines")}
              className="w-full flex items-center justify-center gap-2 border border-[#EDE8DF] text-[#1A1A1A] py-3 rounded-lg font-medium hover:bg-[#F8F6F1] transition-all active:scale-[0.99]"
            >
              <Pill className="w-4 h-4" />
              View My Medicines <span className="font-urdu text-xs">/ میری دوائیں</span>
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
