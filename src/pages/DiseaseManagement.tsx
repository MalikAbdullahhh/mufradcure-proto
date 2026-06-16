import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { useUI } from "@/context/UIContext";
import { diseases } from "@/data/mockData";
import { Search, Plus, Edit2, CheckCircle, Clock, AlertCircle, Save } from "lucide-react";

export default function DiseaseManagement() {
  const { addToast } = useUI();
  const [search, setSearch] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const filtered = diseases.filter(
    (d) =>
      d.nameEn.toLowerCase().includes(search.toLowerCase()) ||
      d.nameUr.includes(search)
  );

  const statusConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
    Approved: { icon: CheckCircle, color: "text-green-700", bg: "bg-green-50 border-green-200" },
    Pending: { icon: Clock, color: "text-amber-700", bg: "bg-amber-50 border-amber-200" },
    "Needs Revision": { icon: AlertCircle, color: "text-red-700", bg: "bg-red-50 border-red-200" },
  };

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#1A1A1A]">Disease Records</h1>
          <p className="font-urdu text-xs text-[#6B7280]">بیماریوں کے ریکارڈ</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 bg-primary-main text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-[#245C43] transition-all"
        >
          <Plus className="w-4 h-4" /> Add Disease <span className="font-urdu text-xs">/ نئی بیماری</span>
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5 mb-6 animate-fade-in-up">
          <h3 className="font-semibold text-[#1A1A1A] mb-4">New Disease Entry</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input type="text" placeholder="Disease Name (EN)" className="px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm" />
            <input type="text" placeholder="Disease Name (UR)" className="px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm font-urdu" />
            <select className="px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm">
              <option>Mizaaj Code</option>
              {[1,2,3,4,5,6].map(c => <option key={c}>Code {c}</option>)}
            </select>
          </div>
          <div className="flex gap-2 mt-3">
            <button onClick={() => { addToast("Disease added!", "success"); setShowAddForm(false); }} className="flex items-center gap-1 bg-primary-main text-white px-4 py-2 rounded-lg text-sm hover:bg-[#245C43]">
              <Save className="w-3.5 h-3.5" /> Save
            </button>
            <button onClick={() => setShowAddForm(false)} className="px-4 py-2 border border-[#EDE8DF] rounded-lg text-sm text-[#6B7280] hover:bg-[#F8F6F1]">Cancel</button>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search diseases..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F]"
        />
      </div>

      {/* Disease Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((disease) => {
          const status = statusConfig[disease.status] || statusConfig.Pending;
          const StatusIcon = status.icon;
          return (
            <div key={disease.id} className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5 card-hover">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-primary-main text-white text-xs rounded-full font-mono">{disease.code}</span>
                  <span className={`flex items-center gap-1 px-2 py-0.5 text-xs rounded-full border ${status.bg} ${status.color}`}>
                    <StatusIcon className="w-3 h-3" /> {disease.status}
                  </span>
                </div>
                <button className="p-1.5 hover:bg-[#EDE8DF] rounded transition-colors">
                  <Edit2 className="w-3.5 h-3.5 text-[#6B7280]" />
                </button>
              </div>
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-0.5">{disease.nameEn}</h3>
              <p className="font-urdu text-sm text-[#6B7280] mb-3">{disease.nameUr}</p>
              <div className="flex items-center gap-3 text-xs text-[#6B7280]">
                <span>Organ: <span className="font-medium text-[#1A1A1A]">{disease.organCategory}</span></span>
                <span>Confidence: <span className="font-medium text-[#2D6A4F]">{Math.round(disease.confidence * 100)}%</span></span>
              </div>
            </div>
          );
        })}
      </div>
    </AppLayout>
  );
}
