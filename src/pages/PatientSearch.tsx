import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { adminPatients, diagnosisSessions } from "@/data/mockData";
import { Search, Users, Activity, Calendar, ChevronRight } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const timelineData = [
  { session: 1, code: 1 },
  { session: 2, code: 2 },
  { session: 3, code: 3 },
  { session: 4, code: 4 },
  { session: 5, code: 5 },
  { session: 6, code: 5 },
];

export default function PatientSearch() {
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

  const filtered = adminPatients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase())
  );

  const patient = adminPatients.find((p) => p.id === selectedPatient);

  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#1A1A1A]">Patient Search</h1>
        <p className="font-urdu text-xs text-[#6B7280]">مریض تلاش</p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, ID, or phone..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F]"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 overflow-hidden">
            <div className="p-4 border-b border-[#EDE8DF]/50">
              <p className="text-sm text-[#6B7280]">{filtered.length} patients found</p>
            </div>
            <div className="divide-y divide-[#EDE8DF]/50 max-h-[500px] overflow-y-auto">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPatient(p.id)}
                  className={`w-full text-left p-4 flex items-center gap-3 transition-colors hover:bg-[#F8F6F1]/50 ${
                    selectedPatient === p.id ? "bg-[#F8F6F1] border-l-[3px] border-[#2D6A4F]" : ""
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-[#2D6A4F]/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-[#2D6A4F]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#1A1A1A] truncate">{p.name}</p>
                    <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                      <span className="font-mono">{p.id}</span>
                      <span>Code {p.code}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#6B7280] flex-shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Patient Detail */}
        <div className="lg:col-span-2">
          {patient ? (
            <div className="space-y-6">
              {/* Profile Card */}
              <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5 animate-slide-in-right">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full bg-[#2D6A4F]/10 flex items-center justify-center">
                    <Users className="w-7 h-7 text-[#2D6A4F]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-[#1A1A1A]">{patient.name}</h2>
                    <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                      <span className="font-mono">{patient.id}</span>
                      <span className="px-2 py-0.5 bg-primary-main text-white text-xs rounded-full">Code {patient.code}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-[#F8F6F1] rounded-lg p-3 text-center">
                    <Activity className="w-5 h-5 text-[#2D6A4F] mx-auto mb-1" />
                    <p className="text-lg font-bold text-[#1A1A1A]">{patient.sessions}</p>
                    <p className="text-xs text-[#6B7280]">Sessions</p>
                  </div>
                  <div className="bg-[#F8F6F1] rounded-lg p-3 text-center">
                    <Calendar className="w-5 h-5 text-[#2D6A4F] mx-auto mb-1" />
                    <p className="text-lg font-bold text-[#1A1A1A]">{patient.code}</p>
                    <p className="text-xs text-[#6B7280]">Current Code</p>
                  </div>
                  <div className="bg-[#F8F6F1] rounded-lg p-3 text-center">
                    <Users className="w-5 h-5 text-[#2D6A4F] mx-auto mb-1" />
                    <p className="text-lg font-bold text-[#1A1A1A]">{patient.lastDiagnosis}</p>
                    <p className="text-xs text-[#6B7280]">Last Diagnosis</p>
                  </div>
                </div>
              </div>

              {/* Mizaaj Timeline */}
              <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5">
                <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Mizaaj Timeline</h3>
                <p className="font-urdu text-xs text-[#6B7280] mb-4">مزاج کی تاریخ</p>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={timelineData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#EDE8DF" />
                      <XAxis dataKey="session" tick={{ fontSize: 12 }} />
                      <YAxis domain={[0, 6]} tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="code" stroke="#2D6A4F" strokeWidth={2} dot={{ fill: "#2D6A4F", r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Session History */}
              <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5">
                <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Session History</h3>
                <div className="space-y-2">
                  {diagnosisSessions.slice(0, 3).map((s) => (
                    <div key={s.id} className="flex items-center justify-between p-3 bg-[#F8F6F1] rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-[#1A1A1A]">{s.diseaseNameEn}</p>
                        <p className="text-xs text-[#6B7280]">{s.date}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-primary-main text-white text-xs rounded-full">{s.currentCode}</span>
                        <span className="text-[#6B7280]">→</span>
                        <span className="px-2 py-0.5 bg-[#E9C46A]/20 text-[#B8860B] text-xs rounded-full">{s.nextCode}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-10 text-center">
              <Users className="w-12 h-12 text-[#6B7280] mx-auto mb-3 opacity-40" />
              <p className="text-[#6B7280]">Select a patient to view their progression</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
