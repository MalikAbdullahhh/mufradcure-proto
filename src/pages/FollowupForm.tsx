import { useState } from "react";
import { useParams } from "react-router-dom";
import { useUI } from "@/context/UIContext";
import { CheckCircle, Heart, Activity, TrendingDown, Frown } from "lucide-react";

export default function FollowupForm() {
  const { token } = useParams();
  const { addToast } = useUI();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    improvement: "",
    symptomResolution: 50,
    adherence: "",
  });

  const improvementOptions = [
    { value: "significant", label: "Significant", labelUr: "کافی", icon: Heart },
    { value: "moderate", label: "Moderate", labelUr: "درمیانی", icon: Activity },
    { value: "minimal", label: "Minimal", labelUr: "تھوڑی", icon: TrendingDown },
    { value: "none", label: "None", labelUr: "کوئی نہیں", icon: TrendingDown },
    { value: "worsened", label: "Worsened", labelUr: "خراب", icon: Frown },
  ];

  const adherenceOptions = [
    { value: "yes", label: "Yes", labelUr: "ہاں" },
    { value: "partially", label: "Partially", labelUr: "جزوی طور پر" },
    { value: "no", label: "No", labelUr: "نہیں" },
  ];

  const handleSubmit = () => {
    if (!form.improvement || !form.adherence) {
      addToast("Please answer all questions", "error");
      return;
    }
    setSubmitted(true);
    addToast("Thank you! Your response has been recorded.", "success");
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-[#EDE8DF]/50 p-8 max-w-md w-full text-center animate-fade-in-up">
          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-semibold text-[#1A1A1A] mb-2">Thank You!</h2>
          <p className="font-urdu text-sm text-[#6B7280] mb-4 leading-loose">شکریہ!</p>
          <p className="text-sm text-[#6B7280] mb-6">
            Your follow-up response has been recorded and will help improve your treatment plan.
          </p>
          <p className="font-urdu text-xs text-[#6B7280] leading-loose">
            آپ کا فالو اپ جواب ریکارڈ کر لیا گیا ہے اور یہ آپ کے علاجی منصوبے کو بہتر بنانے میں مدد دے گا۔
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-sm border border-[#EDE8DF]/50 p-8 max-w-lg w-full animate-fade-in-up">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary-main/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Activity className="w-6 h-6 text-[#2D6A4F]" />
          </div>
          <h1 className="text-2xl font-semibold text-[#1A1A1A] mb-1">Follow-up</h1>
          <p className="font-urdu text-sm text-[#6B7280] leading-loose">فالو اپ</p>
          <p className="text-sm text-[#6B7280] mt-1">Help us improve your treatment</p>
          <p className="text-xs text-[#6B7280] mt-1">Token: {token}</p>
        </div>

        {/* Q1: Health Improvement */}
        <div className="mb-8">
          <h3 className="text-sm font-medium text-[#1A1A1A] mb-1">
            How has your health improved? <span className="font-urdu text-xs text-[#6B7280] font-normal">/ آپ کی صحت کتنی بہتر ہوئی؟</span>
          </h3>
          <div className="grid grid-cols-1 gap-2 mt-3">
            {improvementOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setForm({ ...form, improvement: opt.value })}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                  form.improvement === opt.value
                    ? "border-[#2D6A4F] bg-[#2D6A4F]/5"
                    : "border-[#EDE8DF] hover:bg-[#F8F6F1]"
                }`}
              >
                <opt.icon className={`w-5 h-5 ${form.improvement === opt.value ? "text-[#2D6A4F]" : "text-[#6B7280]"}`} />
                <div className="flex-1 text-left">
                  <span className={`text-sm ${form.improvement === opt.value ? "font-medium text-[#2D6A4F]" : "text-[#1A1A1A]"}`}>
                    {opt.label}
                  </span>
                  <span className="font-urdu text-xs text-[#6B7280] ml-2">{opt.labelUr}</span>
                </div>
                {form.improvement === opt.value && (
                  <div className="w-5 h-5 rounded-full bg-[#2D6A4F] flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Q2: Symptom Resolution */}
        <div className="mb-8">
          <h3 className="text-sm font-medium text-[#1A1A1A] mb-1">
            What percentage of symptoms have resolved? <span className="font-urdu text-xs text-[#6B7280] font-normal">/ کتنے فیصد علامات ختم ہوگئیں؟</span>
          </h3>
          <div className="mt-3">
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={0}
                max={100}
                value={form.symptomResolution}
                onChange={(e) => setForm({ ...form, symptomResolution: parseInt(e.target.value) })}
                className="flex-1 h-2 bg-[#EDE8DF] rounded-full appearance-none cursor-pointer accent-[#2D6A4F]"
              />
              <span className="text-lg font-semibold text-[#2D6A4F] w-14 text-right">{form.symptomResolution}%</span>
            </div>
            <div className="flex justify-between text-xs text-[#6B7280] mt-1">
              <span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>
            </div>
          </div>
        </div>

        {/* Q3: Treatment Adherence */}
        <div className="mb-8">
          <h3 className="text-sm font-medium text-[#1A1A1A] mb-1">
            Were you able to follow the treatment plan? <span className="font-urdu text-xs text-[#6B7280] font-normal">/ کیا آپ علاجی منصوبے پر عمل کرسکے؟</span>
          </h3>
          <div className="flex gap-2 mt-3">
            {adherenceOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setForm({ ...form, adherence: opt.value })}
                className={`flex-1 py-2.5 rounded-lg border text-sm font-medium transition-all ${
                  form.adherence === opt.value
                    ? "border-[#2D6A4F] bg-[#2D6A4F] text-white"
                    : "border-[#EDE8DF] text-[#1A1A1A] hover:bg-[#F8F6F1]"
                }`}
              >
                {opt.label}
                <span className="font-urdu text-xs block">{opt.labelUr}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="w-full bg-primary-main text-white py-3 rounded-lg font-medium hover:bg-[#245C43] transition-all hover:shadow-md active:scale-[0.99]"
        >
          Submit Response <span className="font-urdu text-xs">/ جواب جمع کرائیں</span>
        </button>
      </div>
    </div>
  );
}
