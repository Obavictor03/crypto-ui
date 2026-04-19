import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function TradeModal({ type, onClose }) {
  const { depositBTC, withdrawBTC, fetchAllData } = useApp();
  const [amount, setAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
  if (!amount) return alert("Enter a valid amount");

  try {
    setLoading(true); // ✅ disable button

    if (type === "received") {
      await depositBTC(Number(amount));
    } else {
      await withdrawBTC({ btc_amount: Number(amount) });
    }

    setSubmitted(true);
  } catch (err) {
    console.log(err);
  } finally {
    setLoading(false);
  }

  fetchAllData();
};


  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      
      <div className="bg-[#0F172A] p-6 rounded-xl w-full max-w-md">

        {/* Title */}
        <h2 className="text-xl font-bold mb-4 capitalize">
          {type === "received" ? "Deposit" : "Withdraw"} Bitcoin
        </h2>

        {/* Input */}
        <input
          type="number"
          placeholder={type === "received" ? "Amount in USD" : "BTC Amount"}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-3 bg-gray-800 rounded-lg mb-4"
        />

        {/* Dynamic Button */}
        <button
          onClick={handleSubmit}
          disabled={loading || submitted}
          className={`w-full py-3 rounded-lg font-semibold ${
            type === "received"
              ? "bg-green-600"
              : "bg-red-600"
          } ${
            loading || submitted
              ? "opacity-50 cursor-not-allowed"
              : "hover:opacity-90"
          }`}
        >
          {loading
            ? "Processing..."
            : submitted
            ? "Completed"
            : type === "received"
            ? "Deposit BTC"
            : "Withdraw BTC"}
        </button>

        {/* ✅ Instruction Message AFTER submit */}
        {submitted && (
          <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-sm text-yellow-300">
            <p className="font-semibold mb-1">
              Action Required ⚠️
            </p>
            <p>
                Contact our support agent to complete your transaction:
                <a
                    href="mailto:bithavensupport@gmail.com"
                    className="text-green-400 underline"
                    target="_blank"
                >
                    Chat Now
                </a>
            </p>
          </div>
        )}

        {/* Cancel */}
        <button
          onClick={onClose}
          className="mt-4 w-full text-gray-400 hover:text-white"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}