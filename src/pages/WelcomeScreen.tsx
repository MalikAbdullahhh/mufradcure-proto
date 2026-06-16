import { useNavigate } from "react-router-dom";
import { Leaf, ArrowRight } from "lucide-react";

export default function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-primary-main flex items-center justify-center relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -top-[30%] -left-[30%] w-[60vw] h-[60vw] rounded-full border-2 border-white/10 opacity-20" />
      <div className="absolute top-[60%] -right-[20%] w-[40vw] h-[40vw] rounded-full border border-white/5 opacity-10" />

      <div className="relative z-10 w-full max-w-[420px] px-6 animate-fade-in">
        {/* Logo */}
        <div className="flex flex-col items-center mb-12">
          <div className="w-[72px] h-[72px] rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center mb-6 animate-float">
            <img src="/assets/logo-icon.png" alt="MufradCure" className="w-12 h-12 object-contain" />
          </div>
          <h1 className="text-[48px] font-bold text-white tracking-tight leading-none mb-1">
            MufradCure
          </h1>
          <p className="font-urdu text-lg text-white/70 leading-relaxed">مفرد کیور</p>
        </div>

        {/* Tagline */}
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-12 h-px bg-white/30" />
          <Leaf className="w-4 h-4 text-white/50" />
          <div className="w-12 h-px bg-white/30" />
        </div>
        <p className="text-center text-white/80 text-sm mb-1">Healing Rooted in Nature</p>
        <p className="font-urdu text-center text-white/50 text-xs mb-16 leading-loose">
          قدرت کی طرف واپسی
        </p>

        {/* CTA */}
        <button
          onClick={() => navigate("/register")}
          className="w-full bg-white text-[#2D6A4F] font-medium py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white/90 transition-all duration-200 hover:shadow-lg mb-4 active:scale-[0.99]"
        >
          Get Started
          <ArrowRight className="w-4 h-4" />
        </button>

        <p className="text-center text-white/50 text-xs">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-white underline hover:no-underline transition-all"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}
