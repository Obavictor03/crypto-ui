import { useApp } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";

export default function TopBar() {
  const { profile } = useApp();
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center mb-6">
      
      <div>
        <img src="./logo.jpeg" className="h-10 w-20 rounded-lg mb-2"/>
        <p className="text-gray-400 text-xs">
          Profile: <span className="text-white text-xs">{profile?.username || "Guest"}</span>
        </p>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-xl">💎</span>
        <span className="text-xl">🔍</span>
        <div
        onClick={() => navigate("/profile")}
        className="bg-[#0F172A] border border-gray-700 rounded-full w-10 h-10 flex items-center justify-center cursor-pointer hover:border-blue-500 transition"
      >
        👤
      </div>
      </div>
    </div>
  );
}