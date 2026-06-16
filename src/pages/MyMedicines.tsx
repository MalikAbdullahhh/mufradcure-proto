import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { medicines } from "@/data/mockData";
import { Search, ChevronRight, AlertTriangle } from "lucide-react";

export default function MyMedicines() {
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = medicines.filter(
    (m) =>
      m.nameEn.toLowerCase().includes(search.toLowerCase()) ||
      m.nameUr.includes(search)
  );

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#1A1A1A]">My Medicines</h1>
          <p className="font-urdu text-xs text-[#6B7280]">میری دوائیں</p>
        </div>
        <span className="px-3 py-1 bg-primary-main text-white text-sm rounded-full">{medicines.length} medicines</span>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search medicines..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F]"
        />
      </div>

      {/* Medicine Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((med) => (
          <div key={med.id} className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 overflow-hidden card-hover">
            <div className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="px-2 py-0.5 bg-primary-main text-white text-xs rounded-full">Code {med.code} — {med.organTarget}</span>
                <span className={`px-2 py-0.5 text-xs rounded-full border ${
                  med.status === "Active" ? "bg-green-50 text-green-700 border-green-200" : "bg-[#EDE8DF] text-[#6B7280]"
                }`}>{med.status}</span>
              </div>
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-0.5">{med.nameEn}</h3>
              <p className="font-urdu text-sm text-[#6B7280] mb-4">{med.nameUr}</p>

              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="bg-[#F8F6F1] rounded-lg p-2.5">
                  <p className="text-[10px] text-[#6B7280] uppercase">Amount</p>
                  <p className="text-sm font-medium text-[#1A1A1A]">{med.amount}</p>
                </div>
                <div className="bg-[#F8F6F1] rounded-lg p-2.5">
                  <p className="text-[10px] text-[#6B7280] uppercase">Frequency</p>
                  <p className="text-sm font-medium text-[#1A1A1A]">{med.frequency}</p>
                </div>
                <div className="bg-[#F8F6F1] rounded-lg p-2.5">
                  <p className="text-[10px] text-[#6B7280] uppercase">Timing</p>
                  <p className="text-sm font-medium text-[#1A1A1A]">{med.timing}</p>
                </div>
                <div className="bg-[#F8F6F1] rounded-lg p-2.5">
                  <p className="text-[10px] text-[#6B7280] uppercase">Duration</p>
                  <p className="text-sm font-medium text-[#1A1A1A]">{med.duration}</p>
                </div>
              </div>

              <button
                onClick={() => setExpandedId(expandedId === med.id ? null : med.id)}
                className="text-sm text-[#2D6A4F] hover:underline font-medium flex items-center gap-1"
              >
                View Formula <ChevronRight className={`w-3.5 h-3.5 transition-transform ${expandedId === med.id ? "rotate-90" : ""}`} />
              </button>
            </div>

            {/* Expanded Formula */}
            {expandedId === med.id && (
              <div className="px-5 pb-5 border-t border-[#EDE8DF]/50 pt-4 animate-fade-in">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-3">Formula <span className="font-urdu text-xs text-[#6B7280] font-normal">/ ترکیب</span></h4>
                <div className="space-y-2 mb-4">
                  {med.formula.map((f, i) => (
                    <div key={i} className="flex items-center justify-between bg-[#F8F6F1] rounded-lg p-2.5">
                      <div>
                        <span className="text-sm text-[#1A1A1A]">{f.nameEn}</span>
                        <span className="font-urdu text-xs text-[#6B7280] block">{f.nameUr}</span>
                      </div>
                      <span className="text-sm font-medium text-[#2D6A4F]">{f.qty}</span>
                    </div>
                  ))}
                </div>

                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-2">Preparation <span className="font-urdu text-xs text-[#6B7280] font-normal">/ تیاری</span></h4>
                <ol className="space-y-2 mb-4">
                  {med.preparation.map((p, i) => (
                    <li key={i} className="flex gap-2 text-sm">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#2D6A4F]/10 text-[#2D6A4F] flex items-center justify-center text-xs font-medium">{i + 1}</span>
                      <div>
                        <p className="text-[#1A1A1A]">{p.stepEn}</p>
                        <p className="font-urdu text-xs text-[#6B7280]">{p.stepUr}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-700">{med.contraindications}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
