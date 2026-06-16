import React, { createContext, useContext, useState, useCallback } from "react";
import type { DiagnosisFormData, DiagnosisResult, Symptom } from "@/types";
import { mizaajStates, diseases, medicines } from "@/data/mockData";

interface DiagnosisContextType {
  formData: DiagnosisFormData;
  updateNabz: (field: string, value: string) => void;
  updateBoul: (field: string, value: string) => void;
  updateZaban: (field: string, value: string) => void;
  addSymptom: (symptom: Symptom) => void;
  removeSymptom: (id: string) => void;
  updateSymptomSeverity: (id: string, severity: number) => void;
  setDisclaimer: (ack: boolean) => void;
  result: DiagnosisResult | null;
  runDiagnosis: () => void;
  resetDiagnosis: () => void;
  clearForm: () => void;
}

const defaultForm: DiagnosisFormData = {
  nabz: { speed: "", strength: "", quality: "", depth: "", length: "", volume: "" },
  boul: { color: "", clarity: "", quantity: "", smell: "", foam: "" },
  zaban: { color: "", moisture: "", coating: "" },
  symptoms: [],
  disclaimerAcknowledged: false,
};

const DiagnosisContext = createContext<DiagnosisContextType | undefined>(undefined);

export function DiagnosisProvider({ children }: { children: React.ReactNode }) {
  const [formData, setFormData] = useState<DiagnosisFormData>(defaultForm);
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  const updateNabz = useCallback((field: string, value: string) => {
    setFormData((prev) => ({ ...prev, nabz: { ...prev.nabz, [field]: value } }));
  }, []);

  const updateBoul = useCallback((field: string, value: string) => {
    setFormData((prev) => ({ ...prev, boul: { ...prev.boul, [field]: value } }));
  }, []);

  const updateZaban = useCallback((field: string, value: string) => {
    setFormData((prev) => ({ ...prev, zaban: { ...prev.zaban, [field]: value } }));
  }, []);

  const addSymptom = useCallback((symptom: Symptom) => {
    setFormData((prev) => ({
      ...prev,
      symptoms: [...prev.symptoms, { ...symptom, severity: 5 }],
    }));
  }, []);

  const removeSymptom = useCallback((id: string) => {
    setFormData((prev) => ({
      ...prev,
      symptoms: prev.symptoms.filter((s) => s.id !== id),
    }));
  }, []);

  const updateSymptomSeverity = useCallback((id: string, severity: number) => {
    setFormData((prev) => ({
      ...prev,
      symptoms: prev.symptoms.map((s) => (s.id === id ? { ...s, severity } : s)),
    }));
  }, []);

  const setDisclaimer = useCallback((ack: boolean) => {
    setFormData((prev) => ({ ...prev, disclaimerAcknowledged: ack }));
  }, []);

  const runDiagnosis = useCallback(() => {
    // Simulate diagnosis logic
    const code = 5;
    const mizaaj = mizaajStates.find((m) => m.code === code)!;
    const topDisease = diseases[0];
    const ruleConf = 0.87;
    const mlConf = 0.80;
    const agreement = true;
    let combined = 0.65 * ruleConf + 0.35 * mlConf;
    if (agreement) combined *= 1.15;
    combined = Math.min(combined, 1);

    let label: "High" | "Moderate" | "Low" = "Moderate";
    if (combined >= 0.8) label = "High";
    else if (combined >= 0.5) label = "Moderate";
    else label = "Low";

    const res: DiagnosisResult = {
      mizaajCode: code,
      nextCode: (code % 6) + 1,
      mizaajNameEn: mizaaj.nameEn,
      mizaajNameUr: mizaaj.nameUr,
      tehreekOrgan: mizaaj.tehreekOrgan,
      taskeenOrgan: mizaaj.taskeenOrgan,
      topDisease,
      confidence: combined,
      confidenceLabel: label,
      ruleConfidence: ruleConf,
      mlConfidence: mlConf,
      mlAvailable: true,
      ruleMlAgreement: agreement,
      allDiseases: diseases.slice(0, 5),
      medicine: medicines[0],
      dietRecommended: ["Pumpkin", "Barley", "Pomegranate"],
      dietAvoid: ["Meat", "Fried foods", "Spicy foods"],
    };
    setResult(res);
  }, []);

  const resetDiagnosis = useCallback(() => {
    setResult(null);
  }, []);

  const clearForm = useCallback(() => {
    setFormData(defaultForm);
    setResult(null);
  }, []);

  return (
    <DiagnosisContext.Provider
      value={{
        formData,
        updateNabz,
        updateBoul,
        updateZaban,
        addSymptom,
        removeSymptom,
        updateSymptomSeverity,
        setDisclaimer,
        result,
        runDiagnosis,
        resetDiagnosis,
        clearForm,
      }}
    >
      {children}
    </DiagnosisContext.Provider>
  );
}

export function useDiagnosis() {
  const context = useContext(DiagnosisContext);
  if (!context) throw new Error("useDiagnosis must be used within DiagnosisProvider");
  return context;
}
