import { useState } from "react";
import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setLoading(true);

      const res = await API.post("login/", form);

      localStorage.setItem("token", res.data.access);

      navigate("/dashboard");
    } catch (err) {
      alert("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#050B18] via-[#0B0F1A] to-[#020617] px-4">
      
      {/* Background glow */}
      <div className="absolute w-72 h-72 bg-blue-500/20 blur-3xl rounded-full top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-purple-500/20 blur-3xl rounded-full bottom-10 right-10"></div>

      {/* Card */}
      <div className="relative w-full max-w-md bg-[#0F172A]/80 backdrop-blur-xl border border-gray-800 rounded-2xl p-8 shadow-2xl">
        
        {/* Logo / Title */}
        <div className="flex flex-col justify-center items-center text-center mb-6">
          <img src="./logo.jpeg" className="h-20 w-40 rounded-lg mb-2"/>
          <p className="text-gray-400 text-sm">
            Welcome back to your crypto Wallet
          </p>
        </div>

        {/* Form */}
        <div className="space-y-4">
          
          <AuthInput
            placeholder="Username"
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
          />

          <AuthInput
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          {/* Forgot Password */}
          <div className="text-right text-sm text-gray-400 hover:text-white cursor-pointer">
            Forgot password?
          </div>

          <AuthButton
            text="Sign In"
            loading={loading}
            onClick={handleLogin}
          />

          {/* Divider */}
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <div className="flex-1 h-px bg-gray-700"></div>
            OR
            <div className="flex-1 h-px bg-gray-700"></div>
          </div>

          {/* Signup */}
          <p className="text-center text-sm text-gray-400">
            Don’t have an account?{" "}
            <span className="text-blue-500 cursor-pointer">
              Sign up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}