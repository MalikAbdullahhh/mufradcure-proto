import { useNavigate } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center p-6">
      <div className="text-center max-w-md animate-fade-in-up">
        <div className="w-20 h-20 bg-[#2D6A4F]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl font-bold text-[#2D6A4F]">404</span>
        </div>
        <h1 className="text-2xl font-semibold text-[#1A1A1A] mb-2">Page Not Found</h1>
        <p className="text-[#6B7280] mb-8">The page you are looking for does not exist or has been moved.</p>

        <div className="flex gap-3 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-5 py-2.5 border border-[#EDE8DF] rounded-lg text-sm text-[#1A1A1A] hover:bg-white transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Go Back
          </button>
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary-main text-white rounded-lg text-sm hover:bg-[#245C43] transition-all"
          >
            <Home className="w-4 h-4" /> Home
          </button>
        </div>
      </div>
    </div>
  );
}
