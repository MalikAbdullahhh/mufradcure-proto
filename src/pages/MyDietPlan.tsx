import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { dietPlanData } from "@/data/mockData";
import { Apple, Pill, Check, Clock } from "lucide-react";

export default function MyDietPlan() {
  const [activeTab, setActiveTab] = useState<"diet" | "medicine">("diet");

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#1A1A1A]">Diet &amp; Medicine Plan</h1>
          <p className="font-urdu text-xs text-[#6B7280]">غذا اور دوا کا منصوبہ</p>
        </div>
      </div>

      {/* Progress Ring */}
      <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-6 mb-6">
        <div className="flex items-center gap-6">
          <div className="relative w-24 h-24 flex-shrink-0">
            <svg className="w-24 h-24 -rotate-90">
              <circle cx="48" cy="48" r="40" fill="none" stroke="#EDE8DF" strokeWidth="8" />
              <circle
                cx="48" cy="48" r="40" fill="none" stroke="#2D6A4F" strokeWidth="8"
                strokeDasharray={251} strokeDashoffset={251 - (dietPlanData.progress / 100) * 251}
                strokeLinecap="round" className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-bold text-[#2D6A4F]">{dietPlanData.progress}%</span>
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#1A1A1A]">Diet Plan Progress</h2>
            <p className="font-urdu text-xs text-[#6B7280]">غذا کا پیشوا</p>
            <p className="text-sm text-[#6B7280] mt-1">You are on track with your prescribed plan</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab("diet")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            activeTab === "diet" ? "bg-primary-main text-white" : "bg-white text-[#6B7280] border border-[#EDE8DF] hover:bg-[#F8F6F1]"
          }`}
        >
          <Apple className="w-4 h-4" /> Diet <span className="font-urdu text-xs">/ غذا</span>
        </button>
        <button
          onClick={() => setActiveTab("medicine")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            activeTab === "medicine" ? "bg-primary-main text-white" : "bg-white text-[#6B7280] border border-[#EDE8DF] hover:bg-[#F8F6F1]"
          }`}
        >
          <Pill className="w-4 h-4" /> Medicines <span className="font-urdu text-xs">/ دوائیں</span>
        </button>
      </div>

      {/* Content */}
      {activeTab === "diet" ? (
        <div className="space-y-4 animate-fade-in">
          {dietPlanData.meals.map((meal, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5 card-hover">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#2D6A4F]/10 rounded-lg">
                    <Apple className="w-5 h-5 text-[#2D6A4F]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1A1A1A]">{meal.nameEn} <span className="font-urdu text-xs text-[#6B7280] font-normal">/ {meal.nameUr}</span></h3>
                    <p className="text-sm text-[#6B7280] mt-0.5">{meal.items}</p>
                    <p className="font-urdu text-xs text-[#6B7280]/70">{meal.itemsUr}</p>
                  </div>
                </div>
                <span className="flex items-center gap-1 px-3 py-1 bg-[#F8F6F1] rounded-full text-xs text-[#6B7280]">
                  <Clock className="w-3 h-3" /> {meal.time}
                </span>
              </div>
            </div>
          ))}

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
            <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-sm text-blue-800 font-medium">Hydration Reminder</p>
              <p className="text-xs text-blue-600 mt-0.5">Drink 8 glasses of water daily. پانی دن میں 8 گلاس پئیں۔</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4 animate-fade-in">
          {dietPlanData.medicines.map((med, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5 card-hover">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#2D6A4F]/10 rounded-lg">
                    <Pill className="w-5 h-5 text-[#2D6A4F]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1A1A1A]">{med.nameEn} <span className="font-urdu text-xs text-[#6B7280] font-normal">/ {med.nameUr}</span></h3>
                    <p className="text-sm text-[#6B7280] mt-0.5">{med.dosage}</p>
                    <p className="font-urdu text-xs text-[#6B7280]/70">{med.dosageUr}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-[#F8F6F1] rounded-full text-xs text-[#6B7280]">{med.timing}</span>
                  <button className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                    med.adherence ? "bg-green-500 text-white" : "bg-[#EDE8DF] text-[#6B7280]"
                  }`}>
                    {med.adherence && <Check className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <p className="text-sm text-amber-800 font-medium">Medication Warning</p>
              <p className="text-xs text-amber-600 mt-0.5">Avoid taking medicines on an empty stomach. خالی پیٹ دوائیں نہ لیں۔</p>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
