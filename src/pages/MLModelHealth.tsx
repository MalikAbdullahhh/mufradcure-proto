import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { useUI } from "@/context/UIContext";
import { mlModelVersions } from "@/data/mockData";
import { Brain, CheckCircle, Play, RotateCw } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const accuracyData = mlModelVersions.map((v) => ({
  version: v.version,
  accuracy: v.accuracy * 100,
  f1: v.f1Score * 100,
})).reverse();

export default function MLModelHealth() {
  const { addToast } = useUI();
  const [retraining, setRetraining] = useState(false);
  const [retrainProgress, setRetrainProgress] = useState(0);

  const handleRetrain = () => {
    setRetraining(true);
    setRetrainProgress(0);
    addToast("ML model retraining started...", "info");

    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setRetrainProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setRetraining(false);
        addToast("Model retraining completed successfully!", "success");
      }
    }, 500);
  };

  const currentModel = mlModelVersions.find((m) => m.deployed) || mlModelVersions[0];
  const confirmedCases = 73;
  const threshold = 50;

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-2xl font-semibold text-[#1A1A1A]">ML Model Health</h1>
            <p className="font-urdu text-xs text-[#6B7280]">ML ماڈل کی صحت</p>
          </div>
          <span className="flex items-center gap-1 px-2.5 py-1 bg-green-50 text-green-700 text-xs rounded-full border border-green-200">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Operational
          </span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Current Accuracy", value: `${(currentModel.accuracy * 100).toFixed(1)}%`, color: "text-[#2D6A4F]" },
          { label: "Last Trained", value: "3 days ago", color: "text-[#1A1A1A]" },
          { label: "Confirmed Cases", value: `${confirmedCases}/${threshold}`, color: "text-[#2D6A4F]" },
          { label: "Model Version", value: currentModel.version, color: "text-[#1A1A1A]" },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-4 card-hover animate-fade-in-up" style={{ animationDelay: `${i * 0.08}s` }}>
            <p className="text-xs text-[#6B7280] mb-1">{s.label}</p>
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Progress bar for confirmed cases */}
      <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-[#1A1A1A]">Confirmed Cases Toward Next Retrain</span>
          <span className="text-sm font-medium text-[#2D6A4F]">{confirmedCases} / {threshold}</span>
        </div>
        <div className="w-full h-2.5 bg-[#EDE8DF] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#2D6A4F] rounded-full transition-all duration-500"
            style={{ width: `${Math.min((confirmedCases / threshold) * 100, 100)}%` }}
          />
        </div>
        <p className="text-xs text-[#6B7280] mt-2">
          {confirmedCases >= threshold ? "Threshold reached. Retraining enabled." : `${threshold - confirmedCases} more cases needed for retraining.`}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Accuracy Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5">
          <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4">Accuracy History</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={accuracyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDE8DF" />
                <XAxis dataKey="version" tick={{ fontSize: 12 }} />
                <YAxis domain={[80, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="accuracy" fill="#2D6A4F" radius={[4, 4, 0, 0]} />
                <Bar dataKey="f1" fill="#74C69D" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Versions Table */}
        <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5">
          <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4">Model Versions</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[#6B7280] text-xs border-b border-[#EDE8DF] bg-[#F8F6F1]">
                  <th className="px-3 py-2.5 rounded-tl-lg">Version</th>
                  <th className="px-3 py-2.5">Accuracy</th>
                  <th className="px-3 py-2.5">F1 Score</th>
                  <th className="px-3 py-2.5">Records</th>
                  <th className="px-3 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody>
                {mlModelVersions.map((v) => (
                  <tr key={v.version} className={`border-b border-[#EDE8DF]/50 ${v.deployed ? "bg-green-50/50" : ""}`}>
                    <td className="px-3 py-3 font-mono font-medium">{v.version}</td>
                    <td className="px-3 py-3">{(v.accuracy * 100).toFixed(1)}%</td>
                    <td className="px-3 py-3">{(v.f1Score * 100).toFixed(1)}%</td>
                    <td className="px-3 py-3">{v.trainingRecords}</td>
                    <td className="px-3 py-3">
                      {v.deployed ? (
                        <span className="flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-700 text-xs rounded-full border border-green-200">
                          <CheckCircle className="w-3 h-3" /> Deployed
                        </span>
                      ) : (
                        <span className="text-xs text-[#6B7280]">Archived</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Retrain Section */}
      <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Brain className="w-6 h-6 text-[#2D6A4F]" />
            <div>
              <h2 className="text-lg font-semibold text-[#1A1A1A]">Manual Retrain</h2>
              <p className="text-xs text-[#6B7280]">
                {confirmedCases >= threshold
                  ? "Confirmed cases threshold reached. You can manually trigger retraining."
                  : `Need ${threshold - confirmedCases} more confirmed cases to enable retraining.`}
              </p>
            </div>
          </div>
          <button
            onClick={handleRetrain}
            disabled={confirmedCases < threshold || retraining}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
              confirmedCases >= threshold && !retraining
                ? "bg-primary-main text-white hover:bg-[#245C43]"
                : "bg-[#EDE8DF] text-[#6B7280] cursor-not-allowed"
            }`}
          >
            {retraining ? <RotateCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            {retraining ? "Retraining..." : "Start Retrain"}
          </button>
        </div>

        {retraining && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-[#6B7280] mb-1">
              <span>Progress</span>
              <span>{retrainProgress}%</span>
            </div>
            <div className="w-full h-2 bg-[#EDE8DF] rounded-full overflow-hidden">
              <div className="h-full bg-[#2D6A4F] rounded-full transition-all duration-300" style={{ width: `${retrainProgress}%` }} />
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
