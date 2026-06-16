import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { useUI } from "@/context/UIContext";
import { Plus, Trash2, Save, FlaskConical, ClipboardList } from "lucide-react";

export default function MedicineManagement() {
  const { addToast } = useUI();
  const [activeTab, setActiveTab] = useState<"medicine" | "disease">("medicine");
  const [medForm, setMedForm] = useState({
    nameEn: "", nameUr: "", code: "", organ: "", contraindications: "",
    amount: "", frequency: "", timing: "", duration: "",
  });
  const [ingredients, setIngredients] = useState([{ nameEn: "", nameUr: "", qty: "" }]);
  const [steps, setSteps] = useState([{ stepEn: "", stepUr: "" }]);

  const addIngredient = () => setIngredients([...ingredients, { nameEn: "", nameUr: "", qty: "" }]);
  const removeIngredient = (i: number) => setIngredients(ingredients.filter((_, idx) => idx !== i));
  const updateIngredient = (i: number, field: string, val: string) => {
    const updated = [...ingredients];
    updated[i] = { ...updated[i], [field]: val };
    setIngredients(updated);
  };

  const addStep = () => setSteps([...steps, { stepEn: "", stepUr: "" }]);
  const removeStep = (i: number) => setSteps(steps.filter((_, idx) => idx !== i));
  const updateStep = (i: number, field: string, val: string) => {
    const updated = [...steps];
    updated[i] = { ...updated[i], [field]: val };
    setSteps(updated);
  };

  const handlePublish = () => {
    addToast("Medicine published to database successfully!", "success");
  };

  return (
    <AppLayout>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-6">
        <span className="hover:text-[#2D6A4F] cursor-pointer">Admin</span>
        <span>/</span>
        <span className="text-[#1A1A1A] font-medium">Medicine Management</span>
        <span className="font-urdu text-xs">/ دوا کا انتظام</span>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab("medicine")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            activeTab === "medicine" ? "bg-primary-main text-white" : "bg-white text-[#6B7280] border border-[#EDE8DF] hover:bg-[#F8F6F1]"
          }`}
        >
          <FlaskConical className="w-4 h-4" /> Add Medicine <span className="font-urdu text-xs">/ نئی دوا</span>
        </button>
        <button
          onClick={() => setActiveTab("disease")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            activeTab === "disease" ? "bg-primary-main text-white" : "bg-white text-[#6B7280] border border-[#EDE8DF] hover:bg-[#F8F6F1]"
          }`}
        >
          <ClipboardList className="w-4 h-4" /> Add Disease <span className="font-urdu text-xs">/ نئی بیماری</span>
        </button>
      </div>

      {activeTab === "medicine" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5">
              <h3 className="font-semibold text-[#1A1A1A] mb-4">Basic Information</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-[#1A1A1A] mb-1">Medicine Name</label>
                  <input
                    type="text"
                    value={medForm.nameEn}
                    onChange={(e) => setMedForm({ ...medForm, nameEn: e.target.value })}
                    placeholder="Enter medicine name"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F]"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#1A1A1A] mb-1">Medicine Name Urdu <span className="font-urdu text-xs text-[#6B7280]">/ دوائی کا نام اردو</span></label>
                  <input
                    type="text"
                    value={medForm.nameUr}
                    onChange={(e) => setMedForm({ ...medForm, nameUr: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F] font-urdu"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-[#1A1A1A] mb-1">Target Mizaaj Code</label>
                    <select
                      value={medForm.code}
                      onChange={(e) => setMedForm({ ...medForm, code: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F]"
                    >
                      <option value="">Select code</option>
                      {[1, 2, 3, 4, 5, 6].map((c) => (
                        <option key={c} value={c}>Code {c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-[#1A1A1A] mb-1">Primary Organ</label>
                    <input
                      type="text"
                      value={medForm.organ}
                      onChange={(e) => setMedForm({ ...medForm, organ: e.target.value })}
                      placeholder="e.g. Liver"
                      className="w-full px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-[#1A1A1A] mb-1">Contraindications <span className="font-urdu text-xs text-[#6B7280]">/ احتیاط</span></label>
                  <textarea
                    value={medForm.contraindications}
                    onChange={(e) => setMedForm({ ...medForm, contraindications: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F] resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Dosage */}
            <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5">
              <h3 className="font-semibold text-[#1A1A1A] mb-4">Dosage Information</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Amount", labelUr: "مقدار", key: "amount", placeholder: "5-7 g" },
                  { label: "Frequency", labelUr: "تعدد", key: "frequency", placeholder: "Twice daily" },
                  { label: "Timing", labelUr: "وقت", key: "timing", placeholder: "After meals" },
                  { label: "Duration", labelUr: "مدت", key: "duration", placeholder: "3 weeks" },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-sm text-[#1A1A1A] mb-1">{f.label} <span className="font-urdu text-xs text-[#6B7280]">/ {f.labelUr}</span></label>
                    <input
                      type="text"
                      value={(medForm as Record<string, string>)[f.key]}
                      onChange={(e) => setMedForm({ ...medForm, [f.key]: e.target.value })}
                      placeholder={f.placeholder}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Formula + Steps */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-[#1A1A1A]">Formula <span className="font-urdu text-xs text-[#6B7280] font-normal">/ ترکیب</span></h3>
                <button onClick={addIngredient} className="flex items-center gap-1 text-xs text-[#2D6A4F] hover:underline">
                  <Plus className="w-3.5 h-3.5" /> Add Ingredient
                </button>
              </div>
              <div className="space-y-2">
                {ingredients.map((ing, i) => (
                  <div key={i} className="flex items-center gap-2 bg-[#F8F6F1] rounded-lg p-2.5">
                    <input
                      type="text" value={ing.nameEn} onChange={(e) => updateIngredient(i, "nameEn", e.target.value)}
                      placeholder="EN name" className="flex-1 min-w-0 px-2 py-1.5 rounded border border-[#EDE8DF] bg-white text-xs"
                    />
                    <input
                      type="text" value={ing.nameUr} onChange={(e) => updateIngredient(i, "nameUr", e.target.value)}
                      placeholder="UR name" className="flex-1 min-w-0 px-2 py-1.5 rounded border border-[#EDE8DF] bg-white text-xs font-urdu"
                    />
                    <input
                      type="text" value={ing.qty} onChange={(e) => updateIngredient(i, "qty", e.target.value)}
                      placeholder="Qty" className="w-16 px-2 py-1.5 rounded border border-[#EDE8DF] bg-white text-xs"
                    />
                    <button onClick={() => removeIngredient(i)} className="p-1 hover:bg-red-50 rounded text-[#6B7280] hover:text-red-500">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-[#1A1A1A]">Preparation Steps <span className="font-urdu text-xs text-[#6B7280] font-normal">/ تیاری کے مراحل</span></h3>
                <button onClick={addStep} className="flex items-center gap-1 text-xs text-[#2D6A4F] hover:underline">
                  <Plus className="w-3.5 h-3.5" /> Add Step
                </button>
              </div>
              <div className="space-y-2">
                {steps.map((step, i) => (
                  <div key={i} className="flex items-start gap-2 bg-[#F8F6F1] rounded-lg p-2.5">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#2D6A4F]/10 text-[#2D6A4F] flex items-center justify-center text-xs font-medium mt-0.5">{i + 1}</span>
                    <div className="flex-1 grid grid-cols-1 gap-2">
                      <input
                        type="text" value={step.stepEn} onChange={(e) => updateStep(i, "stepEn", e.target.value)}
                        placeholder="Step in English" className="w-full px-2 py-1.5 rounded border border-[#EDE8DF] bg-white text-xs"
                      />
                      <input
                        type="text" value={step.stepUr} onChange={(e) => updateStep(i, "stepUr", e.target.value)}
                        placeholder="قدم اردو میں" className="w-full px-2 py-1.5 rounded border border-[#EDE8DF] bg-white text-xs font-urdu"
                      />
                    </div>
                    <button onClick={() => removeStep(i)} className="p-1 hover:bg-red-50 rounded text-[#6B7280] hover:text-red-500 mt-0.5">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handlePublish}
              className="w-full flex items-center justify-center gap-2 bg-primary-main text-white py-3 rounded-lg font-medium hover:bg-[#245C43] transition-all hover:shadow-md"
            >
              <Save className="w-4 h-4" /> Publish to Database <span className="font-urdu text-xs">/ ڈیٹا بیس میں شائع کریں</span>
            </button>
          </div>
        </div>
      ) : (
        /* Disease Form */
        <div className="max-w-2xl">
          <div className="bg-white rounded-xl shadow-sm border border-[#EDE8DF]/50 p-5">
            <h3 className="font-semibold text-[#1A1A1A] mb-4">Add New Disease <span className="font-urdu text-xs text-[#6B7280] font-normal">/ نئی بیماری شامل کریں</span></h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-[#1A1A1A] mb-1">Disease Name (EN)</label>
                  <input type="text" placeholder="e.g. Hepatitis" className="w-full px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20" />
                </div>
                <div>
                  <label className="block text-sm text-[#1A1A1A] mb-1">Disease Name (UR) <span className="font-urdu text-xs text-[#6B7280]">/ اردو</span></label>
                  <input type="text" className="w-full px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 font-urdu" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm text-[#1A1A1A] mb-1">Mizaaj Code</label>
                  <select className="w-full px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm">
                    <option>Select code</option>
                    {[1, 2, 3, 4, 5, 6].map((c) => <option key={c}>Code {c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-[#1A1A1A] mb-1">Organ Category</label>
                  <select className="w-full px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm">
                    <option>Select organ</option>
                    <option>Asaab (Nervous)</option>
                    <option>Uzlaat (Muscular)</option>
                    <option>Ghudad (Glandular)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-[#1A1A1A] mb-1">Review Status</label>
                  <select className="w-full px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm">
                    <option>Pending</option>
                    <option>Approved</option>
                    <option>Needs Revision</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-[#1A1A1A] mb-1">Diet Recommended <span className="font-urdu text-xs text-[#6B7280]">/ تجویز کردہ غذا</span></label>
                <textarea rows={2} placeholder="Comma-separated list" className="w-full px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm resize-none" />
              </div>
              <div>
                <label className="block text-sm text-[#1A1A1A] mb-1">Diet Avoid <span className="font-urdu text-xs text-[#6B7280]">/ پرہیز</span></label>
                <textarea rows={2} placeholder="Comma-separated list" className="w-full px-4 py-2.5 rounded-lg border border-[#EDE8DF] bg-[#F8F6F1] text-sm resize-none" />
              </div>
              <button
                onClick={() => addToast("Disease added successfully!", "success")}
                className="w-full flex items-center justify-center gap-2 bg-primary-main text-white py-3 rounded-lg font-medium hover:bg-[#245C43] transition-all"
              >
                <Save className="w-4 h-4" /> Add Disease <span className="font-urdu text-xs">/ بیماری شامل کریں</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
