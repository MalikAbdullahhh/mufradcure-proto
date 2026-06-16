import { useNavigate } from "react-router-dom";
import { useDiagnosis } from "@/context/DiagnosisContext";
import AppLayout from "@/components/AppLayout";
import { Activity, ArrowRight, Bookmark, Printer, Check, X } from "lucide-react";

function CircularProgress({ value, size = 120, strokeWidth = 8, children }: { value: number; size?: number; strokeWidth?: number; children?: React.ReactNode }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#EDE8DF" strokeWidth={strokeWidth} />
        <circle
          cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke="#2D6A4F" strokeWidth={strokeWidth} strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

export default function DiagnosisResults() {
  const navigate = useNavigate();
  const { result } = useDiagnosis();

  if (!result) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center py-20">
          <Activity className="w-12 h-12 text-[#6B7280] mb-4" />
          <p className="text-lg text-[#1A1A1A] mb-2">No diagnosis results available</p>
          <button onClick={() => navigate("/patient/diagnose")} className="text-[#2D6A4F] hover:underline">
            Start a new diagnosis
          </button>
        </div>
      </AppLayout>
    );
  }

  const confidencePct = Math.round(result.confidence * 100);
  const rulePct = Math.round(result.ruleConfidence * 100);
  const mlPct = Math.round(result.mlConfidence * 100);

  const badgeColor = result.confidenceLabel === "High"
    ? "bg-green-50 text-green-700 border-green-200"
    : result.confidenceLabel === "Moderate"
    ? "bg-amber-50 text-amber-700 border-amber-200"
    : "bg-red-50 text-red-700 border-red-200";

  return (
    <AppLayout>
      {/* Breadcrumb */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-sm text-[#6B7280]">
          <span className="cursor-pointer hover:text-[#2D6A4F]" onClick={() => navigate("/patient")}>Dashboard</span>
          <span>/</span>
          <span className="cursor-pointer hover:text-[#2D6A4F]" onClick={() => navigate("/patient/diagnose")}>New Diagnosis</span>
          <span>/</span>
          <span className="text-[#1A1A1A] font-medium">Results</span>
          <span className="font-urdu text-xs text-[#6B7280]">/ نتائج</span>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 border border-[#EDE8DF] rounded-lg text-sm text-[#6B7280] hover:bg-white transition-colors">
            <Bookmark className="w-3.5 h-3.5" /> Save
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 border border-[#EDE8DF] rounded-lg text-sm text-[#6B7280] hover:bg-white transition-colors">
            <Printer className="w-3.5 h-3.5" /> Print
          </button>
        </div>
      </div>

      {/* Top Row: 3 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        {/* Mizaaj State */}
        <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-6 text-center animate-fade-in-up">
          <h3 className="text-sm font-medium text-[#6B7280] mb-1">Mizaaj State</h3>
          <p className="font-urdu text-[10px] text-[#6B7280] mb-4 leading-loose">مزاج کی حالت</p>

          <div className="flex justify-center mb-4">
            <CircularProgress value={(result.mizaajCode / 6) * 100}>
              <div className="text-center">
                <span className="text-2xl font-bold text-[#1A1A1A]">Code {result.mizaajCode}</span>
              </div>
            </CircularProgress>
          </div>

          <p className="text-lg font-semibold text-[#1A1A1A] mb-0.5">{result.mizaajNameEn}</p>
          <p className="font-urdu text-sm text-[#6B7280] mb-4">{result.mizaajNameUr}</p>

          <div className="flex justify-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 bg-[#2D6A4F]/10 text-[#2D6A4F] text-xs rounded-full font-medium">
              {result.tehreekOrgan} — Tehreek
            </span>
            <span className="px-2.5 py-1 border border-[#EDE8DF] text-[#6B7280] text-xs rounded-full">
              {result.taskeenOrgan} — Taskeen
            </span>
          </div>
        </div>

        {/* Treatment Path */}
        <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-6 animate-fade-in-up stagger-1">
          <h3 className="text-sm font-medium text-[#6B7280] mb-1">Treatment Path</h3>
          <p className="font-urdu text-[10px] text-[#6B7280] mb-5 leading-loose">علاج کا راستہ</p>

          <div className="text-center mb-4">
            <span className="text-xs text-[#6B7280]">Next Mizaaj</span>
            <p className="text-xl font-bold text-[#E9C46A]">Code {result.nextCode}</p>
          </div>

          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-14 h-14 rounded-full bg-[#2D6A4F] text-white flex items-center justify-center text-lg font-bold">
              {result.mizaajCode}
            </div>
            <ArrowRight className="w-6 h-6 text-[#6B7280]" />
            <div className="w-14 h-14 rounded-full border-2 border-[#E9C46A] text-[#E9C46A] flex items-center justify-center text-lg font-bold">
              {result.nextCode}
            </div>
          </div>

          <p className="text-xs text-[#1A1A1A] text-center mb-1">
            Current: Code {result.mizaajCode}, Forward-only progression
          </p>
          <p className="font-urdu text-[10px] text-[#6B7280] text-center leading-loose">
            علاج کا راستہ آگے کی طرف ہے
          </p>

          {result.ruleMlAgreement && (
            <div className="mt-4 px-3 py-2 bg-green-50 border border-green-200 rounded-lg text-center">
              <span className="text-xs font-medium text-green-700">High Agreement — Both engines concur</span>
            </div>
          )}
        </div>

        {/* Diagnosis */}
        <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-6 text-center animate-fade-in-up stagger-2">
          <h3 className="text-sm font-medium text-[#6B7280] mb-1">Diagnosis</h3>
          <p className="font-urdu text-[10px] text-[#6B7280] mb-4 leading-loose">تشخیص</p>

          <div className="flex justify-center mb-4">
            <CircularProgress value={confidencePct}>
              <div className="text-center">
                <span className="text-2xl font-bold text-[#2D6A4F]">{confidencePct}%</span>
              </div>
            </CircularProgress>
          </div>

          <p className="text-xl font-semibold text-[#1A1A1A] mb-0.5">
            {result.topDisease.nameEn} ({result.topDisease.nameUr})
          </p>
          <p className="font-urdu text-sm text-[#6B7280] mb-3">{result.topDisease.nameUr}</p>

          <span className={`inline-block px-3 py-1 text-xs rounded-full border font-medium mb-2 ${badgeColor}`}>
            {result.confidenceLabel} confidence
          </span>

          <p className="text-xs text-[#6B7280] mt-2">
            Rule: {rulePct}% | ML: {mlPct}%
          </p>

          <div className="mt-3 pt-3 border-t border-[#EDE8DF]">
            <p className="text-xs text-[#6B7280]">Primary organ: {result.topDisease.organCategory}</p>
          </div>
        </div>
      </div>

      {/* Bottom Row: Medicine + Diet */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Prescribed Medicines */}
        <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-6 animate-fade-in-up stagger-3">
          <h3 className="text-lg font-semibold text-[#1A1A1A] mb-0.5">Prescribed Medicines</h3>
          <p className="font-urdu text-[10px] text-[#6B7280] mb-5 leading-loose">تجویز کردہ دوائیں</p>

          <div className="bg-[#F8F6F1] rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2 py-0.5 bg-primary-main text-white text-xs rounded-full">Code {result.medicine.code} — {result.medicine.organTarget}</span>
            </div>
            <h4 className="text-lg font-semibold text-[#1A1A1A] mb-0.5">{result.medicine.nameEn}</h4>
            <p className="font-urdu text-sm text-[#6B7280] mb-4">{result.medicine.nameUr}</p>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-lg p-3">
                <p className="text-xs text-[#6B7280] uppercase tracking-wide mb-1">Amount</p>
                <p className="text-sm font-semibold text-[#1A1A1A]">{result.medicine.amount}</p>
                <p className="font-urdu text-[10px] text-[#6B7280]">مقدار</p>
              </div>
              <div className="bg-white rounded-lg p-3">
                <p className="text-xs text-[#6B7280] uppercase tracking-wide mb-1">Frequency</p>
                <p className="text-sm font-semibold text-[#1A1A1A]">{result.medicine.frequency}</p>
                <p className="font-urdu text-[10px] text-[#6B7280]">تعدد</p>
              </div>
              <div className="bg-white rounded-lg p-3">
                <p className="text-xs text-[#6B7280] uppercase tracking-wide mb-1">Timing</p>
                <p className="text-sm font-semibold text-[#1A1A1A]">{result.medicine.timing}</p>
                <p className="font-urdu text-[10px] text-[#6B7280]">وقت</p>
              </div>
              <div className="bg-white rounded-lg p-3">
                <p className="text-xs text-[#6B7280] uppercase tracking-wide mb-1">Duration</p>
                <p className="text-sm font-semibold text-[#1A1A1A]">{result.medicine.duration}</p>
                <p className="font-urdu text-[10px] text-[#6B7280]">مدت</p>
              </div>
            </div>

            <button
              onClick={() => navigate("/patient/medicines")}
              className="mt-4 text-sm text-[#2D6A4F] hover:underline font-medium"
            >
              View Full Formula →
            </button>
          </div>
        </div>

        {/* Diet Plan */}
        <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-6 animate-fade-in-up stagger-4">
          <h3 className="text-lg font-semibold text-[#1A1A1A] mb-0.5">Diet Plan</h3>
          <p className="font-urdu text-[10px] text-[#6B7280] mb-5 leading-loose">غذائی منصوبہ</p>

          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center">
                <Check className="w-3.5 h-3.5 text-green-600" />
              </div>
              <h4 className="text-sm font-semibold text-[#1A1A1A]">Recommended</h4>
              <span className="font-urdu text-[10px] text-[#6B7280]">تجویز کردہ</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.dietRecommended.map((item) => (
                <span key={item} className="px-3 py-1.5 bg-green-50 text-green-700 text-sm rounded-full border border-green-200">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full bg-red-50 flex items-center justify-center">
                <X className="w-3.5 h-3.5 text-red-500" />
              </div>
              <h4 className="text-sm font-semibold text-[#1A1A1A]">Avoid</h4>
              <span className="font-urdu text-[10px] text-[#6B7280]">پرہیز</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.dietAvoid.map((item) => (
                <span key={item} className="px-3 py-1.5 bg-red-50 text-red-700 text-sm rounded-full border border-red-200">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
