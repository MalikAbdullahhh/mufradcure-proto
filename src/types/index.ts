export interface MizaajState {
  code: number;
  nameEn: string;
  nameUr: string;
  primaryOrgan: string;
  secondaryOrgan: string;
  tehreekOrgan: string;
  taskeenOrgan: string;
}

export interface Disease {
  id: string;
  nameEn: string;
  nameUr: string;
  code: number;
  organCategory: string;
  confidence: number;
  status: string;
}

export interface Medicine {
  id: string;
  nameEn: string;
  nameUr: string;
  code: number;
  organTarget: string;
  amount: string;
  frequency: string;
  timing: string;
  duration: string;
  status: string;
  contraindications: string;
  formula: { nameEn: string; nameUr: string; qty: string }[];
  preparation: { stepEn: string; stepUr: string }[];
}

export interface Symptom {
  id: string;
  nameEn: string;
  nameUr: string;
  category: string;
  severity: number;
}

export interface DiagnosisSession {
  id: string;
  date: string;
  diseaseNameEn: string;
  diseaseNameUr: string;
  currentCode: number;
  nextCode: number;
  confidence: number;
  status: string;
  primaryOrgan: string;
  medicine: Medicine;
  dietRecommended: string[];
  dietAvoid: string[];
  organStatus: { organ: string; status: string }[];
}

export interface AdminPatient {
  id: string;
  name: string;
  code: number;
  sessions: number;
  lastDiagnosis: string;
  status: string;
}

export interface MLModelVersion {
  version: string;
  accuracy: number;
  f1Score: number;
  trainingRecords: number;
  trainedAt: string;
  deployed: boolean;
}

export interface SystemActivity {
  id: number;
  message: string;
  time: string;
  type: string;
}

export interface SystemLog {
  id: number;
  timestamp: string;
  level: string;
  source: string;
  message: string;
  user: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "patient" | "admin" | "hakeem";
  avatar: string;
  patientId?: string;
  mizaajCode?: number;
  phone?: string;
  registeredAt?: string;
}

export interface DiagnosisFormData {
  nabz: Record<string, string>;
  boul: Record<string, string>;
  zaban: Record<string, string>;
  symptoms: Symptom[];
  disclaimerAcknowledged: boolean;
}

export interface DiagnosisResult {
  mizaajCode: number;
  nextCode: number;
  mizaajNameEn: string;
  mizaajNameUr: string;
  tehreekOrgan: string;
  taskeenOrgan: string;
  topDisease: Disease;
  confidence: number;
  confidenceLabel: "High" | "Moderate" | "Low";
  ruleConfidence: number;
  mlConfidence: number;
  mlAvailable: boolean;
  ruleMlAgreement: boolean;
  allDiseases: Disease[];
  medicine: Medicine;
  dietRecommended: string[];
  dietAvoid: string[];
}
