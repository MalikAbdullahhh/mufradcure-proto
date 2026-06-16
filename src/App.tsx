import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { DiagnosisProvider } from "@/context/DiagnosisContext";
import { UIProvider } from "@/context/UIContext";
import { Toaster } from "@/components/ui/sonner";

import WelcomeScreen from "@/pages/WelcomeScreen";
import AuthForm from "@/pages/AuthForm";
import PatientDashboard from "@/pages/PatientDashboard";
import NewDiagnosis from "@/pages/NewDiagnosis";
import DiagnosisResults from "@/pages/DiagnosisResults";
import DiagnosisHistory from "@/pages/DiagnosisHistory";
import MyMedicines from "@/pages/MyMedicines";
import MyDietPlan from "@/pages/MyDietPlan";
import PatientProfile from "@/pages/PatientProfile";
import FollowupForm from "@/pages/FollowupForm";
import AdminDashboard from "@/pages/AdminDashboard";
import MedicineManagement from "@/pages/MedicineManagement";
import DiseaseManagement from "@/pages/DiseaseManagement";
import PatientSearch from "@/pages/PatientSearch";
import MLModelHealth from "@/pages/MLModelHealth";
import SystemLogs from "@/pages/SystemLogs";
import NotFound from "@/pages/NotFound";

function App() {
  return (
    <HashRouter>
      <UIProvider>
        <AuthProvider>
          <DiagnosisProvider>
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<WelcomeScreen />} />
              <Route path="/login" element={<AuthForm mode="login" />} />
              <Route path="/register" element={<AuthForm mode="register" />} />

              {/* Patient routes */}
              <Route path="/patient" element={<PatientDashboard />} />
              <Route path="/patient/diagnose" element={<NewDiagnosis />} />
              <Route path="/patient/results" element={<DiagnosisResults />} />
              <Route path="/patient/history" element={<DiagnosisHistory />} />
              <Route path="/patient/medicines" element={<MyMedicines />} />
              <Route path="/patient/diet" element={<MyDietPlan />} />
              <Route path="/patient/profile" element={<PatientProfile />} />

              {/* Follow-up */}
              <Route path="/followup/:token" element={<FollowupForm />} />

              {/* Admin routes */}
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/medicines" element={<MedicineManagement />} />
              <Route path="/admin/diseases" element={<DiseaseManagement />} />
              <Route path="/admin/patients" element={<PatientSearch />} />
              <Route path="/admin/ml" element={<MLModelHealth />} />
              <Route path="/admin/logs" element={<SystemLogs />} />

              {/* Fallback */}
              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
            <Toaster position="top-right" />
          </DiagnosisProvider>
        </AuthProvider>
      </UIProvider>
    </HashRouter>
  );
}

export default App;
