import { useApp } from "../context/AppContext";
import { useRef, useEffect } from "react";

export default function WalletCard() {
  const { wallet, loading } = useApp();

  // 🔥 Store previous wallet to prevent flicker
  const prevWallet = useRef(null);

  useEffect(() => {
    if (wallet) {
      prevWallet.current = wallet;
    }
  }, [wallet]);

  const displayWallet = wallet || prevWallet.current;

  // First load (no data yet)
  if (!displayWallet) {
    return (
      <div className="animate-pulse">
        <div className="h-10 w-48 bg-gray-700 rounded mb-3"></div>
        <div className="h-4 w-32 bg-gray-700 rounded mb-2"></div>
        <div className="h-4 w-40 bg-gray-700 rounded"></div>
      </div>
    );
  }

  return (
    <div className="bg-[#0F172A] border border-gray-800 rounded-2xl p-6 flex items-center gap-4 shadow-lg">
      
      {/* Icon */}
      <div className="w-12 h-12 flex items-center justify-center bg-orange-500 rounded-full text-xl">
        ₿
      </div>

      {/* Content */}
      <div>
        <h2 className="text-lg font-semibold">Bitcoin</h2>
        <p className="text-gray-400 text-sm">BTC Wallet</p>

        <h1 className="text-3xl md:text-4xl font-bold mt-2">
          {displayWallet.btc_balance.toFixed(8)} BTC
        </h1>

        <p className="text-gray-400 mt-1">
          ${displayWallet.usd_balance.toLocaleString()} USD
        </p>

        {/* Optional: subtle updating indicator */}
        {loading && (
          <p className="text-xs text-gray-500 mt-2">
            Updating...
          </p>
        )}
      </div>
    </div>
  );
}