import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { profile } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6">

      {/* HEADER */}
      <h1 className="text-2xl font-bold mb-6">Profile</h1>

      {/* USER INFO */}
      <div className="bg-[#0F172A] p-6 rounded-xl mb-6">
        <h2 className="text-lg font-semibold mb-2">Account Info</h2>

        <p className="text-gray-300">
          Username: <span className="text-white">{profile?.username}</span>
        </p>

        <p className="text-gray-300 mt-2">
          Email: <span className="text-white">{profile?.email}</span>
        </p>
      </div>

      {/* SECURITY (STATIC) */}
      <div className="bg-[#0F172A] p-6 rounded-xl mb-6">
        <h2 className="text-lg font-semibold mb-2">Security</h2>

        <p className="text-gray-400 text-sm">
          Password: ********
        </p>

        <p className="text-gray-400 text-sm mt-2">
          Two-Factor Authentication: Disabled
        </p>
      </div>

      {/* PREFERENCES (STATIC) */}
      <div className="bg-[#0F172A] p-6 rounded-xl mb-6">
        <h2 className="text-lg font-semibold mb-2">Preferences</h2>

        <p className="text-gray-400 text-sm">
          Currency: USD
        </p>

        <p className="text-gray-400 text-sm mt-2">
          Language: English
        </p>
      </div>

      {/* SUPPORT (STATIC) */}
      <div className="bg-[#0F172A] p-6 rounded-xl mb-6">
        <h2 className="text-lg font-semibold mb-2">Support</h2>

        <p className="text-gray-400 text-sm">
          Need help? Contact support anytime.
        </p>
      </div>

      {/* LOGOUT */}
      <button
        onClick={handleLogout}
        className="w-full bg-red-600 py-3 rounded-lg hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  );
}