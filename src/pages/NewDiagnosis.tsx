import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useDiagnosis } from "@/context/DiagnosisContext";
import { useUI } from "@/context/UIContext";
import AppLayout from "@/components/AppLayout";
import { nabzOptions, boulOptions, zabanOptions, symptoms } from "@/data/mockData";
import {
  Activity, Droplets, Grip, Search, X, Stethoscope,
  ChevronDown, ChevronUp
} from "lucide-react";

export default function NewDiagnosis() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const diagnosis = useDiagnosis();
  const { addToast } = useUI();

  const [expandedSection, setExpandedSection] = useState<string | null>("nabz");
  const [symptomSearch, setSymptomSearch] = useState("");
  const [showSymptomDropdown, setShowSymptomDropdown] = useState(false);

  const filteredSymptoms = useMemo(() => {
    return symptoms.filter(
      (s) =>
        !diagnosis.formData.symptoms.find((sel) => sel.id === s.id) &&
        (s.nameEn.toLowerCase().includes(symptomSearch.toLowerCase()) ||
          s.nameUr.includes(symptomSearch))
    );
  }, [symptomSearch, diagnosis.formData.symptoms]);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const isFormComplete =
    Object.values(diagnosis.formData.nabz).every((v) => v) &&
    Object.values(diagnosis.formData.boul).every((v) => v) &&
    Object.values(diagnosis.formData.zaban).every((v) => v) &&
    diagnosis.formData.symptoms.length > 0 &&
    diagnosis.formData.disclaimerAcknowledged;

  const handleGetDiagnosis = () => {
    if (!isFormComplete) {
      addToast("Please complete all sections and acknowledge the disclaimer", "error");
      return;
    }
    diagnosis.runDiagnosis();
    addToast("Diagnosis completed successfully!", "success");
    navigate("/patient/results");
  };

  // Section Card Component
  const SectionCard = ({
    id, icon: Icon, title, titleUr, subtitle, children
  }: {
    id: string; icon: React.ElementType; title: string; titleUr: string; subtitle: string;
    children: React.ReactNode;
  }) => (
    <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 overflow-hidden mb-4">
      <button
        onClick={() => toggleSection(id)}
        className="w-full flex items-center justify-between p-5 hover:bg-[#F8F6F1]/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[#2D6A4F]/10">
            <Icon className="w-5 h-5 text-[#2D6A4F]" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-[#1A1A1A]">{title}</h3>
            <p className="text-xs text-[#6B7280]">{subtitle}</p>
          </div>
          <span className="font-urdu text-[10px] text-[#6B7280] leading-loose ml-2">{titleUr}</span>
        </div>
        {expandedSection === id ? <ChevronUp className="w-5 h-5 text-[#6B7280]" /> : <ChevronDown className="w-5 h-5 text-[#6B7280]" />}
      </button>
      {expandedSection === id && <div className="px-5 pb-5">{children}</div>}
    </div>
  );

  // Button Group Selector
  const ButtonGroup = ({
    label, labelUr, options, value, onChange
  }: {
    label: string; labelUr: string; options: string[]; value: string; onChange: (v: string) => void;
  }) => (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-[#1A1A1A]">{label}</span>
        <span className="font-urdu text-[10px] text-[#6B7280]">{labelUr}</span>
      </div>
      <div className="flex gap-2 flex-wrap">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              value === opt
                ? "bg-primary-main text-white shadow-sm scale-[1.02]"
                : "bg-[#EDE8DF] text-[#6B7280] hover:bg-[#2D6A4F]/10 hover:text-[#2D6A4F]"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <AppLayout>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-4">
        <span className="cursor-pointer hover:text-[#2D6A4F]" onClick={() => navigate("/patient")}>Dashboard</span>
        <span>/</span>
        <span className="text-[#1A1A1A] font-medium">New Diagnosis</span>
        <span className="font-urdu text-xs text-[#6B7280]">/ نئی تشخیص</span>
      </div>

      {/* Patient Info Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-4 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={user?.avatar} alt={user?.name} className="w-10 h-10 rounded-full object-cover" />
          <div>
            <p className="text-sm font-medium text-[#1A1A1A]">{user?.name} — Code {user?.mizaajCode}</p>
            <p className="text-xs text-[#6B7280]">You are submitting this diagnosis for your own record only</p>
          </div>
        </div>
        <span className="px-3 py-1 bg-green-50 text-green-700 text-xs rounded-full border border-green-200 flex items-center gap-1">
          <Activity className="w-3 h-3" /> Patient Identity Verified
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Nabz + Boul */}
        <div>
          {/* Nabz Section */}
          <SectionCard id="nabz" icon={Activity} title="Nabz / Pulse" titleUr="نبض" subtitle="Pulse, rhythm, and strength assessment">
            <ButtonGroup label="Speed" labelUr="رفتار" options={nabzOptions.speed} value={diagnosis.formData.nabz.speed} onChange={(v) => diagnosis.updateNabz("speed", v)} />
            <ButtonGroup label="Strength" labelUr="طاقت" options={nabzOptions.strength} value={diagnosis.formData.nabz.strength} onChange={(v) => diagnosis.updateNabz("strength", v)} />
            <ButtonGroup label="Quality" labelUr="معیار" options={nabzOptions.quality} value={diagnosis.formData.nabz.quality} onChange={(v) => diagnosis.updateNabz("quality", v)} />
            <ButtonGroup label="Depth" labelUr="گہرائی" options={nabzOptions.depth} value={diagnosis.formData.nabz.depth} onChange={(v) => diagnosis.updateNabz("depth", v)} />
            <ButtonGroup label="Length" labelUr="لمبائی" options={nabzOptions.length} value={diagnosis.formData.nabz.length} onChange={(v) => diagnosis.updateNabz("length", v)} />
            <ButtonGroup label="Volume" labelUr="حجم" options={nabzOptions.volume} value={diagnosis.formData.nabz.volume} onChange={(v) => diagnosis.updateNabz("volume", v)} />
          </SectionCard>

          {/* Boul Section */}
          <SectionCard id="boul" icon={Droplets} title="Boul / Urine" titleUr="بول" subtitle="Urine color and clarity assessment">
            {/* Color Swatches */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[#1A1A1A]">Color</span>
                <span className="font-urdu text-[10px] text-[#6B7280]">رنگ</span>
              </div>
              <div className="flex gap-3">
                {boulOptions.color.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => diagnosis.updateBoul("color", c.value)}
                    className={`w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                      diagnosis.formData.boul.color === c.value
                        ? "ring-2 ring-offset-2 ring-[#2D6A4F] scale-110"
                        : "border-transparent hover:scale-105"
                    }`}
                    style={{ backgroundColor: c.color }}
                    title={c.value}
                  >
                    {diagnosis.formData.boul.color === c.value && (
                      <span className="flex items-center justify-center h-full">
                        <svg className="w-4 h-4 text-white drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
            <ButtonGroup label="Clarity" labelUr="صفائی" options={boulOptions.clarity} value={diagnosis.formData.boul.clarity} onChange={(v) => diagnosis.updateBoul("clarity", v)} />
            <ButtonGroup label="Quantity" labelUr="مقدار" options={boulOptions.quantity} value={diagnosis.formData.boul.quantity} onChange={(v) => diagnosis.updateBoul("quantity", v)} />
            <ButtonGroup label="Smell" labelUr="بو" options={boulOptions.smell} value={diagnosis.formData.boul.smell} onChange={(v) => diagnosis.updateBoul("smell", v)} />
            <ButtonGroup label="Foam" labelUr="جھاگ" options={boulOptions.foam} value={diagnosis.formData.boul.foam} onChange={(v) => diagnosis.updateBoul("foam", v)} />
          </SectionCard>
        </div>

        {/* Right Column: Zaban + Symptoms */}
        <div>
          {/* Zaban Section */}
          <SectionCard id="zaban" icon={Grip} title="Zaban / Tongue" titleUr="زبان" subtitle="Tongue color, moisture, and coating">
            <ButtonGroup label="Color" labelUr="رنگ" options={zabanOptions.color} value={diagnosis.formData.zaban.color} onChange={(v) => diagnosis.updateZaban("color", v)} />
            <ButtonGroup label="Moisture" labelUr="نمی" options={zabanOptions.moisture} value={diagnosis.formData.zaban.moisture} onChange={(v) => diagnosis.updateZaban("moisture", v)} />
            <ButtonGroup label="Coating" labelUr="چکنایاں" options={zabanOptions.coating} value={diagnosis.formData.zaban.coating} onChange={(v) => diagnosis.updateZaban("coating", v)} />
          </SectionCard>

          {/* Symptoms Section */}
          <SectionCard id="symptoms" icon={Stethoscope} title="Symptoms / Alamaat" titleUr="علامات" subtitle="Patient-reported symptoms and severity">
            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
              <input
                type="text"
                value={symptomSearch}
                onChange={(e) => { setSymptomSearch(e.target.value); setShowSymptomDropdown(true); }}
                onFocus={() => setShowSymptomDropdown(true)}
                placeholder="Search symptoms by name or body region..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F]"
              />
              {showSymptomDropdown && symptomSearch && (
                <div className="absolute z-20 w-full mt-1 bg-white rounded-lg shadow-lg border border-[#EDE8DF] max-h-48 overflow-y-auto">
                  {filteredSymptoms.length === 0 ? (
                    <p className="px-4 py-3 text-sm text-[#6B7280]">No symptoms found</p>
                  ) : (
                    filteredSymptoms.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => { diagnosis.addSymptom(s); setSymptomSearch(""); setShowSymptomDropdown(false); }}
                        className="w-full text-left px-4 py-2.5 hover:bg-[#F8F6F1] flex items-center justify-between transition-colors"
                      >
                        <div>
                          <span className="text-sm text-[#1A1A1A]">{s.nameEn}</span>
                          <span className="font-urdu text-xs text-[#6B7280] block leading-loose">{s.nameUr}</span>
                        </div>
                        <span className="text-xs text-[#6B7280] bg-[#EDE8DF] px-2 py-0.5 rounded">{s.category}</span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Selected Symptoms */}
            <div className="space-y-3">
              {diagnosis.formData.symptoms.map((symptom) => (
                <div key={symptom.id} className="bg-[#F8F6F1] rounded-lg p-3 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[#1A1A1A]">{symptom.nameEn}</span>
                      <span className="font-urdu text-xs text-[#6B7280]">{symptom.nameUr}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <input
                        type="range"
                        min={1}
                        max={10}
                        value={symptom.severity}
                        onChange={(e) => diagnosis.updateSymptomSeverity(symptom.id, parseInt(e.target.value))}
                        className="flex-1 h-1.5 bg-[#EDE8DF] rounded-full appearance-none cursor-pointer accent-[#2D6A4F]"
                      />
                      <span className="text-sm font-semibold text-[#2D6A4F] w-6 text-center">{symptom.severity}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => diagnosis.removeSymptom(symptom.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-[#6B7280] hover:text-red-500 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {diagnosis.formData.symptoms.length === 0 && (
              <div className="text-center py-6 text-[#6B7280]">
                <Stethoscope className="w-8 h-8 mx-auto mb-2 opacity-40" />
                <p className="text-sm">No symptoms selected yet</p>
                <p className="font-urdu text-xs leading-loose">ابھی تک کوئی علامات منتخب نہیں</p>
              </div>
            )}
          </SectionCard>
        </div>
      </div>

      {/* Disclaimer & Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5 mt-4">
        <div className="flex items-start gap-3 mb-5">
          <input
            type="checkbox"
            id="disclaimer"
            checked={diagnosis.formData.disclaimerAcknowledged}
            onChange={(e) => diagnosis.setDisclaimer(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-[#EDE8DF] text-[#2D6A4F] accent-[#2D6A4F]"
          />
          <div>
            <label htmlFor="disclaimer" className="text-sm text-[#1A1A1A] cursor-pointer">
              By continuing, you confirm the entered findings are accurate and reviewed.
            </label>
            <p className="font-urdu text-xs text-[#6B7280] leading-loose">
              آپ جاری رکھ کر تصدیق کرتے ہیں کہ درج شدہ نتائج درست اور جائزہ شدہ ہیں۔
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => diagnosis.clearForm()}
            className="px-6 py-3 border border-[#EDE8DF] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F8F6F1] transition-all"
          >
            Clear Form
          </button>
          <button
            onClick={handleGetDiagnosis}
            disabled={!isFormComplete}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${
              isFormComplete
                ? "bg-primary-main text-white hover:bg-[#245C43] hover:shadow-md active:scale-[0.99]"
                : "bg-[#EDE8DF] text-[#6B7280] cursor-not-allowed"
            }`}
          >
            <Stethoscope className="w-4 h-4" />
            Get Diagnosis <span className="font-urdu text-xs">/ تشخیص حاصل کریں</span>
          </button>
        </div>
      </div>
    </AppLayout>
  );
}
