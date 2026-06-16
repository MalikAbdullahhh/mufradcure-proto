import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { systemLogs } from "@/data/mockData";
import { Search, ShieldCheck, AlertTriangle, AlertCircle, Info } from "lucide-react";

export default function SystemLogs() {
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("All");

  const levels = ["All", "INFO", "WARNING", "ERROR"];

  const filtered = systemLogs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(search.toLowerCase()) ||
      log.source.toLowerCase().includes(search.toLowerCase()) ||
      log.user.toLowerCase().includes(search.toLowerCase());
    const matchesLevel = levelFilter === "All" || log.level === levelFilter;
    return matchesSearch && matchesLevel;
  });

  const levelConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
    INFO: { icon: Info, color: "text-blue-600", bg: "bg-blue-50 border-blue-200" },
    WARNING: { icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50 border-amber-200" },
    ERROR: { icon: AlertCircle, color: "text-red-600", bg: "bg-red-50 border-red-200" },
  };

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#1A1A1A]">System Logs</h1>
          <p className="font-urdu text-xs text-[#6B7280]">سسٹم لاگز</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search logs..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F]"
            />
          </div>
          <div className="flex gap-1">
            {levels.map((l) => (
              <button
                key={l}
                onClick={() => setLevelFilter(l)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  levelFilter === l
                    ? "bg-primary-main text-white"
                    : "bg-[#F8F6F1] text-[#6B7280] border border-[#EDE8DF] hover:bg-[#EDE8DF]"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[#6B7280] text-xs border-b border-[#EDE8DF] bg-[#F8F6F1]">
                <th className="px-4 py-3 font-medium">Timestamp</th>
                <th className="px-4 py-3 font-medium">Level</th>
                <th className="px-4 py-3 font-medium">Source</th>
                <th className="px-4 py-3 font-medium">Message</th>
                <th className="px-4 py-3 font-medium">User</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => {
                const config = levelConfig[log.level] || levelConfig.INFO;
                const LevelIcon = config.icon;
                return (
                  <tr key={log.id} className="border-b border-[#EDE8DF]/50 hover:bg-[#F8F6F1]/30 transition-colors">
                    <td className="px-4 py-3 text-[#6B7280] font-mono text-xs whitespace-nowrap">{log.timestamp}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full border ${config.bg} ${config.color}`}>
                        <LevelIcon className="w-3 h-3" /> {log.level}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 bg-[#EDE8DF] text-[#6B7280] text-xs rounded">{log.source}</span>
                    </td>
                    <td className="px-4 py-3 text-[#1A1A1A] max-w-md truncate">{log.message}</td>
                    <td className="px-4 py-3 text-[#6B7280]">{log.user}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-10 text-[#6B7280]">
            <ShieldCheck className="w-10 h-10 mx-auto mb-2 opacity-40" />
            <p>No logs match your filters</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
