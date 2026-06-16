import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Mail, Lock, Eye, EyeOff, User, ArrowLeft } from "lucide-react";

export default function AuthForm({ mode: initialMode }: { mode: "login" | "register" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(initialMode === "login");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", name: "", confirmPassword: "", role: "patient" });
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  const fromAdmin = location.pathname === "/login" && new URLSearchParams(location.search).get("admin") === "1";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Please fill in all required fields");
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }

    if (!isLogin && form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }

    // Determine role from email or explicit selection
    const role = form.email.includes("admin") || form.email.includes("hamid") || fromAdmin || form.role === "admin"
      ? "admin"
      : "patient";

    login(form.email, form.password, role);

    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/patient");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel - desktop only */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[40%] bg-primary-main flex-col justify-between p-10 relative overflow-hidden">
        <div className="absolute -top-[20%] -left-[20%] w-[50vw] h-[50vw] rounded-full border border-white/10 opacity-20" />

        <div className="relative z-10">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 text-white/70 hover:text-white mb-10 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back</span>
          </button>

          <div className="flex items-center gap-3 mb-6">
            <img src="/assets/logo-icon.png" alt="MufradCure" className="w-10 h-10" />
            <span className="text-white font-semibold text-lg">MufradCure</span>
          </div>

          <h2 className="text-white text-2xl font-semibold mb-3 leading-relaxed">
            Healing rooted in nature,<br />guided by clinical clarity.
          </h2>
          <p className="font-urdu text-white/60 text-sm leading-loose">
            مفرد کیور — قدرتی علاج، طبی وضاحت کے ساتھ
          </p>
        </div>

        <p className="relative z-10 text-white/40 text-xs">
          &copy; 2026 MufradCure. All rights reserved.
        </p>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-[#F8F6F1]">
        {/* Mobile back button */}
        <div className="lg:hidden w-full max-w-md mb-6">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 text-[#6B7280] hover:text-[#2D6A4F]">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back</span>
          </button>
        </div>

        <div className={`w-full max-w-md ${shake ? "animate-shake" : ""}`}>
          {/* Toggle tabs */}
          <div className="flex bg-white rounded-full p-1 shadow-sm mb-8 border border-[#EDE8DF]">
            <button
              onClick={() => { setIsLogin(true); setError(""); }}
              className={`flex-1 py-2.5 text-sm font-medium rounded-full transition-all duration-200 ${
                isLogin ? "bg-primary-main text-white shadow-sm" : "text-[#6B7280] hover:text-[#2D6A4F]"
              }`}
            >
              Sign In <span className="font-urdu text-xs">/ سائن ان</span>
            </button>
            <button
              onClick={() => { setIsLogin(false); setError(""); }}
              className={`flex-1 py-2.5 text-sm font-medium rounded-full transition-all duration-200 ${
                !isLogin ? "bg-primary-main text-white shadow-sm" : "text-[#6B7280] hover:text-[#2D6A4F]"
              }`}
            >
              Register <span className="font-urdu text-xs">/ رجسٹر</span>
            </button>
          </div>

          {/* Title */}
          <h1 className="text-2xl font-semibold text-[#1A1A1A] mb-1">
            {isLogin ? "Welcome back" : "Create account"}
          </h1>
          <p className="text-[#6B7280] text-sm mb-6">
            {isLogin ? "Sign in to your MufradCure account" : "Register for a new MufradCure account"}
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  Full Name <span className="font-urdu text-xs text-[#6B7280]">/ پورا نام</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#EDE8DF] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F] transition-all"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                Email <span className="font-urdu text-xs text-[#6B7280]">/ ای میل</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#EDE8DF] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F] transition-all"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                Password <span className="font-urdu text-xs text-[#6B7280]">/ پاس ورڈ</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full pl-10 pr-10 py-3 rounded-lg border border-[#EDE8DF] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F] transition-all"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#2D6A4F]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  Confirm Password <span className="font-urdu text-xs text-[#6B7280]">/ پاس ورڈ تصدیق</span>
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#EDE8DF] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/20 focus:border-[#2D6A4F] transition-all"
                    placeholder="Confirm your password"
                  />
                </div>
              </div>
            )}

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
                  Role <span className="font-urdu text-xs text-[#6B7280]">/ کردار</span>
                </label>
                <div className="flex gap-2">
                  {["patient", "hakeem", "admin"].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setForm({ ...form, role: r })}
                      className={`flex-1 py-2.5 text-sm font-medium rounded-lg border transition-all capitalize ${
                        form.role === r
                          ? "bg-primary-main text-white border-primary-main"
                          : "bg-white text-[#6B7280] border-[#EDE8DF] hover:border-[#2D6A4F]/30"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-primary-main text-white font-medium py-3 rounded-lg hover:bg-[#245C43] transition-all duration-200 hover:shadow-md active:scale-[0.99] mt-2"
            >
              {isLogin ? "Sign In" : "Create Account"}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#EDE8DF]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-[#F8F6F1] text-[#6B7280]">or continue with</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => login("google@user.com", "", "patient")}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border border-[#EDE8DF] bg-white text-sm text-[#1A1A1A] hover:bg-[#F8F6F1] transition-all"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
            <button
              type="button"
              onClick={() => login("microsoft@user.com", "", "patient")}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border border-[#EDE8DF] bg-white text-sm text-[#1A1A1A] hover:bg-[#F8F6F1] transition-all"
            >
              <svg className="w-4 h-4" viewBox="0 0 21 21">
                <rect x="1" y="1" width="9" height="9" fill="#f25022" />
                <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
                <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
                <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
              </svg>
              Microsoft
            </button>
          </div>

          <p className="text-center text-[#6B7280] text-sm mt-6">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => { setIsLogin(!isLogin); setError(""); }}
              className="text-primary-main hover:underline font-medium"
            >
              {isLogin ? "Register" : "Sign In"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
