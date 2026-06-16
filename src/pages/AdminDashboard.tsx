import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { adminPatients, systemActivity } from "@/data/mockData";
import { Users, Pill, Activity, Brain, ShieldCheck, Search, Eye } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const pieData = [
  { name: "Code 1", value: 8, color: "#2D6A4F" },
  { name: "Code 2", value: 12, color: "#40916C" },
  { name: "Code 3", value: 18, color: "#52B788" },
  { name: "Code 4", value: 22, color: "#74C69D" },
  { name: "Code 5", value: 25, color: "#E9C46A" },
  { name: "Code 6", value: 15, color: "#F4A261" },
];

export default function AdminDashboard() {
  const navigate = useNavigate();

  const stats = [
    { label: "Total Patients", labelUr: "کل مریض", value: "1,247", icon: Users, badge: null },
    { label: "Total Medicines", labelUr: "کل دوائیں", value: "38", icon: Pill, badge: null },
    { label: "Active Sessions", labelUr: "فعال سیشنز", value: "8", icon: Activity, badge: "Today" },
    { label: "ML Accuracy", labelUr: "ML درستگی", value: "94.2%", icon: Brain, badge: "High" },
    { label: "System Health", labelUr: "سسٹم کی صحت", value: "99%", icon: ShieldCheck, badge: "Stable" },
  ];

  const activityIcon = (type: string) => {
    switch (type) {
      case "info": return <ShieldCheck className="w-4 h-4 text-blue-500" />;
      case "user": return <Users className="w-4 h-4 text-[#2D6A4F]" />;
      case "update": return <Pill className="w-4 h-4 text-[#E9C46A]" />;
      case "ml": return <Brain className="w-4 h-4 text-purple-500" />;
      default: return <Activity className="w-4 h-4 text-[#6B7280]" />;
    }
  };

  return (
    <AppLayout>
      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-4 shadow-sm border border-[#EDE8DF]/50 card-hover animate-fade-in-up"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="p-2 rounded-lg bg-[#2D6A4F]/10">
                <stat.icon className="w-4 h-4 text-[#2D6A4F]" />
              </div>
              {stat.badge && (
                <span className={`px-2 py-0.5 text-[10px] rounded-full ${
                  stat.badge === "High" || stat.badge === "Stable"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-[#EDE8DF] text-[#6B7280]"
                }`}>
                  {stat.badge}
                </span>
              )}
            </div>
            <p className="text-xl font-bold text-[#1A1A1A]">{stat.value}</p>
            <p className="text-xs text-[#6B7280]">{stat.label}</p>
            <p className="font-urdu text-[10px] text-[#6B7280]/70 leading-loose">{stat.labelUr}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Patient Database */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 animate-fade-in-up stagger-2">
          <div className="p-5 border-b border-[#EDE8DF]/50">
            <h2 className="text-lg font-semibold text-[#1A1A1A]">Patient Database Overview</h2>
            <p className="font-urdu text-xs text-[#6B7280]">مریضوں کا ڈیٹا بیس</p>
          </div>

          <div className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
              <input
                type="text"
                placeholder="Search by name, ID, or phone..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F]"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[#6B7280] text-xs border-b border-[#EDE8DF] bg-[#F8F6F1]">
                    <th className="px-3 py-2.5 font-medium rounded-tl-lg">ID</th>
                    <th className="px-3 py-2.5 font-medium">Name</th>
                    <th className="px-3 py-2.5 font-medium">Code</th>
                    <th className="px-3 py-2.5 font-medium">Sessions</th>
                    <th className="px-3 py-2.5 font-medium">Last Diagnosis</th>
                    <th className="px-3 py-2.5 font-medium">Status</th>
                    <th className="px-3 py-2.5 font-medium rounded-tr-lg"></th>
                  </tr>
                </thead>
                <tbody>
                  {adminPatients.slice(0, 5).map((p) => (
                    <tr key={p.id} className="border-b border-[#EDE8DF]/50 hover:bg-[#F8F6F1]/30">
                      <td className="px-3 py-3 text-[#6B7280] font-mono text-xs">{p.id}</td>
                      <td className="px-3 py-3 font-medium text-[#1A1A1A]">{p.name}</td>
                      <td className="px-3 py-3">
                        <span className="px-2 py-0.5 bg-primary-main text-white text-xs rounded-full font-mono">{p.code}</span>
                      </td>
                      <td className="px-3 py-3">{p.sessions}</td>
                      <td className="px-3 py-3">{p.lastDiagnosis}</td>
                      <td className="px-3 py-3">
                        <span className="px-2 py-0.5 bg-green-50 text-green-700 text-xs rounded-full border border-green-200">{p.status}</span>
                      </td>
                      <td className="px-3 py-3">
                        <button
                          onClick={() => navigate("/admin/patients")}
                          className="p-1.5 hover:bg-[#EDE8DF] rounded transition-colors"
                        >
                          <Eye className="w-4 h-4 text-[#6B7280]" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between mt-4 text-xs text-[#6B7280]">
              <span>Showing 5 of {adminPatients.length} records</span>
              <div className="flex gap-1">
                <button className="px-2.5 py-1 border border-[#EDE8DF] rounded hover:bg-[#F8F6F1]">1</button>
                <button className="px-2.5 py-1 border border-[#EDE8DF] rounded hover:bg-[#F8F6F1]">2</button>
                <button className="px-2.5 py-1 border border-[#EDE8DF] rounded hover:bg-[#F8F6F1]">3</button>
                <span className="px-1">...</span>
                <button className="px-2.5 py-1 border border-[#EDE8DF] rounded hover:bg-[#F8F6F1]">Next</button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Mizaaj Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5 animate-fade-in-up stagger-3">
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4">Mizaaj Distribution</h2>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie
                    data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                    paddingAngle={2} dataKey="value" stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="ml-4 space-y-1.5">
                {pieData.map((d) => (
                  <div key={d.name} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                    <span className="text-xs text-[#6B7280]">{d.name}: {d.value}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center mt-2">
              <p className="text-sm text-[#6B7280]">Total <span className="font-semibold text-[#1A1A1A]">1,247</span></p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5 animate-fade-in-up stagger-4">
            <h2 className="text-lg font-semibold text-[#1A1A1A] mb-0.5">Recent System Activity</h2>
            <p className="font-urdu text-[10px] text-[#6B7280] mb-4 leading-loose">حالیہ سرگرمیاں</p>

            <div className="space-y-3">
              {systemActivity.map((a) => (
                <div key={a.id} className="flex items-start gap-3">
                  <div className="p-1.5 bg-[#F8F6F1] rounded-lg flex-shrink-0">
                    {activityIcon(a.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#1A1A1A] leading-relaxed">{a.message}</p>
                    <p className="text-[10px] text-[#6B7280] mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
