import { useAuth } from "@/context/AuthContext";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-[#F8F6F1]">
      {isAuthenticated && <Sidebar />}
      <main
        className={`transition-all duration-300 min-h-screen ${
          isAuthenticated ? "lg:ml-[260px]" : ""
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-4">
          {isAuthenticated && <TopBar />}
          {children}
        </div>
      </main>
    </div>
  );
}
