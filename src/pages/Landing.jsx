import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-6 py-4 border-b border-gray-800">
        <img src="./logo.jpeg" className="h-10 w-20 rounded-lg"/>

        <button
          onClick={() => navigate("/login")}
          className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Login
        </button>
      </div>

      {/* HERO */}
      <div className="flex flex-col items-center justify-center flex-1 text-center px-6">

        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Trade Crypto <br />
          <span className="text-blue-500">Securely & Easily</span>
        </h1>

        <p className="mt-4 text-gray-400 max-w-xl">
          Buy, sell and manage your cryptocurrency portfolio with a simple and secure dashboard.
        </p>

        <button
          onClick={() => navigate("/login")}
          className="mt-6 bg-blue-600 px-6 py-3 rounded-lg text-lg hover:bg-blue-700"
        >
          Get Started
        </button>
      </div>

      {/* FEATURES */}
      <div className="grid md:grid-cols-3 gap-6 px-6 pb-12 max-w-6xl mx-auto">

        <div className="bg-[#0F172A] p-6 rounded-xl">
          <h3 className="font-semibold mb-2">Secure Wallet</h3>
          <p className="text-gray-400 text-sm">
            Your assets are protected with top-tier security systems.
          </p>
        </div>

        <div className="bg-[#0F172A] p-6 rounded-xl">
          <h3 className="font-semibold mb-2">Fast Transactions</h3>
          <p className="text-gray-400 text-sm">
            Buy and sell crypto instantly with minimal delays.
          </p>
        </div>

        <div className="bg-[#0F172A] p-6 rounded-xl">
          <h3 className="font-semibold mb-2">Live Market Data</h3>
          <p className="text-gray-400 text-sm">
            Track Bitcoin price movements in real-time.
          </p>
        </div>

      </div>
    </div>
  );
}