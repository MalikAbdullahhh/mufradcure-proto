import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { diagnosisSessions } from "@/data/mockData";
import { Search, Download, Check, X } from "lucide-react";

export default function DiagnosisHistory() {
  const [selectedId, setSelectedId] = useState(diagnosisSessions[0]?.id);
  const [search, setSearch] = useState("");

  const selected = diagnosisSessions.find((s) => s.id === selectedId) || diagnosisSessions[0];

  const filtered = diagnosisSessions.filter(
    (s) =>
      s.diseaseNameEn.toLowerCase().includes(search.toLowerCase()) ||
      s.diseaseNameUr.includes(search) ||
      s.date.includes(search)
  );

  const statusColor = (s: string) => {
    if (s === "Improved") return "bg-green-50 text-green-700 border-green-200";
    if (s === "Stable") return "bg-blue-50 text-blue-700 border-blue-200";
    return "bg-amber-50 text-amber-700 border-amber-200";
  };

  return (
    <AppLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#1A1A1A]">My Diagnosis History</h1>
          <p className="font-urdu text-xs text-[#6B7280]">میری تشخیص کی تاریخ</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-[#EDE8DF] rounded-lg text-sm text-[#6B7280] hover:bg-white transition-colors">
          <Download className="w-4 h-4" /> Export PDF
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by diagnosis, code, or date..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Session List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50">
            <div className="p-4 border-b border-[#EDE8DF]/50">
              <h2 className="text-sm font-semibold text-[#1A1A1A]">Session List</h2>
              <p className="text-xs text-[#6B7280]">{filtered.length} records</p>
            </div>
            <div className="divide-y divide-[#EDE8DF]/50 max-h-[500px] overflow-y-auto">
              {filtered.map((session) => (
                <button
                  key={session.id}
                  onClick={() => setSelectedId(session.id)}
                  className={`w-full text-left p-4 transition-colors hover:bg-[#F8F6F1]/50 ${
                    selectedId === session.id ? "bg-[#F8F6F1] border-l-[3px] border-[#2D6A4F]" : ""
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-[#6B7280]">{session.date}</span>
                    <div className="w-10 h-10 relative">
                      <svg className="w-10 h-10 -rotate-90">
                        <circle cx="20" cy="20" r="16" fill="none" stroke="#EDE8DF" strokeWidth="3" />
                        <circle
                          cx="20" cy="20" r="16" fill="none" stroke="#2D6A4F" strokeWidth="3"
                          strokeDasharray={100} strokeDashoffset={100 - session.confidence * 100}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-[#2D6A4F]">
                        {Math.round(session.confidence * 100)}%
                      </span>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-[#1A1A1A]">{session.diseaseNameEn}</p>
                  <p className="font-urdu text-xs text-[#6B7280] leading-loose">{session.diseaseNameUr}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="px-2 py-0.5 bg-primary-main text-white text-xs rounded-full font-mono">{session.currentCode}</span>
                    <span className="text-[#6B7280] text-xs">→</span>
                    <span className="px-2 py-0.5 bg-[#E9C46A]/20 text-[#B8860B] text-xs rounded-full font-mono">{session.nextCode}</span>
                    <span className={`ml-auto px-2 py-0.5 text-xs rounded-full border ${statusColor(session.status)}`}>
                      {session.status}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-3">
          {selected && (
            <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-6 animate-slide-in-right">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-lg font-semibold text-[#1A1A1A]">
                    {selected.date} — {selected.diseaseNameEn}
                  </h2>
                  <p className="font-urdu text-xs text-[#6B7280]">{selected.diseaseNameUr}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-primary-main text-white text-xs rounded-full">{selected.currentCode}</span>
                  <span className="text-[#6B7280]">→</span>
                  <span className="px-2 py-0.5 bg-[#E9C46A]/20 text-[#B8860B] text-xs rounded-full">{selected.nextCode}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-[#F8F6F1] rounded-lg p-3 text-center">
                  <p className="text-xs text-[#6B7280] uppercase mb-1">Confidence</p>
                  <p className="text-xl font-bold text-[#2D6A4F]">{Math.round(selected.confidence * 100)}%</p>
                </div>
                <div className="bg-[#F8F6F1] rounded-lg p-3 text-center">
                  <p className="text-xs text-[#6B7280] uppercase mb-1">Primary Organ</p>
                  <p className="text-lg font-semibold text-[#1A1A1A]">{selected.primaryOrgan}</p>
                </div>
                <div className="bg-[#F8F6F1] rounded-lg p-3 text-center">
                  <p className="text-xs text-[#6B7280] uppercase mb-1">Status</p>
                  <span className={`inline-block px-2.5 py-1 text-xs rounded-full border ${statusColor(selected.status)}`}>
                    {selected.status}
                  </span>
                </div>
              </div>

              {/* Medicine */}
              <div className="mb-5">
                <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3 flex items-center gap-2">
                  <Pill className="w-4 h-4 text-[#2D6A4F]" />
                  Prescribed Medicine <span className="font-urdu text-xs text-[#6B7280] font-normal">/ تجویز کردہ دوا</span>
                </h3>
                <div className="bg-[#F8F6F1] rounded-lg p-4">
                  <p className="font-semibold text-[#1A1A1A]">{selected.medicine.nameEn}</p>
                  <p className="font-urdu text-xs text-[#6B7280] mb-3">{selected.medicine.nameUr}</p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div><span className="text-[#6B7280]">Amount:</span> <span className="font-medium">{selected.medicine.amount}</span></div>
                    <div><span className="text-[#6B7280]">Frequency:</span> <span className="font-medium">{selected.medicine.frequency}</span></div>
                    <div><span className="text-[#6B7280]">Timing:</span> <span className="font-medium">{selected.medicine.timing}</span></div>
                    <div><span className="text-[#6B7280]">Duration:</span> <span className="font-medium">{selected.medicine.duration}</span></div>
                  </div>
                </div>
              </div>

              {/* Diet */}
              <div className="mb-5">
                <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">Diet Plan <span className="font-urdu text-xs text-[#6B7280] font-normal">/ غذائی منصوبہ</span></h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex items-center gap-1 mb-2">
                      <Check className="w-3.5 h-3.5 text-green-600" />
                      <span className="text-xs font-medium text-[#1A1A1A]">Recommended</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.dietRecommended.map((d) => (
                        <span key={d} className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full border border-green-200">{d}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 mb-2">
                      <X className="w-3.5 h-3.5 text-red-500" />
                      <span className="text-xs font-medium text-[#1A1A1A]">Avoid</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.dietAvoid.map((d) => (
                        <span key={d} className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded-full border border-red-200">{d}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Organ Status */}
              <div>
                <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">Organ Status</h3>
                <div className="flex flex-wrap gap-2">
                  {selected.organStatus.map((o) => (
                    <span
                      key={o.organ}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                        o.status === "Active"
                          ? "bg-green-50 text-green-700 border border-green-200"
                          : o.status === "Watch"
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : "bg-blue-50 text-blue-700 border border-blue-200"
                      }`}
                    >
                      {o.organ} {o.status}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#6B7280] mt-5 pt-4 border-t border-[#EDE8DF]">
                This record is private and visible only to you.
              </p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

function Pill(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
      <path d="m8.5 8.5 7 7" />
    </svg>
  );
}
